// Cada caso opera em uma cópia temporária e preserva o acervo da equipe.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, rmSync, symlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
export async function withTestBuild(run) {
  const root = mkdtempSync(join(tmpdir(), 'coiab-build-'));
  const path = (name) => join(root, name);
  function build(mode, base = '/', failure) {
    const r = spawnSync(process.execPath, [resolve('node_modules/astro/bin/astro.mjs'), 'build'], {
      cwd: root,
      encoding: 'utf8',
      env: {
        ...process.env,
        ASTRO_TELEMETRY_DISABLED: '1',
        COIAB_ACERVO: mode,
        COIAB_BASE: base,
        COIAB_ORIGEM: 'https://exemplo.invalid',
        COIAB_SAIDA: './dist',
      },
    });
    const output = r.stdout + r.stderr;
    if (failure) {
      assert.notEqual(r.status, 0);
      assert.match(output, failure);
    } else assert.equal(r.status, 0, output);
  }
  const editorial = 'src/content/trabalhos/';
  try {
    for (const item of [
      'src',
      'exemplos',
      'scripts',
      'astro.config.mjs',
      'package.json',
      'tsconfig.json',
    ])
      cpSync(item, path(item), { recursive: true });
    symlinkSync(resolve('node_modules'), path('node_modules'), 'dir');
    // Cada cenário editorial começa vazio, mesmo quando o projeto já possui obras.
    rmSync(path(editorial), { recursive: true, force: true });
    mkdirSync(path(editorial), { recursive: true });
    mkdirSync(path('public/media'), { recursive: true });
    await run({ path, build });
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}
