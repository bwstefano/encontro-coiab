function clockTime(seconds: number) {
  const whole = Math.floor(seconds);
  return Math.floor(whole / 60) + ':' + String(whole % 60).padStart(2, '0');
}

export function bindAudio(player: HTMLElement) {
  const audio = player.querySelector('audio')!;
  const toggle = player.querySelector<HTMLButtonElement>('.sound-toggle')!;
  const seek = player.querySelector<HTMLInputElement>('input[type=range]')!;
  const elapsed = player.querySelector<HTMLElement>('[data-elapsed]')!;
  const message = player.querySelector<HTMLElement>('.playback-error')!;
  const playGlyph = toggle.querySelector<HTMLElement>('.play-glyph')!;
  const pauseGlyph = toggle.querySelector<HTMLElement>('.pause-glyph')!;
  player.querySelector('select')?.addEventListener('change', (event) => {
    audio.playbackRate = Number((event.currentTarget as HTMLSelectElement).value);
  });
  let pendingSeek: number | null = null;

  function updateTime(seconds: number) {
    seek.value = String(seconds);
    elapsed.textContent = clockTime(seconds);
    seek.setAttribute('aria-valuetext', clockTime(seconds) + ' de ' + clockTime(Number(seek.max)));
  }

  function updateButton() {
    const playing = !audio.paused && !audio.ended;
    playGlyph.hidden = playing;
    pauseGlyph.hidden = !playing;
    toggle.setAttribute('aria-label', (playing ? 'Pausar ' : 'Reproduzir ') + toggle.dataset.title);
  }

  toggle.addEventListener('click', async () => {
    if (!audio.paused) {
      audio.pause();
      return;
    }
    if (!audio.hasAttribute('src')) audio.src = audio.dataset.src!;
    if (audio.error) audio.load();
    message.textContent = '';
    try {
      await audio.play();
    } catch (error) {
      if (!(error instanceof DOMException && error.name === 'AbortError')) {
        message.textContent = 'Não foi possível reproduzir. Tente novamente.';
      }
      updateButton();
    }
  });
  seek.addEventListener('input', () => {
    const position = Number(seek.value);
    if (audio.readyState >= HTMLMediaElement.HAVE_METADATA) audio.currentTime = position;
    else pendingSeek = position;
    updateTime(position);
  });
  audio.addEventListener('loadedmetadata', () => {
    if (pendingSeek !== null) {
      audio.currentTime = pendingSeek;
      pendingSeek = null;
    }
  });
  audio.addEventListener('timeupdate', () => updateTime(pendingSeek ?? audio.currentTime));
  for (const event of ['play', 'pause', 'ended', 'error']) audio.addEventListener(event, updateButton);
}
