import { useCallback } from "react";
import socket from "../socket";

export function usePenalty({
  roomId,
  currentLang,
  visitedCards,
  setVisitedCards,
  setTemps,
  triggerAlert,
}) {
  const handleMalus = useCallback(() => {
    socket.emit("trigger-malus", roomId);
  }, [roomId]);

  const handlePenaltySequence = useCallback(
    (setIsFlipped, setShowCard) => {
      setTimeout(() => {
        setIsFlipped(true);
      }, 150);

      setTimeout(() => {
        if (roomId) {
          handleMalus();
        } else {
          setTemps((prev) => Math.max(0, prev - 300));
        }

        setShowCard(false);
        setIsFlipped(false);
        triggerAlert(
          currentLang === "fr" ? "Erreur : -5 minutes !" : "Error: -5 minutes!",
        );
      }, 2500);
    },
    [roomId, handleMalus, setTemps, triggerAlert, currentLang],
  );

  const triggerMalusCard = useCallback(
    (cardId, setShow, setIsFlipped) => {
      if (visitedCards.includes(cardId)) {
        triggerAlert(
          currentLang === "fr"
            ? "Vous avez déjà cliqué sur cette carte"
            : "You already clicked this card",
        );
        return;
      }
      setVisitedCards((prev) => [...prev, cardId]);
      setShow(true);
      handlePenaltySequence(setIsFlipped, setShow);
    },
    [
      visitedCards,
      setVisitedCards,
      triggerAlert,
      currentLang,
      handlePenaltySequence,
    ],
  );

  const applyTimePenalty = useCallback(
    (seconds = 300) => {
      setTemps((prev) => Math.max(0, prev - seconds));
    },
    [setTemps],
  );

  return { triggerMalusCard, handlePenaltySequence, applyTimePenalty };
}
