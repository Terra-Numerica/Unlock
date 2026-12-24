import { useCallback } from "react";
import socket from "../socket";
import { malusPenalty } from "../game/cardsMeta";

export function usePenalty({
  roomId,
  currentLang,
  visitedCards,
  setVisitedCards,
  setTemps,
  triggerAlert,
}) {
  const handleMalus = useCallback(
    (minutes) => {
      socket.emit("trigger-malus", roomId, minutes);
    },
    [roomId],
  );

  const handlePenaltySequence = useCallback(
    (setIsFlipped, setShowCard, minutes) => {
      setTimeout(() => {
        setIsFlipped(true);
      }, 150);

      setTimeout(() => {
        if (roomId) {
          handleMalus(minutes);
        } else {
          setTemps((prev) => Math.max(0, prev - minutes * 60));
        }

        setShowCard(false);
        setIsFlipped(false);
        triggerAlert(
          currentLang === "fr"
            ? `Erreur : -${minutes} minutes !`
            : `Error: -${minutes} minutes!`,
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
      handlePenaltySequence(setIsFlipped, setShow, malusPenalty(Number(cardId)));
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
