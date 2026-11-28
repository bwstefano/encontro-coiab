import { parseFragment, serialize, type DefaultTreeAdapterMap } from 'parse5';
import { href, type PublicEntry } from './catalog';

// O Markdown já foi convertido em HTML pelo Astro. Resolva os endereços
// editoriais da mesma forma no cartão e na rota profunda de cada obra.
export function renderBody(entry: PublicEntry) {
  const fragment = parseFragment(entry.rendered?.html ?? '');
  const cover = entry.data.cover && href(entry.data.cover);
  let hasCover = false;
  function visit(node: DefaultTreeAdapterMap['node']) {
    if ('attrs' in node) {
      for (const attr of node.attrs) {
        if (attr.name === 'id') attr.value = entry.data.id + '-' + attr.value;
        if (attr.name === 'href' && attr.value.startsWith('#'))
          attr.value = '#' + entry.data.id + '-' + attr.value.slice(1);
        if (
          ['href', 'src'].includes(attr.name) &&
          attr.value.startsWith('/') &&
          !attr.value.startsWith('//')
        )
          attr.value = href(attr.value);
      }
      if (node.tagName === 'img') {
        if (cover && node.attrs.some((attr) => attr.name === 'src' && attr.value === cover))
          hasCover = true;
        if (!node.attrs.some((attr) => attr.name === 'loading'))
          node.attrs.push({ name: 'loading', value: 'lazy' });
      }
    }
    if ('childNodes' in node) node.childNodes.forEach(visit);
  }
  visit(fragment);
  return { html: serialize(fragment), hasCover };
}
