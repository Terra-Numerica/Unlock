import { useEffect, useState } from "react";
import { GAME_TIME_SECONDS } from "../constants/game";

// The chronometer. Solo: counted here. In a room (roomId): kept by the server and received through
// setTemps (see multiplayer/useRoomGame.js), so the same time runs for the whole team.
export function useGameTimer({ roomId, onGameOver, paused = false }) {
  const [temps, setTemps] = useState(GAME_TIME_SECONDS);

  useEffect(() => {
    if (roomId || paused) return undefined;
    // A browser may slow down the timers of a hidden tab: count the time really gone, not the ticks
    let last = Date.now();
    const timer = setInterval(() => {
      const elapsed = Math.floor((Date.now() - last) / 1000);
      if (elapsed < 1) return;
      last += elapsed * 1000;
      setTemps((prev) => Math.max(0, prev - elapsed));
    }, 250);
    return () => clearInterval(timer);
  }, [roomId, paused]);

  useEffect(() => {
    if (!roomId && temps === 0) onGameOver?.();
  }, [roomId, temps, onGameOver]);

  return { temps, setTemps };
}
