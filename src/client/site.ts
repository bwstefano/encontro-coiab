import { initAnalytics, measure, type Method } from './analytics';
import { initFeed } from './feed';
import { pauseAll, refreshMedia, scheduleMedia } from './media';

initAnalytics();
const trigger = document.querySelector<HTMLAnchorElement>('.about-trigger');
const about = document.querySelector<HTMLDialogElement>('#about');
if (trigger && about?.showModal) {
  trigger.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    pauseAll();
    trigger.focus({ preventScroll: true });
    about.showModal();
    measure({ name: 'about_open' });
  });
}
document.querySelectorAll<HTMLDialogElement>('dialog').forEach((dialog) => {
  dialog.querySelector('.dismiss')!.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', scheduleMedia);
});

const share = document.querySelector<HTMLDialogElement>('#share-dialog')!;
const input = share.querySelector<HTMLInputElement>('#share-url')!;
const status = share.querySelector<HTMLElement>('[data-copy-status]')!;
const native = share.querySelector<HTMLButtonElement>('[data-native]')!;
let title = '';
let sharedCard: HTMLElement | null = null;
function measureShare(method: Method) {
  if (sharedCard) measure({ name: 'share', card: sharedCard, method });
}
for (const link of share.querySelectorAll<HTMLAnchorElement>('[data-channel]')) {
  link.addEventListener('click', () => {
    const method = link.dataset.channel;
    if (method === 'whatsapp' || method === 'facebook' || method === 'email') measureShare(method);
  });
}
document.addEventListener('click', (event) => {
  const trigger = (event.target as Element).closest<HTMLButtonElement>('.share-work');
  if (!trigger) return;
  const card = trigger.closest<HTMLElement>('.work')!;
  const url = new URL(card.dataset.url!, location.origin).href;
  if (!share.showModal) {
    location.assign(url);
    return;
  }
  sharedCard = card;
  title = card.querySelector('h1,h2')!.textContent!.trim();
  input.value = url;
  status.textContent = '';
  share.querySelector('[data-share-title]')!.textContent = title;
  const encoded = encodeURIComponent(url);
  const destinations: Record<string, string> = {
    whatsapp: 'https://wa.me/?text=' + encodeURIComponent(title + ' ' + url),
    facebook: 'https://www.facebook.com/sharer/sharer.php?u=' + encoded,
    email: 'mailto:?subject=' + encodeURIComponent(title) + '&body=' + encoded,
  };
  for (const a of share.querySelectorAll<HTMLAnchorElement>('[data-channel]')) {
    a.href = destinations[a.dataset.channel!];
    a.rel = 'noreferrer';
  }
  native.hidden = typeof navigator.share !== 'function';
  pauseAll();
  trigger.focus({ preventScroll: true });
  share.showModal();
});
native.addEventListener('click', async () => {
  measureShare('nativo');
  try {
    await navigator.share({ title, url: input.value });
  } catch (error) {
    if (!(error instanceof DOMException && error.name === 'AbortError'))
      status.textContent = 'Use a opção de copiar o link.';
  }
});
share.querySelector('.copy-link')!.addEventListener('click', async () => {
  measureShare('copiar');
  input.focus();
  input.select();
  status.textContent = 'Link selecionado para copiar.';
  try {
    await navigator.clipboard.writeText(input.value);
    status.textContent = 'Link copiado.';
  } catch {}
});
const collection = document.querySelector<HTMLElement>('.collection');
if (collection) initFeed(collection);
else refreshMedia();
