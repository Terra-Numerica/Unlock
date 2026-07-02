import { useEffect, useRef, useState } from "react";

export function useGameAudio({ musicFile, initialAudioTime = 0 }) {
  const audioRef = useRef(null);
  const [isMuted, setIsMuted] = useState(
    localStorage.getItem("isMuted") === "true",
  );

  useEffect(() => {
    if (audioRef.current == null) {
      audioRef.current = new Audio(musicFile);
    }
    const audio = audioRef.current;
    audio.currentTime = initialAudioTime;
    audio.loop = true;
    audio.volume = 0.45;

    const playAudio = () => {
      if (localStorage.getItem("isMuted") !== "true") {
        audio
          .play()
          .then(() => {
            audio.volume = 0;
            let v = 0;
            const fadeIn = setInterval(() => {
              if (v < 0.45) {
                v += 0.15;
                audio.volume = Math.min(v, 0.45);
              } else {
                clearInterval(fadeIn);
              }
            }, 20);
          })
          .catch(() => {});
      }
    };

    const saveInterval = setInterval(() => {
      if (!audio.paused) {
        localStorage.setItem("lastAudioTime", audio.currentTime);
      }
    }, 500);

    window.addEventListener("click", playAudio);
    playAudio();

    return () => {
      window.removeEventListener("click", playAudio);
      clearInterval(saveInterval);
      audio.pause();
      localStorage.setItem("lastAudioTime", audio.currentTime);
    };
  }, [initialAudioTime, musicFile]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    localStorage.setItem("isMuted", isMuted);
    if (isMuted) {
      audio.pause();
    } else {
      audio.play().catch(() => {});
    }
  }, [isMuted]);

  const fadeOutAndNavigate = (navigate, path, state) => {
    const audio = audioRef.current;
    if (!audio) return;
    const quitTime = audio.currentTime;
    localStorage.setItem("lastAudioTime", quitTime);
    let vol = audio.volume;
    const fadeOut = setInterval(() => {
      if (vol > 0.05) {
        vol -= 0.1;
        audio.volume = Math.max(vol, 0);
      } else {
        clearInterval(fadeOut);
        audio.pause();
        navigate(path, { state: state ?? { initialAudioTime: quitTime } });
      }
    }, 15);
  };

  return { audioRef, isMuted, setIsMuted, fadeOutAndNavigate };
}
