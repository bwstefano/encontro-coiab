// O navegador recebe todos os documentos, mídias e a tag substituta do processo local.
// Qualquer endereço não previsto é bloqueado, inclusive em caso de falha no teste.
import assert from 'node:assert/strict';
import { cpSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import { chromium } from 'playwright-core';
import { withTestBuild } from './build-temporario.mjs';

const origin = 'https://exemplo.invalid';
const base = '/exposicao/';
const home = origin + base;
const videoSlug = 'video-marcador-privado';
const videoPage = home + 'trabalhos/' + videoSlug + '/';
const id = 'G-TESTE00001';
const tagUrl = 'https://www.googletagmanager.com/gtag/js?id=' + id;
const collector = `
  window.commands = window.dataLayer.map(command => Array.from(command));
  window.dataLayer.push = function(command) {
    window.commands.push(Array.from(command));
    return Array.prototype.push.call(this, command);
  };
`;
const eventNames = [
  'page_view',
  'content_view',
  'article_expand',
  'feed_complete',
  'feed_shuffle',
  'share',
  'filter_change',
  'about_open',
  'video_start',
  'video_progress',
  'video_complete',
  'audio_start',
  'audio_complete',
];
const hits = (page) =>
  page.evaluate(() => (window.commands || []).filter((c) => c[0] === 'event').map((c) => [c[1], c[2]]));
async function waitForHit(page, name, count = 1) {
  await page.waitForFunction(
    ([name, n]) => window.commands?.filter((c) => c[0] === 'event' && c[1] === name).length >= n,
    [name, count],
  );
}
function prepare({ path, build }) {
  const configFile = path('src/config/site.json');
  const cfg = JSON.parse(readFileSync(configFile, 'utf8'));
  const active = { enabled: true, measurementId: id, allowedOrigin: origin };
  cfg.identity = Object.fromEntries(Object.keys(cfg.identity).map((k) => [k, '']));
  cfg.identity.social = 'media/capa.webp';
  const save = (analytics) => writeFileSync(configFile, JSON.stringify({ ...cfg, analytics }));
  for (const [from, to] of [
    ['rio.webp', 'capa.webp'],
    ['intervalo.mp3', 'som.mp3'],
    ['vertical.mp4', 'video.mp4'],
  ])
    cpSync(path('exemplos/public/estudo/' + from), path('public/media/' + to));
  for (const [index, format] of ['texto', 'audio', 'video'].entries()) {
    const media =
      format === 'texto'
        ? ''
        : format === 'audio'
          ? 'media: media/som.mp3\nduration: 8\n'
          : 'media: media/video.mp4\nduration: 6\n';
    writeFileSync(
      path('src/content/trabalhos/' + format + '.md'),
      '---\nid: obra-0' +
        index +
        '\nslug: ' +
        (format === 'video' ? videoSlug : format) +
        '\nformat: ' +
        format +
        '\ntitle: Ensaio editorial\ndescription: Descrição de teste\nlocation: Lugar editorial\nauthors: [Autoria editorial]\npublished: true\n' +
        media +
        '---\n' +
        (format === 'texto' ? 'Um parágrafo para abrir o texto.' : ''),
    );
  }
  for (const [mode, settings] of [
    ['demonstracao', active],
    ['publicacao', { ...active, enabled: false }],
    ['publicacao', { ...active, measurementId: '' }],
    ['publicacao', { ...active, measurementId: 'inválido' }],
    ['publicacao', { ...active, allowedOrigin: 'https://outra.invalid' }],
  ]) {
    save(settings);
    build(mode, base);
    assert.ok(!readFileSync(path('dist/index.html'), 'utf8').includes('data-measurement='));
    if (mode === 'demonstracao' || !settings.enabled || !settings.measurementId)
      cpSync(
        path('dist'),
        path('saida-' + (mode === 'demonstracao' ? 'demo' : !settings.enabled ? 'desligado' : 'sem-id')),
        { recursive: true },
      );
  }
  save(active);
  build('publicacao', base);
  assert.ok(readFileSync(path('dist/index.html'), 'utf8').includes('data-measurement="' + id + '"'));
}

async function contextFor(browser, path, behavior = {}) {
  const ctx = await browser.newContext({
    reducedMotion: 'reduce',
    viewport: { width: 1280, height: 900 },
    serviceWorkers: 'block',
  });
  ctx.setDefaultTimeout(8000);
  const requests = [],
    unexpected = [],
    errors = [];
  const output = behavior.output || 'dist';
  ctx.on('page', (p) => p.on('pageerror', (e) => errors.push(e.message)));
  await ctx.route('**/*', async (route) => {
    const url = new URL(route.request().url());
    if (url.href === tagUrl) {
      requests.push(url.href);
      if ((await route.request().allHeaders()).referer) unexpected.push('Referência HTTP enviada à tag');
      if (behavior.tag) return behavior.tag(route);
      return route.fulfill({ contentType: 'application/javascript', body: collector });
    }
    if (
      ![origin, 'http://127.0.0.1:4321', 'https://outra.invalid'].includes(url.origin) ||
      !url.pathname.startsWith(base)
    ) {
      unexpected.push(url.href);
      return route.abort();
    }
    let file = url.pathname.slice(base.length);
    if (!file || file.endsWith('/')) file += 'index.html';
    if (!existsSync(path(output + '/' + file))) {
      unexpected.push(file);
      return route.abort();
    }
    if (/\.(mp3|mp4)$/.test(file)) {
      const bytes = readFileSync(path(output + '/' + file));
      const range = /^bytes=(\d+)-(\d*)$/.exec(route.request().headers().range || '');
      const headers = { 'Accept-Ranges': 'bytes' };
      const contentType = file.endsWith('.mp4') ? 'video/mp4' : 'audio/mpeg';
      if (range) {
        const start = Number(range[1]),
          end = range[2] ? Number(range[2]) : bytes.length - 1;
        headers['Content-Range'] = 'bytes ' + start + '-' + end + '/' + bytes.length;
        return route.fulfill({
          status: 206,
          contentType,
          headers,
          body: bytes.subarray(start, end + 1),
        });
      }
      return route.fulfill({ contentType, headers, body: bytes });
    }
    return route.fulfill({ path: path(output + '/' + file) });
  });
  return {
    ctx,
    requests,
    clean() {
      assert.deepEqual(unexpected, []);
      assert.deepEqual(errors, []);
    },
  };
}
async function eventsAndPrivacy(browser, path) {
  const { ctx, requests, clean } = await contextFor(browser, path);
  try {
    await ctx.addInitScript(() => {
      Object.defineProperty(navigator, 'share', { value: async () => {} });
    });
    const page = await ctx.newPage();
    await page.goto(home + '?segredo=MARCADOR_PRIVADO#MARCADOR_PRIVADO', {
      referer: 'https://origem.invalid/MARCADOR_PRIVADO',
    });
    await waitForHit(page, 'page_view');
    const commands = await page.evaluate(() => window.commands);
    assert.deepEqual(commands[0].slice(0, 2), ['consent', 'default']);
    assert.deepEqual(commands[0][2], {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
    const settings = commands.find((c) => c[0] === 'config')[2];
    assert.equal(settings.page_location, home);
    assert.equal(settings.page_referrer, '');
    assert.equal(settings.ignore_referrer, true);
    assert.equal(settings.page_title, 'Exposição');
    assert.equal(settings.send_page_view, false);
    assert.equal(settings.allow_google_signals, false);
    assert.equal(settings.allow_ad_personalization_signals, false);
    assert.ok(!('user_id' in settings) && !('client_id' in settings));
    assert.deepEqual(commands.find((c) => c[0] === 'set' && c[1] === 'linker')[2], {
      domains: [],
      accept_incoming: false,
      decorate_forms: false,
    });
    for (const card of await page.locator('article.work').all()) {
      await card.scrollIntoViewIfNeeded();
      const code = await card.getAttribute('data-id');
      await page.waitForFunction(
        (id) => window.commands.some((c) => c[1] === 'content_view' && c[2].content_id === id),
        code,
      );
    }
    await waitForHit(page, 'feed_complete');
    const filter = (name) => page.getByRole('button', { name, exact: true }).click();
    await filter('Textos');
    await filter('Textos');
    const summary = page.locator('article.texto summary');
    await summary.focus();
    await summary.press('Enter');
    await waitForHit(page, 'article_expand');
    await summary.click();
    await summary.click();
    await waitForHit(page, 'article_expand', 2);
    await page.getByRole('link', { name: 'Sobre o projeto', exact: true }).click();
    await page.keyboard.press('Escape');
    await page.locator('article.texto .share-work').click();
    await page.evaluate(() =>
      document
        .querySelectorAll('[data-channel]')
        .forEach((a) => a.addEventListener('click', (e) => e.preventDefault())),
    );
    for (const method of ['whatsapp', 'facebook', 'email'])
      await page.locator('[data-channel="' + method + '"]').click();
    await page.locator('.copy-link').click();
    await page.locator('[data-native]').click();
    await page.keyboard.press('Escape');
    await filter('Áudios');
    await page.locator('.sound-toggle').click();
    await waitForHit(page, 'audio_start');
    const audio = page.locator('article audio').first();
    await audio.evaluate((el) => el.pause());
    await page.locator('.sound-toggle').click();
    await audio.evaluate((el) => {
      el.playbackRate = 8;
    });
    await waitForHit(page, 'audio_complete');
    await filter('Vídeos');
    await page.locator('.video-trigger').click();
    await waitForHit(page, 'video_start');
    const video = page.locator('article video.js-media');
    await video.evaluate(async (el) => {
      el.pause();
      const jumped = new Promise((ok) => el.addEventListener('seeked', ok, { once: true }));
      el.currentTime = el.duration * 0.65;
      await jumped;
      if (el.currentTime < el.duration * 0.6) throw Error('A mídia de teste não realizou a busca.');
      el.playbackRate = 2;
      await el.play();
    });
    await waitForHit(page, 'video_complete');
    const milestones = async () =>
      (await hits(page)).filter(([name]) => name === 'video_progress').map(([, p]) => p.percent);
    assert.deepEqual(await milestones(), [75], 'busca pulou 25 e 50%');
    await video.evaluate(async (el) => {
      el.currentTime = 0;
      el.playbackRate = 4;
      await el.play();
    });
    await waitForHit(page, 'video_progress', 3);
    assert.deepEqual(await milestones(), [75, 25, 50], 'marcos vistos apenas uma vez');
    const first = await hits(page);
    for (const name of [
      'page_view',
      'feed_complete',
      'audio_start',
      'audio_complete',
      'video_start',
      'video_complete',
      'about_open',
    ])
      assert.equal(first.filter(([n]) => n === name).length, 1, name);
    assert.equal(first.filter(([n]) => n === 'content_view').length, 3);
    assert.equal(first.filter(([n]) => n === 'article_expand').length, 2);
    assert.equal(first.filter(([n]) => n === 'filter_change').length, 3);
    assert.deepEqual(
      first.filter(([n]) => n === 'share').map(([, p]) => p.method),
      ['whatsapp', 'facebook', 'email', 'copiar', 'nativo'],
    );
    for (const [name, params] of first) {
      const expected = [];
      if (/^(content_view|article_expand|audio_|video_|share)/.test(name)) {
        expected.push('content_id', 'content_format');
        assert.ok(['obra-00', 'obra-01', 'obra-02'].includes(params.content_id));
        assert.equal(
          params.content_format,
          ['texto', 'audio', 'video'][Number(params.content_id.slice(-1))],
        );
      }
      if (/^video_|^audio_start$/.test(name)) expected.push('play_origin');
      if (name === 'share') expected.push('method');
      if (name === 'filter_change') expected.push('filter');
      if (name === 'video_progress') expected.push('percent');
      assert.deepEqual(Object.keys(params).sort(), expected.sort(), name);
    }
    assert.ok(first.filter(([, p]) => p.play_origin).every(([, p]) => p.play_origin === 'manual'));
    assert.ok(
      !/MARCADOR_PRIVADO|Autoria editorial|Lugar editorial|Descrição de teste|Ensaio editorial/.test(
        JSON.stringify(await page.evaluate(() => window.commands)),
      ),
    );
    await page.locator('article.video .work-link').click();
    await waitForHit(page, 'page_view');
    assert.equal(page.url(), videoPage);
    assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'), videoPage);
    assert.deepEqual((await hits(page)).find(([n]) => n === 'page_view')[1], {
      content_id: 'obra-02',
      content_format: 'video',
    });
    await page.goBack();
    await page.locator('article.video').waitFor();
    const previous = (await hits(page)).filter(([n]) => n === 'video_start').length;
    await video.evaluate(async (el) => {
      if (!el.src) el.src = el.dataset.src;
      await el.play();
    });
    await page.waitForFunction(() => document.querySelector('article video').currentTime > 0.1);
    assert.equal(
      (await hits(page)).filter(([n]) => n === 'video_start').length,
      previous,
      'histórico conserva deduplicação',
    );
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.getByRole('button', { name: 'Embaralhar', exact: true }).click();
    await waitForHit(page, 'feed_shuffle');
    await filter('Todos');
    await filter('Vídeos');
    await video.evaluate((el) => el.scrollIntoView({ block: 'center' }));
    // O player nativo foi iniciado antes do embaralhamento; uma nova página também exercita o autoplay.
    await page.goto(videoPage + '?utm_source=MARCADOR_PRIVADO&_gl=MARCADOR_PRIVADO#MARCADOR_PRIVADO', {
      referer: 'https://origem.invalid/MARCADOR_PRIVADO',
    });
    await waitForHit(page, 'video_start');
    const directCommands = await page.evaluate(() => window.commands);
    const directSettings = directCommands.find((c) => c[0] === 'config')[2];
    assert.equal(directSettings.page_location, home + 'trabalhos/');
    assert.equal(directSettings.page_referrer, '');
    assert.equal(directSettings.page_title, 'Trabalho');
    assert.deepEqual(
      directCommands.find((c) => c[0] === 'set' && typeof c[1] === 'object')[1],
      directSettings,
    );
    assert.ok(
      !/marcador-privado|MARCADOR_PRIVADO|origem\.invalid|Ensaio editorial/.test(
        JSON.stringify(directCommands),
      ),
    );
    assert.deepEqual((await hits(page)).find(([n]) => n === 'page_view')[1], {
      content_id: 'obra-02',
      content_format: 'video',
    });
    assert.equal((await hits(page)).find(([n]) => n === 'video_start')[1].play_origin, 'automatico');
    await page.locator('video.js-media').evaluate((el) => {
      el.playbackRate = 4;
    });
    await waitForHit(page, 'video_complete');
    assert.ok(
      (await hits(page))
        .filter(([n]) => n.startsWith('video_'))
        .every(([, p]) => p.play_origin === 'automatico'),
    );
    const other = await ctx.newPage();
    await other.setViewportSize({ width: 390, height: 844 });
    await other.goto(home + 'sobre/');
    await waitForHit(other, 'page_view');
    const aboutSettings = await other.evaluate(
      () => window.commands.find((c) => c[0] === 'config')[2],
    );
    assert.equal(aboutSettings.page_location, home + 'sobre/');
    assert.equal(aboutSettings.page_title, 'Sobre');
    assert.deepEqual((await hits(other)).find(([n]) => n === 'page_view')[1], {});
    assert.match(await other.locator('.privacy').innerText(), /A medição começa ao visitar o site/);
    assert.equal(
      await other.getByRole('button', { name: 'Desativar estatísticas neste navegador' }).count(),
      1,
    );
    const othersBefore = (await hits(other)).length;
    await ctx.addCookies(
      ['coiabexpo_ga', 'coiabexpo_ga_TESTE00001', 'preferencia_alheia'].map((name) => ({
        name,
        value: 'teste',
        domain: 'exemplo.invalid',
        path: base,
        secure: true,
      })),
    );
    await page.getByRole('link', { name: 'Sobre o projeto', exact: true }).click();
    await page.locator('[data-opt-out]').press('Enter');
    await other.waitForFunction(() => window['ga-disable-G-TESTE00001'] === true);
    assert.ok((await other.locator('[data-privacy-status]').innerText()).includes('por sua escolha'));
    const cookies = (await ctx.cookies()).map((c) => c.name);
    assert.ok(cookies.includes('preferencia_alheia'));
    assert.ok(!cookies.some((n) => n.startsWith('coiabexpo_ga')));
    assert.equal((await hits(other)).length, othersBefore);
    const before = (await hits(page)).length;
    await page.keyboard.press('Escape');
    await page.getByRole('link', { name: 'Sobre o projeto', exact: true }).click();
    assert.equal((await hits(page)).length, before, 'nenhum evento após oposição');
    const requestsBefore = requests.length;
    for (const route of [home, home + 'sobre/', home + 'trabalhos/audio/']) await other.goto(route);
    await other.reload();
    assert.equal(requests.length, requestsBefore, 'oposição antes da tag em todas as rotas');
    clean();
    const allNames = new Set([...first.map(([name]) => name), 'feed_shuffle']);
    assert.deepEqual([...allNames].sort(), [...eventNames].sort());
  } finally {
    await ctx.close();
  }
}

async function exceptions(browser, path) {
  for (const condition of [
    'localhost',
    'origem',
    'leitura negada',
    'gravação negada',
    'bloqueador',
    'erro na tag',
  ]) {
    const requestsTag = condition === 'bloqueador' || condition === 'erro na tag';
    const { ctx, requests, clean } = await contextFor(browser, path, {
      tag: (route) =>
        condition === 'erro na tag'
          ? route.fulfill({
              contentType: 'application/javascript',
              body: 'window.gtag = () => { throw Error("Falha simulada"); };',
            })
          : route.abort('blockedbyclient'),
    });
    try {
      if (condition.endsWith('negada'))
        await ctx.addInitScript(
          (method) => {
            Storage.prototype[method] = () => {
              throw new DOMException('Indisponível', 'SecurityError');
            };
          },
          condition === 'leitura negada' ? 'getItem' : 'setItem',
        );
      const page = await ctx.newPage();
      const url =
        condition === 'origem'
          ? 'https://outra.invalid'
          : condition === 'localhost'
            ? 'http://127.0.0.1:4321'
            : origin;
      await page.goto(url + base);
      await page.getByRole('button', { name: 'Textos', exact: true }).click();
      await page.locator('article.texto summary').click();
      assert.equal(await page.locator('article.texto details[open]').count(), 1);
      assert.equal(requests.length, requestsTag ? 1 : 0, condition);
      await page.locator('article.texto .work-link').click();
      assert.equal(await page.locator('article h1').innerText(), 'Ensaio editorial');
      clean();
    } finally {
      await ctx.close();
    }
  }
  for (const output of ['saida-desligado', 'saida-sem-id', 'saida-demo']) {
    const { ctx, requests, clean } = await contextFor(browser, path, { output });
    try {
      const page = await ctx.newPage();
      await page.goto(home + 'sobre/');
      await page.locator('[data-opt-out]').click();
      assert.ok((await page.locator('[data-privacy-status]').innerText()).includes('por sua escolha'));
      assert.equal(requests.length, 0, output);
      clean();
    } finally {
      await ctx.close();
    }
  }
  let release;
  const hold = new Promise((resolve) => {
    release = resolve;
  });
  const { ctx, clean } = await contextFor(browser, path, {
    tag: async (route) => {
      await hold;
      await route.fulfill({ contentType: 'application/javascript', body: collector });
    },
  });
  try {
    const page = await ctx.newPage();
    await page.goto(home, { waitUntil: 'domcontentloaded' });
    await page.getByRole('link', { name: 'Sobre o projeto', exact: true }).click();
    await page.locator('[data-opt-out]').click();
    release();
    await page.waitForLoadState('load');
    assert.deepEqual(await hits(page), [], 'descarta fila se a oposição chegar antes da tag');
    assert.equal(await page.evaluate(() => window['ga-disable-G-TESTE00001']), true);
    clean();
  } finally {
    release();
    await ctx.close();
  }
}

await withTestBuild(async (fixture) => {
  prepare(fixture);
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try {
    await eventsAndPrivacy(browser, fixture.path);
    await exceptions(browser, fixture.path);
    console.log(
      '12 eventos e page_view verificados com coletor local. Oposição, múltiplas abas, cookies, fila, bloqueador, permissões de armazenamento, origem e build conferidos.',
    );
  } finally {
    await browser.close();
  }
});
