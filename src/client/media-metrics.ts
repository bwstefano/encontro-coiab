import { measure, type PlayOrigin } from './analytics';

let sent = new Set<string>();
export function mediaMarks() {
  return [...sent];
}
export function restoreMediaMarks(marks: string[] = []) {
  sent = new Set(marks);
}

export function bindMediaMetrics(
  card: HTMLElement,
  media: HTMLMediaElement,
  startOrigin: () => PlayOrigin,
) {
  const video = media instanceof HTMLVideoElement;
  let origin: PlayOrigin = 'manual';
  let previous = media.currentTime;
  let playing = false;
  type MediaEvent = Extract<
    Parameters<typeof measure>[0],
    { origin: PlayOrigin } | { name: 'audio_complete' }
  >;
  function once(event: MediaEvent) {
    const key = [card.dataset.id, event.name, 'percent' in event ? event.percent : ''].join(':');
    if (!sent.has(key) && measure(event)) sent.add(key);
  }
  media.addEventListener('play', () => {
    origin = startOrigin();
  });
  media.addEventListener('playing', () => {
    if (media.paused) return;
    playing = true;
    previous = media.currentTime;
    once({ name: video ? 'video_start' : 'audio_start', card, origin });
  });
  function progress() {
    const now = media.currentTime;
    if (video && playing && !media.seeking && Number.isFinite(media.duration) && media.duration > 0) {
      for (const percent of [25, 50, 75]) {
        const threshold = (media.duration * percent) / 100;
        if (previous < threshold && now >= threshold)
          once({ name: 'video_progress', card, percent, origin });
      }
    }
    previous = now;
  }
  media.addEventListener('seeking', () => {
    playing = false;
  });
  media.addEventListener('seeked', () => {
    previous = media.currentTime;
    playing = !media.paused;
  });
  media.addEventListener('timeupdate', progress);
  media.addEventListener('pause', () => {
    progress();
    playing = false;
  });
  media.addEventListener('ended', () => {
    if (video) once({ name: 'video_complete', card, origin });
    else once({ name: 'audio_complete', card });
  });
}
