import { useCallback, useEffect, useRef } from "react";
import { MUTE_SILENCES_EFFECTS } from "../constants/game";

/**
 * The sound of a window (keypads): played while it is shown, stopped when it closes. `muted`: the player muted the
 * sound, which silences it or not (MUTE_SILENCES_EFFECTS). Returns replay(), which starts it over.
 */
export function useSoundEffect(file, { muted = false, loop = false, volume = 1 } = {}) {
  const audioRef = useRef(null);
  const enabled = !(muted && MUTE_SILENCES_EFFECTS);

  const play = useCallback(() => {
    audioRef.current?.play().catch((error) => console.log("Audio playback blocked:", error));
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;
    const audio = new Audio(file);
    audio.loop = loop;
    audio.volume = volume;
    audioRef.current = audio;
    play();
    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, [file, enabled, loop, volume, play]);

  return useCallback(() => {
    if (audioRef.current) audioRef.current.currentTime = 0;
    play();
  }, [play]);
}
