import { useCallback, useEffect, useRef } from "react";
import { MUTE_SILENCES_EFFECTS } from "../constants/game";
import { morseTones } from "../game/morse";

const UNIT_S = 0.08; // length of a dot
const TONE_HZ = 620;
const VOLUME = 0.25;

/** Returns play(code): sounds the Morse code of a character, after the ones still being heard. */
export function useMorsePlayer({ muted = false } = {}) {
  const context = useRef(null);
  const free = useRef(0); // time from which the next character may start
  const enabled = !(muted && MUTE_SILENCES_EFFECTS);

  // Silence when the window closes, or the sound is muted
  useEffect(
    () => () => {
      context.current?.close();
      context.current = null;
      free.current = 0;
    },
    [enabled],
  );

  return useCallback(
    (code) => {
      const Context = window.AudioContext ?? window.webkitAudioContext;
      if (!enabled || !Context) return;
      context.current ??= new Context(); // on a key press: browsers allow sound from there
      const audio = context.current;
      audio.resume();
      const from = Math.max(audio.currentTime, free.current);
      const { tones, duration } = morseTones(code);
      for (const { start, length } of tones) {
        const begin = from + start * UNIT_S;
        const end = begin + length * UNIT_S;
        const oscillator = audio.createOscillator();
        const gain = audio.createGain();
        oscillator.frequency.value = TONE_HZ;
        // short ramps: a tone cut sharply clicks
        gain.gain.setValueAtTime(0, begin);
        gain.gain.linearRampToValueAtTime(VOLUME, begin + 0.005);
        gain.gain.setValueAtTime(VOLUME, end - 0.005);
        gain.gain.linearRampToValueAtTime(0, end);
        oscillator.connect(gain).connect(audio.destination);
        oscillator.start(begin);
        oscillator.stop(end);
      }
      free.current = from + duration * UNIT_S;
    },
    [enabled],
  );
}
