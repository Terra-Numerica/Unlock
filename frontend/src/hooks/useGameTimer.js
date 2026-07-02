import { useEffect, useRef, useState } from "react";
import socket from "../socket";
import { GAME_TIME_SECONDS } from "../constants/game";

export function useGameTimer({ roomId, pseudo, onGameOver }) {
  const [temps, setTemps] = useState(GAME_TIME_SECONDS);
  const isMounted = useRef(true);

  useEffect(() => {
    isMounted.current = true;
    let timerSolo;

    const handleTimerUpdate = (newTime) => {
      if (isMounted.current) setTemps(newTime);
    };

    if (roomId) {
      socket.emit("join-room", {
        roomCode: roomId,
        pseudo: pseudo || "Joueur",
      });
      socket.on("timer-update", handleTimerUpdate);
    } else {
      timerSolo = setInterval(() => {
        if (!isMounted.current) return;
        setTemps((prev) => {
          if (prev <= 0) {
            clearInterval(timerSolo);
            onGameOver?.();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      isMounted.current = false;
      if (timerSolo) clearInterval(timerSolo);
      if (roomId) {
        socket.off("timer-update", handleTimerUpdate);
      }
    };
  }, [roomId, pseudo, onGameOver]);

  return { temps, setTemps };
}
