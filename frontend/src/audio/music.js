// The background music: play, pause and fades of one audio element. See hooks/useBackgroundMusic.js.

export const MUSIC_VOLUME = 0.45;

export function createMusic(audio) {
  let stopFade = () => {};

  // Bring the volume to `target` by `step` every `delay` ms. Resolves when done, or replaced by another fade
  const fade = (target, step, delay) => {
    stopFade();
    return new Promise((resolve) => {
      const timer = setInterval(() => {
        const gap = target - audio.volume;
        if (Math.abs(gap) > step) {
          audio.volume += Math.sign(gap) * step;
          return;
        }
        audio.volume = target;
        stopFade();
      }, delay);
      stopFade = () => {
        clearInterval(timer);
        stopFade = () => {};
        resolve();
      };
    });
  };

  return {
    /** Start the music with a fade in; nothing to do if it already plays. */
    play() {
      if (!audio.paused) return;
      stopFade();
      audio.volume = 0;
      // a browser refuses to play before the first click: the next one tries again
      audio.play()?.then(() => fade(MUSIC_VOLUME, 0.05, 30)).catch(() => {});
    },

    pause() {
      stopFade();
      audio.pause();
    },

    /** Fade out then pause: resolves when the music is silent. */
    async fadeOut() {
      if (!audio.paused) await fade(0, 0.1, 15);
      audio.pause();
    },
  };
}
