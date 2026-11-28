import { bindMediaMetrics } from './media-metrics';
import { bindAudio } from './audio';

type VideoState = { automatic: boolean; pending: boolean; blocked: boolean; internalPause: boolean };
const videoState = new WeakMap<HTMLVideoElement, VideoState>();
const bound = new WeakSet<Element>();
const motion = matchMedia('(prefers-reduced-motion: reduce)');
function pause(media: HTMLMediaElement) {
  if (media.paused) return;
  const state = media instanceof HTMLVideoElement && videoState.get(media);
  if (state) state.internalPause = true;
  media.pause();
}
export function pauseWithin(root: ParentNode) {
  root.querySelectorAll<HTMLMediaElement>('video,audio').forEach(pause);
}
export function pauseAll() {
  pauseWithin(document);
}
function showVideo(video: HTMLVideoElement, show: boolean) {
  video.hidden = !show;
  video.closest('.cover')!.querySelector<HTMLButtonElement>('.video-trigger')!.hidden = show;
}
async function startVideo(video: HTMLVideoElement, automatic: boolean) {
  const state = videoState.get(video)!;
  if (state.pending || !video.paused) return;
  state.automatic = automatic;
  state.pending = true;
  state.blocked = false;
  if (!video.hasAttribute('src')) {
    video.src = video.dataset.src!;
    video.querySelectorAll<HTMLTrackElement>('[data-src]').forEach((track) => {
      track.src = track.dataset.src!;
    });
  } else if (video.error) video.load();
  video.muted = automatic;
  showVideo(video, true);
  if (!automatic) video.focus();
  const errorBox = video.closest('.cover')!.querySelector<HTMLElement>('.media-error')!;
  errorBox.textContent = '';
  try {
    await video.play();
  } catch (error) {
    if (!(error instanceof DOMException && error.name === 'AbortError')) {
      state.blocked = true;
      showVideo(video, false);
      if (!automatic) errorBox.textContent = 'Não foi possível reproduzir. Tente novamente.';
    }
  } finally {
    state.pending = false;
  }
}
function bind(card: HTMLElement) {
  if (bound.has(card)) return;
  bound.add(card);
  const audio = card.querySelector<HTMLElement>('[data-player]');
  if (audio) {
    bindAudio(audio);
    bindMediaMetrics(card, audio.querySelector('audio')!, () => 'manual');
  }
  const video = card.querySelector<HTMLVideoElement>('video.js-media');
  if (!video) return;
  const state: VideoState = { automatic: false, pending: false, blocked: false, internalPause: false };
  videoState.set(video, state);
  bindMediaMetrics(card, video, () => state.pending && state.automatic ? 'automatico' : 'manual');
  card.querySelector('.video-trigger')!.addEventListener('click', () => startVideo(video, false));
  video.addEventListener('pause', () => {
    if (!state.internalPause) state.blocked = true;
    state.internalPause = false;
  });
  video.addEventListener('ended', () => {
    state.blocked = true;
  });
  video.addEventListener('volumechange', () => {
    if (!video.muted) state.automatic = false;
  });
  // Uma ação nos controles nativos também tem prioridade sobre o autoplay.
  for (const event of ['pointerdown', 'keydown'])
    video.addEventListener(event, () => {
      state.automatic = false;
    });
  video.addEventListener('error', () => {
    state.blocked = true;
    showVideo(video, false);
    card.querySelector<HTMLElement>('.media-error')!.textContent =
      'Vídeo indisponível. Tente novamente.';
  });
}
export function visibleFraction(element: Element) {
  const r = element.getBoundingClientRect();
  if (!r.height || !r.width || r.right <= 0 || r.left >= innerWidth) return 0;
  return (
    Math.max(0, Math.min(innerHeight, r.bottom) - Math.max(0, r.top)) / Math.min(r.height, innerHeight)
  );
}
export function refreshMedia() {
  const cards = document.querySelectorAll<HTMLElement>('article.work');
  const suspended = document.hidden || !!document.querySelector('dialog[open]');
  let candidate: HTMLVideoElement | undefined;
  let occupied = false;
  for (const card of cards) {
    bind(card);
    const media = card.querySelector<HTMLMediaElement>('video.js-media, audio[data-src]');
    if (!media) continue;
    const video = media instanceof HTMLVideoElement ? media : undefined;
    const region = video ? video.closest('.cover')! : card;
    const fraction = visibleFraction(region);
    const state = video && videoState.get(video);
    if (suspended || !fraction || (state?.automatic && motion.matches)) {
      pause(media);
      continue;
    }
    if (!media.paused || state?.pending) occupied = true;
    if (
      video &&
      !candidate &&
      !state?.blocked &&
      fraction >= Number(document.body.dataset.videoThreshold)
    )
      candidate = video;
  }
  if (candidate && !suspended && !occupied && !motion.matches)
    void startVideo(candidate, true);
}
document.addEventListener(
  'play',
  (event) => {
    if (!(event.target instanceof HTMLMediaElement)) return;
    const current = event.target;
    const videos = document.querySelectorAll<HTMLMediaElement>('.work video,.work audio');
    if (current instanceof HTMLVideoElement && videoState.get(current)?.automatic) {
      const manualActive = [...videos].some(
        (other) =>
          other !== current &&
          !other.paused &&
          !(other instanceof HTMLVideoElement && videoState.get(other)?.automatic),
      );
      if (manualActive) {
        pause(current);
        return;
      }
    }
    videos.forEach((other) => {
      if (other !== event.target) pause(other);
    });
  },
  true,
);
addEventListener('pagehide', pauseAll);
document.addEventListener('visibilitychange', refreshMedia);
motion.addEventListener('change', refreshMedia);
let scheduled = false;
export function scheduleMedia() {
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(() => {
    scheduled = false;
    refreshMedia();
  });
}
addEventListener('scroll', scheduleMedia, { passive: true });
addEventListener('resize', scheduleMedia);
