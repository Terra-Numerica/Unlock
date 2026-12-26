import { useEffect, useRef, useState } from "react";
import { GAME_TIME_SECONDS } from "../constants/game";

// The chronometer. Solo: counted here. In a room (roomId): kept by the server and received through
// setTemps (see multiplayer/useRoomGame.js), so the same time runs for the whole team.
export function useGameTimer({ roomId, onGameOver }) {
  const [temps, setTemps] = useState(GAME_TIME_SECONDS);
  const isMounted = useRef(true);

  useEffect(() => {
    isMounted.current = true;
    let timerSolo;

    if (!roomId) {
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
    };
  }, [roomId, onGameOver]);

  return { temps, setTemps };
}
