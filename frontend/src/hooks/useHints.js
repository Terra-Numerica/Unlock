import { useCallback, useState } from "react";

export function useHints({ hintsData, applyTimePenalty, triggerAlert }) {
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
      [activeHintCard]: Math.min(prev[activeHintCard] + 1, 3),
    }));
  }, [activeHintCard]);

  const skipWithPenalty = useCallback(() => {
    applyTimePenalty(300);
    hintsData[activeHintCard]?.solve();
    setActiveHintCard(null);
    triggerAlert("Pénalité de 5 minutes appliquée !", "warning");
  }, [activeHintCard, hintsData, applyTimePenalty, triggerAlert]);

  return {
    hintState,
    activeHintCard,
    setActiveHintCard,
    openHintModal,
    nextHint,
    skipWithPenalty,
  };
}
