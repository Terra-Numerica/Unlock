// The professor's computer keeps its state in the session storage of the tab: the player goes back and forth
// between the game and the computer (and may reload the page) without losing what was done there.
import { useEffect, useState } from "react";
import { CRYPTO_UNLOCK_KEY } from "./cryptoConstants";

const PREFIX = "crypto-work:";

/** useState kept under `name` for as long as the tab is open. */
export function useComputerState(name, initial) {
  const [value, setValue] = useState(() => {
    const saved = sessionStorage.getItem(PREFIX + name);
    return saved === null ? initial : JSON.parse(saved);
  });
  useEffect(() => {
    sessionStorage.setItem(PREFIX + name, JSON.stringify(value));
  }, [name, value]);
  return [value, setValue];
}

/** A new game: the computer is locked again and nothing is left of the previous one. */
export function clearComputerSession() {
  Object.keys(sessionStorage)
    .filter((key) => key.startsWith(PREFIX) || key === CRYPTO_UNLOCK_KEY)
    .forEach((key) => sessionStorage.removeItem(key));
}
