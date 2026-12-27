import { useCallback, useState } from "react";

// What was already used: a card can only be used once, by anybody of the team.
// Keys: `card12` (flipped), `reveal-12` (brought on the board), `12` (penalty card that struck).
export function useVisitedCards({ send, lang, triggerAlert }) {
  const [visitedCards, setVisitedCards] = useState([]);

  // Used by a teammate (nothing to tell the team)
  const addVisited = useCallback((key) => {
    setVisitedCards((prev) => (prev.includes(key) ? prev : [...prev, key]));
  }, []);

  const markVisited = useCallback(
    (key) => {
      addVisited(key);
      send({ type: "visited", key });
    },
    [addVisited, send],
  );

  // Run `action` the first time only, else say so
  const once = useCallback(
    (key, action) => {
      if (visitedCards.includes(key)) {
        triggerAlert(
          lang === "fr" ? "Vous avez déjà cliqué sur cette carte" : "You already clicked this card",
          "warning",
        );
        return;
      }
      markVisited(key);
      action();
    },
    [visitedCards, lang, triggerAlert, markVisited],
  );

  return { visitedCards, addVisited, markVisited, once };
}
