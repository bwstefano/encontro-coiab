async (page) => {
  const origin = new URL(page.url()).origin;
  const browser = page.context().browser();
  const ctx = await browser.newContext({
    viewport: { width: 1280, height: 800 },
    reducedMotion: 'reduce',
  });
  const p = await ctx.newPage();
  const issues = [],
    requests = [],
    successful = [];
  p.on('pageerror', (e) => issues.push(e.message));
  p.on('response', (r) => {
    if (r.status() >= 400) issues.push(r.status() + ' ' + r.url());
  });
  p.on('request', (r) => requests.push(r.url()));
  const ok = (condition, name) => {
    if (!condition) throw Error(name);
    successful.push(name);
  };
  const ids = () =>
    p.locator('.collection article').evaluateAll((cards) => cards.map((c) => c.dataset.id));
  await ctx.addInitScript(() => {
    Object.defineProperty(window, 'IntersectionObserver', { configurable: true, value: undefined });
    delete window.IntersectionObserver;
  });
  try {
    await p.goto(origin);
    await p.locator('.collection article').first().waitFor();
    ok((await ids()).length === 6, 'primeiro lote de seis');
    ok((await p.locator('#enlarge, #logos, #saver').count()) === 0, 'controles retirados da exposição');
    await p.getByRole('button', { name: 'Carregar mais trabalhos' }).click();
    ok((await ids()).length === 12, 'segundo lote manual');
    await p.getByRole('button', { name: 'Carregar mais trabalhos' }).click();
    const order = await ids();
    ok(order.length === 13 && new Set(order).size === 13, 'terceiro lote sem repetição');
    const aligned = await p.locator('.collection article').evaluateAll(cards => {
      const rows = new Map();
      return cards.every(card => {
        const { top, bottom } = card.getBoundingClientRect();
        if (rows.has(top)) return Math.abs(rows.get(top) - bottom) < 1;
        rows.set(top, bottom);
        return true;
      });
    });
    ok(aligned, 'bordas inferiores alinhadas em cada linha da grade');
    const textIds = await p.locator('article.texto').evaluateAll((cs) => cs.map((c) => c.dataset.id));
    await p.getByRole('button', { name: 'Textos', exact: true }).click();
    await p.getByRole('button', { name: 'Carregar mais trabalhos' }).click();
    ok(JSON.stringify(await ids()) === JSON.stringify(textIds), 'ordem relativa preservada');
    const reading = p.locator('article.texto').last();
    await reading.locator('summary').click();
    const work = reading.locator('.work-link');
    await work.scrollIntoViewIfNeeded();
    await p.waitForTimeout(1200);
    const y = await p.evaluate(() => scrollY),
      count = await p.locator('#count').innerText(),
      url = await work.getAttribute('href');
    await work.click();
    await p.waitForURL('**' + url);
    ok(
      (await p.locator('article h1').count()) === 1 && (await p.locator('article .prose').count()) === 1,
      'rota individual completa',
    );
    await p.goBack();
    await p.locator('.filters [aria-pressed=true]').waitFor();
    await p.waitForTimeout(200);
    ok(
      (await p.getByRole('button', { name: 'Textos', exact: true }).getAttribute('aria-pressed')) ===
        'true' && JSON.stringify(await ids()) === JSON.stringify(textIds),
      'Voltar restaura filtro, lotes e ordem',
    );
    ok(
      (await p.locator('.reading[open]').count()) === 1 &&
        (await p.locator('#count').innerText()) === count,
      'Voltar restaura leitura e progresso',
    );
    ok(Math.abs((await p.evaluate(() => scrollY)) - y) < 100, 'Voltar restaura rolagem');
    await p.getByRole('button', { name: 'Embaralhar', exact: true }).click();
    ok(
      (await ids()).length === 6 &&
        (await p.locator('#count').innerText()) === '0 de 13 explorados' &&
        (await p.getByRole('button', { name: 'Textos', exact: true }).getAttribute('aria-pressed')) === 'true',
      'reembaralhar reinicia lotes e progresso e mantém o filtro',
    );
    await p.reload();
    await p.locator('article').first().waitFor();
    ok(
      (await p.getByRole('button', { name: 'Todos', exact: true }).getAttribute('aria-pressed')) ===
        'true',
      'recarga cria visita independente',
    );
    await p.getByRole('button', { name: 'Áudios', exact: true }).click();
    const audio = p.locator('article.audio').first();
    await audio.scrollIntoViewIfNeeded();
    await audio.locator('input[type=range]').focus();
    await audio.locator('input[type=range]').press('ArrowRight');
    ok(!requests.some((u) => /\.(mp4|mp3)(\?|$)/.test(u)), 'busca sem pré-carga audiovisual com movimento reduzido');
    await audio.locator('.sound-toggle').click();
    await p.waitForFunction(() =>
      [...document.querySelectorAll('audio')].some((a) => a.currentTime > 0.05),
    );
    await audio.locator('.speed select').selectOption('1.5');
    ok(
      await audio
        .locator('audio')
        .first()
        .evaluate((a) => a.playbackRate === 1.5),
      'velocidade e reprodução do áudio',
    );
    await audio.locator('.sound-toggle').click();
    await audio.locator('.share-work').click();
    const canonical = await p.locator('#share-url').inputValue();
    ok(canonical === origin + (await audio.getAttribute('data-url')), 'compartilhamento usa permalink');
    for (const channel of ['whatsapp', 'facebook', 'email'])
      ok(
        (await p.locator('[data-channel=' + channel + ']').getAttribute('href')).includes(
          encodeURIComponent(canonical),
        ),
        'canal ' + channel,
      );
    await p.locator('.copy-link').click();
    await p.keyboard.press('Escape');
    ok(
      await audio.locator('.share-work').evaluate((el) => el === document.activeElement),
      'retorno do foco ao compartilhar',
    );
    await p.getByRole('link', { name: 'Sobre o projeto' }).click();
    ok(await p.locator('#about').isVisible(), 'modal Sobre');
    await p.keyboard.press('Escape');
    await p.locator('#about').waitFor({state:'hidden'});
    ok(await p.locator('.about-trigger').evaluate(el => el === document.activeElement), 'retorno do foco ao fechar Sobre');
    await p.getByRole('button', { name: 'Vídeos', exact: true }).click();
    await p.setViewportSize({ width: 390, height: 740 });
    const video = p.locator('article.video').last();
    await video.locator('.video-trigger').click();
    await p.waitForFunction(() =>
      [...document.querySelectorAll('video')].some((v) => v.currentTime > 0.03),
    );
    await p.evaluate(() => scrollTo(0, 0));
    await p.waitForTimeout(160);
    ok(
      await video
        .locator('video')
        .first()
        .evaluate((v) => v.paused && v.currentTime > 0),
      'saída da tela pausa e mantém a posição',
    );
    await p.setViewportSize({ width: 1440, height: 900 });
    await p.reload();
    await p.getByRole('button', { name: 'Vídeos', exact: true }).click();
    const portrait = p.locator('article[data-url$="/a-luz-na-agua/"]');
    const frame = portrait.locator('.cover');
    const before = await frame.boundingBox();
    await portrait.locator('.video-trigger').click();
    await p.waitForFunction(() => document.querySelector('video[src$="vertical.mp4"]')?.currentTime > 0);
    const after = await frame.boundingBox();
    ok(Math.abs(before.height - after.height) < 1 && Math.abs(after.width / after.height - 16 / 9) < 0.01,
      'quadro vertical estável durante a reprodução no feed');
    for (const [slug, filter] of [['uma-pauta-em-duas-vozes', 'Textos'], ['o-tempo-entre-notas', 'Áudios']]) {
      await p.setViewportSize({ width: 1440, height: 900 });
      await p.getByRole('button', { name: filter, exact: true }).click();
      const more = p.getByRole('button', { name: 'Carregar mais trabalhos' });
      if (await more.isVisible()) await more.click();
      const panel = p.locator('article[data-url$="/' + slug + '/"] details');
      await panel.locator('summary').click();
      const body = panel.locator('.reading-body');
      const chars = await body.evaluate(el => el.innerText.replace(/\s+/g, ' ').trim().length);
      ok(chars === 2500, slug + ' com 2.500 caracteres de leitura');
      await body.focus();
      await body.press('End');
      await body.evaluate(el => new Promise((resolve, reject) => {
        let frames = 0;
        const check = () => {
          if (el.scrollTop > 0 && el.scrollTop + el.clientHeight >= el.scrollHeight - 2) resolve();
          else if (frames++ < 120) requestAnimationFrame(check);
          else reject(Error('Teclado não alcançou o fim da leitura interna'));
        };
        check();
      }));
      await panel.locator('.reading-link').click();
      const complete = p.locator('article .prose').last();
      ok(await complete.evaluate(el => el.scrollHeight <= el.clientHeight + 1), slug + ' integral na página individual');
      await p.goBack();
      await body.waitFor();
      ok(await body.evaluate(el => el.scrollTop > 0), slug + ' restaura a posição interna ao voltar');
      await p.setViewportSize({ width: 390, height: 844 });
      ok(await body.evaluate(el => el.scrollHeight <= el.clientHeight + 1), slug + ' com rolagem da página no celular');
    }
    ok(issues.length === 0, 'console/rede ' + JSON.stringify(issues));
    const plain = await browser.newContext({ javaScriptEnabled: false });
    const doc = await plain.newPage();
    await doc.goto(origin);
    ok((await doc.locator('.fallback a').count()) === 13, 'acervo completo sem JS');
    await doc.goto(origin + '/trabalhos/travessia-ao-entardecer/');
    ok((await doc.locator('noscript video[controls]').count()) === 1, 'vídeo nativo sem JS');
    await doc.goto(origin + '/sobre/');
    ok((await doc.locator('main h1').innerText()) === 'Sobre o projeto', 'Sobre sem JS');
    await plain.close();
    return successful;
  } finally {
    await ctx.close();
  }
}
