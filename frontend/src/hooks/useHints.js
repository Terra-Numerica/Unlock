import { useCallback, useState } from "react";
import { getHint, hintPenalty } from "../game/cardsMeta";
import { texts } from "../i18n";

/** Hints of the puzzles (cards.yml). `reveal(id)`: bring the card the revealed solution leads to. */
export function useHints({ lang, reveal, applyTimePenalty, triggerAlert }) {
  const [hintState, setHintState] = useState({});
  const [activeHintCard, setActiveHintCard] = useState(null);

  const openHintModal = useCallback((cardId) => {
    setActiveHintCard(cardId);
    setHintState((prev) =>
      prev[cardId] ? prev : { ...prev, [cardId]: 1 },
    );
  }, []);

  const nextHint = useCallback(() => {
    setHintState((prev) => ({
      ...prev,
      [activeHintCard]: Math.min(prev[activeHintCard] + 1, getHint(activeHintCard).steps.length),
    }));
  }, [activeHintCard]);

  const skipWithPenalty = useCallback(() => {
    applyTimePenalty(hintPenalty() * 60);
    reveal(getHint(activeHintCard).reveals);
    setActiveHintCard(null);
    triggerAlert(texts(lang).game.penaltyApplied.replace("{minutes}", hintPenalty()), "warning");
  }, [activeHintCard, lang, reveal, applyTimePenalty, triggerAlert]);

  return {
    hintState,
    activeHintCard,
    setActiveHintCard,
    openHintModal,
    nextHint,
    skipWithPenalty,
  };
}
