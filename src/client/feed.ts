import { measure } from './analytics';
import { mediaMarks, restoreMediaMarks } from './media-metrics';
import { pauseAll, pauseWithin, refreshMedia, visibleFraction } from './media';
type Snapshot = {
  order: string[];
  filter: string;
  visited: string[];
  limit: number;
  expanded: string[];
  mediaMarks?: string[];
  readingPositions?: Record<string, number>;
  y: number;
};
function shuffled(ids: string[]) {
  const order = [...ids];
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}
export function initFeed(collection: HTMLElement) {
  const templates = new Map(
    Array.from(document.querySelectorAll<HTMLTemplateElement>('template[data-work]'), (t) => [
      t.dataset.work!,
      t,
    ]),
  );
  const ids = [...templates.keys()];
  const cards = new Map<string, HTMLElement>();
  const controls = document.querySelector<HTMLElement>('.controls')!;
  const end = document.querySelector<HTMLElement>('.sequence-end')!;
  const more = end.querySelector<HTMLButtonElement>('[data-more]')!;
  const again = end.querySelector<HTMLButtonElement>('[data-again]')!;
  const filters = Array.from(controls.querySelectorAll<HTMLButtonElement>('[data-filter]'));
  const progress = controls.querySelector<HTMLProgressElement>('progress')!;
  const count = controls.querySelector<HTMLElement>('#count')!;
  const batch = Number(collection.dataset.batch);
  const dwell = Number(collection.dataset.dwell);
  const threshold = Number(collection.dataset.visibility);
  const back =
    (performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming)?.type ===
    'back_forward';
  const previous: Snapshot | undefined = back ? history.state?.coiabFeed : undefined;
  const saved =
    previous &&
    Array.isArray(previous.order) &&
    previous.order.length === ids.length &&
    new Set(previous.order).size === ids.length &&
    previous.order.every((id) => templates.has(id))
      ? previous
      : undefined;
  restoreMediaMarks(saved?.mediaMarks);
  let order = saved?.order ?? shuffled(ids);
  let filter = saved?.filter ?? 'all';
  let limit = saved?.limit ?? batch;
  const visited = new Set(saved?.visited ?? []);
  const expanded = new Set(saved?.expanded ?? []);
  const readingPositions = new Map(Object.entries(saved?.readingPositions ?? {}));
  const timers = new Map<string, number>();
  let visibleIds: string[] = [];
  let observer: IntersectionObserver | undefined;

  function eligible() {
    return order.filter((id) => filter === 'all' || templates.get(id)!.dataset.format === filter);
  }
  function updateCount() {
    progress.value = visited.size;
    count.textContent = visited.size + ' de ' + ids.length + ' explorados';
  }
  function qualifies(card: HTMLElement) {
    return (
      !document.hidden && !document.querySelector('dialog[open]') && visibleFraction(card) >= threshold
    );
  }
  function cancelTimers() {
    timers.forEach(clearTimeout);
    timers.clear();
  }
  function track() {
    for (const id of visibleIds) {
      const card = cards.get(id)!;
      if (!qualifies(card)) {
        clearTimeout(timers.get(id));
        timers.delete(id);
        continue;
      }
      if (visited.has(id) || timers.has(id)) continue;
      timers.set(
        id,
        window.setTimeout(() => {
          timers.delete(id);
          if (qualifies(card)) {
            visited.add(id);
            updateCount();
            measure({ name: 'content_view', card });
            if (visited.size === ids.length) measure({ name: 'feed_complete' });
          }
        }, dwell),
      );
    }
  }
  function save() {
    const state: Snapshot = {
      order,
      filter,
      limit,
      visited: [...visited],
      expanded: [...expanded],
      mediaMarks: mediaMarks(),
      readingPositions: Object.fromEntries(readingPositions),
      y: scrollY,
    };
    try {
      history.replaceState({ ...history.state, coiabFeed: state }, '');
    } catch {}
  }
  function render(reset: boolean) {
    const matches = eligible();
    const next = matches.slice(0, limit);
    if (reset) {
      cancelTimers();
      for (const id of visibleIds) {
        if (next.includes(id)) continue;
        const outgoing = cards.get(id)!;
        pauseWithin(outgoing);
        outgoing.remove();
      }
    }
    for (const [index, id] of next.entries()) {
      let card = cards.get(id);
      if (!card) {
        card = templates.get(id)!.content.firstElementChild!.cloneNode(true) as HTMLElement;
        cards.set(id, card);
        for (const panel of card.querySelectorAll<HTMLDetailsElement>('details')) {
          const key = panel.classList.contains('transcript') ? id + ':transcript' : id;
          const body = panel.querySelector<HTMLElement>('.reading-body');
          panel.open = expanded.has(key);
          let userOpened = false;
          const article = card;
          if (panel.classList.contains('reading')) {
            panel.querySelector('summary')!.addEventListener('click', () => { userOpened = !panel.open; });
          }
          panel.addEventListener('toggle', () => {
            if (userOpened && panel.open) measure({ name: 'article_expand', card: article });
            userOpened = false;
            if (panel.open) expanded.add(key);
            else expanded.delete(key);
            track();
          });
          if (body) {
            const position = readingPositions.get(key);
            if (panel.open && position) requestAnimationFrame(() => { body.scrollTop = position; });
            body.addEventListener('scroll', () => {
              if (panel.open && body.isConnected) readingPositions.set(key, body.scrollTop);
            }, { passive: true });
          }
        }
      }
      const atPosition = collection.children.item(index);
      if (atPosition !== card) collection.insertBefore(card, atPosition);
    }
    visibleIds = next;
    for (const button of filters)
      button.setAttribute('aria-pressed', String(button.dataset.filter === filter));
    more.hidden = next.length >= matches.length;
    again.hidden = !matches.length || !more.hidden;
    end.querySelector('[data-end-message]')!.textContent = !matches.length
      ? ids.length
        ? 'Nenhum trabalho neste formato.'
        : 'A exposição ainda não tem trabalhos disponíveis.'
      : !more.hidden
        ? ''
        : filter === 'all'
          ? 'Fim da seleção de trabalhos.'
          : 'Fim dos trabalhos deste formato.';
    updateCount();
    track();
    refreshMedia();
  }
  function loadMore(manual: boolean) {
    if (more.hidden) return;
    const first = visibleIds.length;
    limit += batch;
    render(false);
    if (manual) cards.get(visibleIds[first])?.querySelector<HTMLAnchorElement>('.work-link')?.focus();
  }
  for (const button of filters)
    button.addEventListener('click', () => {
      if (filter === button.dataset.filter) return;
      const next = button.dataset.filter;
      if (next !== 'all' && next !== 'audio' && next !== 'video' && next !== 'texto') return;
      filter = next;
      measure({ name: 'filter_change', filter: next === 'all' ? 'todos' : next });
      limit = batch;
      render(true);
    });
  function shuffle() {
    pauseAll();
    restoreMediaMarks();
    measure({ name: 'feed_shuffle' });
    order = shuffled(ids);
    visited.clear();
    expanded.clear();
    readingPositions.clear();
    cards.forEach((card) => {
      for (const panel of card.querySelectorAll<HTMLDetailsElement>('details[open]')) {
        const body = panel.querySelector<HTMLElement>('.reading-body');
        if (body) body.scrollTop = 0;
        panel.open = false;
      }
    });
    limit = batch;
    render(true);
    collection.focus({ preventScroll: true });
    collection.scrollIntoView();
    track();
  }
  controls.querySelector('.shuffle')!.addEventListener('click', shuffle);
  again.addEventListener('click', shuffle);
  more.addEventListener('click', () => loadMore(true));
  collection.addEventListener('click', save, true);
  addEventListener('pagehide', () => {
    save();
    cancelTimers();
    observer?.disconnect();
  });
  addEventListener('pageshow', () => {
    observer?.observe(more);
    track();
  });
  document.addEventListener('visibilitychange', track);
  for (const dialog of document.querySelectorAll('dialog')) {
    dialog.addEventListener('close', track);
    new MutationObserver(track).observe(dialog, { attributes: true, attributeFilter: ['open'] });
  }
  addEventListener('scroll', track, { passive: true });
  addEventListener('resize', track);
  if ('ResizeObserver' in window) new ResizeObserver(track).observe(collection);
  controls.hidden = false;
  end.hidden = false;
  render(true);
  document.querySelector<HTMLElement>('.fallback')!.hidden = true;
  if (saved)
    requestAnimationFrame(() => {
      scrollTo(0, saved.y);
      track();
    });
  if (typeof IntersectionObserver === 'function') {
    observer = new IntersectionObserver(
      (entries) => {
        if (document.activeElement !== more && entries.some((e) => e.isIntersecting)) loadMore(false);
      },
      { rootMargin: '0px 0px 130px' },
    );
    observer.observe(more);
  }
}
