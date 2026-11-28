import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { parse } from 'parse5';

function files(root, sub = '') {
  if (!existsSync(root)) return [];
  return readdirSync(join(root, sub), { withFileTypes: true }).flatMap((entry) => {
    const name = join(sub, entry.name);
    if (entry.isSymbolicLink()) throw Error('Link simbólico na distribuição: ' + name);
    return entry.isDirectory() ? files(root, name) : [name.split(sep).join('/')];
  });
}

export function verifyOutput({ dir, publicDir, base, origin, demo }) {
  const used = new Set();
  const output = files(dir);
  const html = output.filter((path) => path.endsWith('.html'));
  for (const file of html) {
    const document = parse(readFileSync(join(dir, file), 'utf8'), { scriptingEnabled: false });
    const page = new URL(base + file.replace(/index\.html$/, ''), origin);
    function check(value) {
      if (!value || value.startsWith('#') || /^(mailto:|tel:|data:)/i.test(value)) return;
      const url = new URL(value, page);
      if (!['http:', 'https:'].includes(url.protocol))
        throw Error(file + ' · endereço inválido: ' + value);
      if (url.origin !== origin) return;
      if (!url.pathname.startsWith(base)) {
        if (/^https?:\/\//.test(value)) return;
        throw Error(file + ' · referência fora da base: ' + value);
      }
      let path = decodeURIComponent(url.pathname.slice(base.length));
      if (!path || path.endsWith('/')) path += 'index.html';
      const candidate = join(dir, path);
      if (
        relative(dir, candidate).startsWith('..') ||
        !existsSync(candidate) ||
        !statSync(candidate).isFile()
      )
        throw Error(file + ' · referência ausente: ' + value);
      used.add(path);
    }
    function visit(node) {
      const attrs = Object.fromEntries((node.attrs ?? []).map((a) => [a.name, a.value]));
      for (const key of ['href', 'src', 'poster', 'data-src', 'data-url'])
        if (attrs[key]) check(attrs[key]);
      if (attrs.srcset) for (const part of attrs.srcset.split(',')) check(part.trim().split(/\s+/)[0]);
      if (attrs.property === 'og:image' || attrs.property === 'og:url') check(attrs.content);
      if (attrs.style)
        for (const match of attrs.style.matchAll(/url\(["']?([^)"']+)["']?\)/g)) check(match[1]);
      if (node.content) visit(node.content);
      node.childNodes?.forEach(visit);
    }
    visit(document);
  }
  for (const file of files(publicDir)) {
    if (!used.has(file)) throw Error('Arquivo público sem referência em conteúdo liberado: ' + file);
  }
  if (!demo && output.some((path) => path.startsWith('estudo/') || path.startsWith('coluna/')))
    throw Error('Material de estudo na saída de publicação.');
  console.log(
    'Validação estática: ' + html.length + ' páginas, referências locais conferidas em ' + base,
  );
}
