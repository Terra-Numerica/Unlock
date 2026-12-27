import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createMusic, MUSIC_VOLUME } from "./music";

function fakeAudio() {
  return {
    paused: true,
    volume: 1,
    play: vi.fn(function () {
      this.paused = false;
      return Promise.resolve();
    }),
    pause: vi.fn(function () {
      this.paused = true;
    }),
  };
}

describe("background music", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("fades in, and does not start over when already playing", async () => {
    const audio = fakeAudio();
    const music = createMusic(audio);
    music.play();
    expect(audio.volume).toBe(0);
    await vi.advanceTimersByTimeAsync(500);
    expect(audio.volume).toBe(MUSIC_VOLUME);

    music.play(); // another click on the page
    expect(audio.volume).toBe(MUSIC_VOLUME);
    expect(audio.play).toHaveBeenCalledOnce();
  });

  it("fades out gradually, then pauses", async () => {
    const audio = fakeAudio();
    const music = createMusic(audio);
    music.play();
    await vi.advanceTimersByTimeAsync(500);

    const silent = music.fadeOut();
    await vi.advanceTimersByTimeAsync(15);
    expect(audio.volume).toBeGreaterThan(0);
    expect(audio.volume).toBeLessThan(MUSIC_VOLUME);
    expect(audio.paused).toBe(false);
    await vi.advanceTimersByTimeAsync(200);
    await silent;
    expect(audio.paused).toBe(true);
  });

  it("still ends a fade out interrupted by the mute button", async () => {
    const audio = fakeAudio();
    const music = createMusic(audio);
    music.play();
    await vi.advanceTimersByTimeAsync(500);
    const silent = music.fadeOut();
    music.pause();
    await silent;
    expect(audio.paused).toBe(true);
  });

  it("is silent at once when it does not play", async () => {
    const audio = fakeAudio();
    await createMusic(audio).fadeOut();
    expect(audio.paused).toBe(true);
  });
});
