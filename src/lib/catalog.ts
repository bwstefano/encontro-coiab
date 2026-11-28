import { getCollection, type CollectionEntry } from 'astro:content';
import { existsSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import site from '../config/site.json';
import exampleIdentity from '../../exemplos/identidade.json';

declare const __COIAB_DEMO__: boolean;
export const demo = __COIAB_DEMO__;
export const config = site;
export function measurementIdFor(siteUrl: URL | undefined) {
  const { enabled, measurementId, allowedOrigin } = config.analytics;
  if (demo || !import.meta.env.PROD || !enabled || !siteUrl || siteUrl.origin !== allowedOrigin)
    return '';
  if (siteUrl.protocol !== 'https:' || !siteUrl.hostname.includes('.') ||
      /(?:^|\.)(?:localhost|local)$|^[\d.]+$/.test(siteUrl.hostname)) return '';
  return /^G-[A-Z0-9]{1,20}$/.test(measurementId) ? measurementId : '';
}
export const identity = demo ? exampleIdentity : site.identity;
export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const href = (path = '') => (/^https:\/\//.test(path) ? path : base + path.replace(/^\/+/, ''));
export const permalink = (slug: string) => href('trabalhos/' + slug + '/');
export type Entry = CollectionEntry<'trabalhos'>;
export type WorkData = Extract<Entry['data'], { published: true }>;
export type PublicEntry = Entry & { data: WorkData };
export const formats = { texto: 'Texto', video: 'Vídeo', audio: 'Áudio' } as const;
export const authorLabel = ({ authors }: WorkData, separator = ' · ') =>
  authors?.join(separator) ?? 'Autoria em revisão';
export const territoryLabel = ({ location, people }: WorkData) =>
  [location ?? 'Território em revisão', people].filter(Boolean).join(' · ');

function reference(value: string, field: string, file: string, extensions?: string[]) {
  const fail = (reason: string) => {
    throw Error(file + ' · ' + field + ': ' + reason + ' (' + value + ')');
  };
  let pathname = value;
  if (/^https:\/\//.test(value)) {
    const url = new URL(value);
    if (url.username || url.password) fail('URL com credenciais');
    pathname = url.pathname;
  } else {
    if (
      /[\\#?%\u0000-\u001f]/.test(value) ||
      /^[a-z][\w+.-]*:/i.test(value) ||
      value.startsWith('/') ||
      value.split('/').some((s) => !s || s === '.' || s === '..')
    )
      fail('use caminho relativo à pasta pública ou HTTPS');
    const filePath = resolve(demo ? 'exemplos/public' : 'public', value);
    if (!existsSync(filePath) || !statSync(filePath).isFile()) fail('arquivo ausente');
  }
  if (
    extensions &&
    (!/^https:\/\//.test(value) || /\.[a-z0-9]+$/i.test(pathname)) &&
    !extensions.some((ext) => pathname.toLowerCase().endsWith('.' + ext))
  )
    fail('extensão incompatível');
}

export async function catalog(): Promise<PublicEntry[]> {
  const all = await getCollection('trabalhos');
  const ids = new Set<string>(),
    slugs = new Set<string>();
  const published: PublicEntry[] = [];
  for (const [field, value] of Object.entries(identity))
    if (value) reference(value, field, 'identidade');
  if (!Number.isInteger(config.batchSize) || config.batchSize < 1)
    throw Error('batchSize deve ser inteiro positivo');
  const visibility = config.visibility;
  if (!(
    visibility.fraction > 0 &&
    visibility.fraction <= 1 &&
    visibility.videoFraction > 0 &&
    visibility.videoFraction <= 1 &&
    visibility.milliseconds > 0
  ))
    throw Error('Parâmetros de visibilidade inválidos');
  for (const entry of all) {
    const w = entry.data;
    const fail = (reason: string) => {
      throw Error(entry.id + ': ' + reason);
    };
    if (ids.has(w.id)) fail('id duplicado: ' + w.id);
    if (slugs.has(w.slug)) fail('slug duplicado: ' + w.slug);
    ids.add(w.id);
    slugs.add(w.slug);
    if (!w.published) continue;
    if (w.cover && !w.coverAlt) fail('informe coverAlt para a capa');
    if (w.cover) reference(w.cover, 'cover', entry.id, ['webp', 'jpg', 'jpeg', 'png', 'avif']);
    if (!w.cover && !identity.social) fail('configure identity.social para trabalhos sem capa');
    if (w.format === 'texto' && !entry.body?.trim()) fail('texto precisa de corpo Markdown');
    if (w.format !== 'texto' && (!w.media || !w.duration)) fail('informe media e duration');
    if (w.format === 'texto' && (w.media || w.duration))
      fail('media e duration são campos audiovisuais');
    if (w.waveform && w.format !== 'audio') fail('waveform exige áudio');
    if ((w.captions || w.ratio) && w.format !== 'video') fail('captions e ratio exigem vídeo');
    if (w.media)
      reference(
        w.media,
        'media',
        entry.id,
        w.format === 'audio' ? ['mp3', 'm4a', 'ogg', 'wav'] : ['mp4', 'webm'],
      );
    if (w.captions) reference(w.captions, 'captions', entry.id, ['vtt']);
    if (typeof w.transcript === 'object') reference(w.transcript.href, 'transcript', entry.id);
    published.push(entry as PublicEntry);
  }
  return published;
}
