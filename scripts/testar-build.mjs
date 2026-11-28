import assert from 'node:assert/strict';
import { cpSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { withTestBuild } from './build-temporario.mjs';

await withTestBuild(({ path, build }) => {
  const editorial = 'src/content/trabalhos/';
  const write = (name, text) => writeFileSync(path(name), text);
  build('demonstracao', '/exposicao/');
  assert.ok(readdirSync(path('dist/trabalhos')).length > 12);
  let html = readFileSync(path('dist/trabalhos/a-imagem-e-a-legenda/index.html'), 'utf8');
  assert.ok(html.includes('https://exemplo.invalid/exposicao/trabalhos/a-imagem-e-a-legenda/'));
  assert.ok(html.includes('src="/exposicao/estudo/caderno.webp"'));
  const site = JSON.parse(readFileSync(path('src/config/site.json'), 'utf8'));
  site.identity = Object.fromEntries(Object.keys(site.identity).map((key) => [key, '']));
  write('src/config/site.json', JSON.stringify(site));
  write(editorial + 'rascunho.md', '---\nid: rascunho\nslug: oculto\n---\nMARCADOR-PRIVADO');
  build('publicacao', '/exposicao/');
  assert.ok(!readdirSync(path('dist')).some((x) => ['trabalhos', 'estudo', 'coluna'].includes(x)));
  assert.ok(!readFileSync(path('dist/index.html'), 'utf8').includes('MARCADOR-PRIVADO'));
  const source =
    '---\nid: teste\nslug: obra\ntitle: Obra\nauthors: [Autoria]\nlocation: Lugar\nformat: texto\ndescription: Introdução\ncover: media/capa.webp\ncoverAlt: Caderno\npublished: true\n---\nTexto de teste.\n';
  cpSync(path('exemplos/public/estudo/caderno.webp'), path('public/media/capa.webp'));
  write(editorial + 'um.md', source + '\n![Capa do trabalho](/media/capa.webp)\n');
  build('publicacao', '/exposicao/');
  assert.match(
    readFileSync(path('dist/trabalhos/obra/index.html'), 'utf8'),
    /<img[^>]*src="\/exposicao\/media\/capa.webp"[^>]*>/,
  );
  assert.doesNotMatch(readFileSync(path('dist/trabalhos/obra/index.html'), 'utf8'), /class="cover"/);
  assert.match(readFileSync(path('dist/index.html'), 'utf8'), /class="cover"/);
  write(editorial + 'um.md', source.replace('authors: [Autoria]\nlocation: Lugar\n', ''));
  build('publicacao');
  assert.deepEqual(readdirSync(path('dist/trabalhos')), ['obra']);
  for (const file of ['dist/index.html', 'dist/trabalhos/obra/index.html']) {
    const page = readFileSync(path(file), 'utf8');
    assert.match(page, /Autoria em revisão/);
    assert.match(page, /Território em revisão/);
  }
  write(editorial + 'um.md', source);
  write(editorial + 'dois.md', source.replace('slug: obra', 'slug: outra'));
  build('publicacao', '/', /id duplicado/);
  write(editorial + 'dois.md', source.replace('id: teste', 'id: segundo'));
  build('publicacao', '/', /slug duplicado/);
  rmSync(path(editorial + 'dois.md'));
  write(editorial + 'um.md', source.replace('coverAlt: Caderno\n', ''));
  build('publicacao', '/', /coverAlt/);
  write(editorial + 'um.md', source.replace('format: texto', 'format: video'));
  build('publicacao', '/', /media e duration/);
  write(editorial + 'um.md', source.replace('media/capa.webp', 'media/inexistente.webp'));
  build('publicacao', '/', /arquivo ausente/);
  write(
    editorial + 'um.md',
    source.replace(
      'format: texto',
      'format: audio\nmedia: https://midia.exemplo.invalid/clipe.mp3\nduration: 8',
    ),
  );
  build('publicacao');
  write('public/media/privado.mp3', 'rascunho');
  build('publicacao', '/', /sem referência/);
  console.log(
    'Casos de build aprovados: raiz, subdiretório, coleção vazia e unitária, autoria e território em revisão, capa no cartão, rascunho, URLs externas, duplicatas, mídia incompatível ou ausente e arquivo órfão.',
  );
});
