// O HTML só traz o ID nos builds editoriais autorizados. Uma cópia desse HTML
// em outro domínio também precisa permanecer inativa.
const body = document.body;
const href = document.querySelector<HTMLLinkElement>('link[rel=canonical]')?.href;
const canonical = href ? new URL(href) : undefined;
const base = body.dataset.base || '/';
const key = 'coiab:oposicao:' + base;
const id = body.dataset.measurement || '';
const disableKey = `ga-disable-${id}` as const;
const eligible = !!id && canonical?.origin === location.origin && location.protocol === 'https:';
const pageKind = body.dataset.pageKind;
const control = document.querySelector<HTMLButtonElement>('[data-opt-out]');
const status = document.querySelector<HTMLElement>('[data-privacy-status]');
const cookiePrefix = 'coiabexpo';

type Filter = 'todos' | 'texto' | 'video' | 'audio';
export type Method = 'copiar' | 'whatsapp' | 'facebook' | 'email' | 'nativo';
export type PlayOrigin = 'automatico' | 'manual';
type Event =
  | { name: 'page_view'; card?: HTMLElement }
  | { name: 'feed_shuffle' | 'feed_complete' | 'about_open' }
  | { name: 'filter_change'; filter: Filter }
  | { name: 'content_view' | 'article_expand'; card: HTMLElement }
  | { name: 'share'; card: HTMLElement; method: Method }
  | { name: 'audio_start' | 'video_start' | 'video_complete'; card: HTMLElement; origin: PlayOrigin }
  | { name: 'audio_complete'; card: HTMLElement }
  | { name: 'video_progress'; card: HTMLElement; origin: PlayOrigin; percent: number };

declare global {
  interface Window {
    dataLayer?: IArguments[];
    gtag?: (...args: unknown[]) => void;
    [disabledId: `ga-disable-${string}`]: boolean;
  }
}
type Hit = { name: Event['name']; params: Record<string, string | number> };
let phase: 'off' | 'loading' | 'ready' | 'failed' = 'off';
let opposed = false;
let storageFailed = false;
let tag: HTMLScriptElement | undefined;
const pending: Hit[] = [];

function measurePage() {
  const card =
    pageKind === 'Trabalho' ? document.querySelector<HTMLElement>('main article.work') : undefined;
  measure(card ? { name: 'page_view', card } : { name: 'page_view' });
}

function preferenceBlocks() {
  try {
    return localStorage.getItem(key) !== null;
  } catch {
    storageFailed = true;
    return true;
  }
}

function clearCookies() {
  // O prefixo, domínio e caminho são os mesmos da configuração da tag.
  try {
    for (const part of document.cookie.split(';')) {
      const name = part.split('=')[0].trim();
      if (!/^coiabexpo_ga(?:_[A-Za-z0-9_]+)?$/.test(name)) continue;
      for (const domain of ['', '; Domain=' + location.hostname])
        document.cookie = name + '=; Max-Age=0; Path=' + base + domain + '; SameSite=Lax';
    }
  } catch {
    /* Alguns navegadores bloqueiam todo o acesso a cookies. */
  }
}
function showPreference() {
  if (!control || !status) return;
  control.hidden = false;
  control.setAttribute('aria-disabled', String(opposed || storageFailed));
  if (storageFailed)
    status.textContent =
      'Estatísticas desativadas nesta visita. O armazenamento da preferência está indisponível.';
  else if (opposed) status.textContent = 'Estatísticas desativadas por sua escolha neste navegador.';
  else if (phase === 'failed')
    status.textContent = 'O serviço de estatísticas está indisponível nesta visita.';
  else if (id && !eligible) status.textContent = 'A medição está desativada neste endereço.';
  else status.textContent = '';
}
function stop() {
  if (id) window[disableKey] = true;
  if (phase === 'loading' || phase === 'ready') {
    pending.length = 0;
    if (window.dataLayer) window.dataLayer.length = 0;
    tag?.remove();
  }
  phase = 'off';
  clearCookies();
  showPreference();
}
function syncPreference() {
  if (preferenceBlocks()) {
    opposed = true;
    stop();
  }
}
function transportFailed() {
  if (opposed) return;
  if (id) window[disableKey] = true;
  phase = 'failed';
  pending.length = 0;
  showPreference();
}

function sendCommand(...command: unknown[]) {
  try {
    window.gtag!(...command);
    return true;
  } catch {
    transportFailed();
    return false;
  }
}

function maySend() {
  if (!eligible || opposed || storageFailed || phase === 'failed') return false;
  if (preferenceBlocks()) {
    opposed = true;
    stop();
    return false;
  }
  return true;
}

export function measure(event: Event) {
  if (!maySend()) return false;
  const params: Hit['params'] = {};
  if ('card' in event && event.card) {
    const { id: contentId, format } = event.card.dataset;
    if (
      !contentId ||
      !/^[a-z0-9-]{1,100}$/.test(contentId) ||
      !format ||
      !['texto', 'audio', 'video'].includes(format)
    )
      return false;
    params.content_id = contentId;
    params.content_format = format;
  }
  if ('filter' in event) params.filter = event.filter;
  if ('origin' in event) params.play_origin = event.origin;
  if ('percent' in event) params.percent = event.percent;
  if ('method' in event) params.method = event.method;
  if (phase === 'ready') return sendCommand('event', event.name, params);
  else if (phase === 'loading' && pending.length < 100) pending.push({ name: event.name, params });
  else return false;
  return true;
}

export function initAnalytics() {
  syncPreference();
  showPreference();
  control?.addEventListener('click', () => {
    if (opposed || storageFailed) return;
    opposed = true;
    stop();
    try {
      localStorage.setItem(key, '1');
    } catch {
      storageFailed = true;
      showPreference();
    }
  });
  addEventListener('storage', (event) => {
    if (event.key === key || event.key === null) syncPreference();
  });
  addEventListener('pageshow', (event) => {
    syncPreference();
    if (event.persisted) measurePage();
  });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) syncPreference();
  });
  if (!maySend() || !canonical) return;
  // Verifica a capacidade de registrar oposição antes do primeiro pedido.
  try {
    localStorage.setItem(key + ':teste', '1');
    localStorage.removeItem(key + ':teste');
  } catch {
    storageFailed = true;
    stop();
    return;
  }

  // O código da obra é suficiente para medi-la. O caminho enviado indica só o tipo de página.
  const pagePath = pageKind === 'Trabalho' ? 'trabalhos/' : pageKind === 'Sobre' ? 'sobre/' : '';
  const settings = {
    page_location: new URL(base + pagePath, canonical.origin).href,
    page_referrer: '',
    ignore_referrer: true,
    page_title: pageKind,
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    cookie_prefix: cookiePrefix,
    cookie_domain: location.hostname,
    cookie_path: base,
    cookie_flags: 'SameSite=Lax;Secure',
    cookie_expires: 60 * 24 * 60 * 60,
    cookie_update: false,
  };
  phase = 'loading';
  window[disableKey] = false;
  window.dataLayer = [];
  window.gtag = function (..._args: unknown[]) {
    window.dataLayer!.push(arguments);
  };
  sendCommand('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  sendCommand('set', 'linker', { domains: [], accept_incoming: false, decorate_forms: false });
  sendCommand('set', settings);
  sendCommand('js', new Date());
  if (!maySend()) return;
  measurePage();

  tag = document.createElement('script');
  tag.async = true;
  tag.referrerPolicy = 'no-referrer';
  tag.onload = () => {
    if (!maySend()) return;
    if (!sendCommand('config', id, settings)) return;
    phase = 'ready';
    for (const hit of pending.splice(0)) {
      if (!maySend() || !sendCommand('event', hit.name, hit.params)) break;
    }
  };
  tag.onerror = transportFailed;
  try {
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(tag);
  } catch {
    transportFailed();
  }
}
