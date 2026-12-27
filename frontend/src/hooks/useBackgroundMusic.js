import { useCallback, useEffect, useState } from "react";
import musicFile from "../assets/audio/audioJeu.mp3";
import { createMusic } from "../audio/music";

// One player for the whole application: the music goes on from a page to the other. Its position is kept in
// localStorage, so that a reload resumes it.
let player = null;
function getMusic() {
  if (player) return player;
  const audio = new Audio(musicFile);
  audio.loop = true;
  audio.currentTime = parseFloat(localStorage.getItem("lastAudioTime")) || 0;
  audio.addEventListener("timeupdate", () => localStorage.setItem("lastAudioTime", audio.currentTime));
  player = createMusic(audio);
  return player;
}

const readMuted = () => localStorage.getItem("isMuted") === "true";

/** Plays the background music while the page is shown, unless the player muted the sound. */
export function useBackgroundMusic() {
  const [isMuted, setMuted] = useState(readMuted);

  useEffect(() => {
    const music = getMusic();
    const play = () => {
      if (!readMuted()) music.play();
    };
    window.addEventListener("click", play);
    play();
    return () => {
      window.removeEventListener("click", play);
      music.pause();
    };
  }, []);

  const setIsMuted = useCallback((muted) => {
    localStorage.setItem("isMuted", muted); // at once: the click listener reads it
    setMuted(muted);
    if (muted) getMusic().pause();
    else getMusic().play();
  }, []);

  const fadeOut = useCallback(() => getMusic().fadeOut(), []);
  const stop = useCallback(() => getMusic().pause(), []);

  return { isMuted, setIsMuted, fadeOut, stop };
}
