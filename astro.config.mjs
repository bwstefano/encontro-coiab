import { fileURLToPath } from 'node:url';
import { verifyOutput } from './scripts/verificar-saida.mjs';
import { defineConfig } from 'astro/config';
import site from './src/config/site.json' with { type: 'json' };

const mode = process.env.COIAB_ACERVO ?? 'demonstracao';
if (!['demonstracao', 'publicacao'].includes(mode)) throw Error('COIAB_ACERVO inválido.');
const demo = mode === 'demonstracao';
const base = process.env.COIAB_BASE ?? site.base;
const origin = process.env.COIAB_ORIGEM ?? site.origin;
if (!/^\/(?:[\w-]+\/)*$/.test(base)) throw Error('A base deve começar e terminar com /.');
if (new URL(origin).origin !== origin) throw Error('Informe somente a origem em COIAB_ORIGEM.');
export default defineConfig({
  site: origin,
  base,
  output: 'static',
  trailingSlash: 'always',
  publicDir: demo ? './exemplos/public' : './public',
  cacheDir: './node_modules/.astro-' + mode,
  outDir: process.env.COIAB_SAIDA ?? './dist',
  integrations: [
    {
      name: 'verificar-saida',
      hooks: {
        'astro:build:done': ({ dir }) =>
          verifyOutput({
            dir: fileURLToPath(dir),
            publicDir: demo ? 'exemplos/public' : 'public',
            base,
            origin,
            demo,
          }),
      },
    },
  ],
  vite: { define: { __COIAB_DEMO__: JSON.stringify(demo) } },
});
