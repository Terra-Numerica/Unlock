import { useCallback } from "react";
import { malusPenalty } from "../game/cardsMeta";

// How long a penalty card stays on screen before the penalty is applied and the card disappears. The
// card carries its own message, so no other message is shown.
const MALUS_DISPLAY_MS = 4000;

// roomId: in a room, the penalty is taken off the time of the team by the server (sendPenalty), once per
// penalty card whoever clicked it; solo, it is taken off here. markVisited(key) records that a card was used.
export function usePenalty({
  roomId,
  currentLang,
  visitedCards,
  markVisited,
  setTemps,
  sendPenalty,
  triggerAlert,
}) {
  const handleMalus = useCallback(
    (cardId, minutes) => {
      sendPenalty(minutes * 60, `malus-${cardId}`);
    },
    [sendPenalty],
  );

  const handlePenaltySequence = useCallback(
    (setIsFlipped, setShowCard, minutes, cardId) => {
      setTimeout(() => {
        setIsFlipped(true);
      }, 150);

      setTimeout(() => {
        if (roomId) {
          handleMalus(cardId, minutes);
        } else {
          setTemps((prev) => Math.max(0, prev - minutes * 60));
        }

        setShowCard(false);
        setIsFlipped(false);
      }, MALUS_DISPLAY_MS);
    },
    [roomId, handleMalus, setTemps],
  );

  const triggerMalusCard = useCallback(
    (cardId, setShow, setIsFlipped) => {
      if (visitedCards.includes(cardId)) {
        triggerAlert(
          currentLang === "fr"
            ? "Vous avez déjà cliqué sur cette carte"
            : "You already clicked this card",
          "warning",
        );
        return;
      }
      markVisited(cardId);
      setShow(true);
      handlePenaltySequence(setIsFlipped, setShow, malusPenalty(Number(cardId)), cardId);
    },
    [
      visitedCards,
      markVisited,
      triggerAlert,
      currentLang,
      handlePenaltySequence,
    ],
  );

  const applyTimePenalty = useCallback(
    (seconds = 300) => {
      if (roomId) sendPenalty(seconds, null);
      else setTemps((prev) => Math.max(0, prev - seconds));
    },
    [roomId, sendPenalty, setTemps],
  );

  return { triggerMalusCard, handlePenaltySequence, applyTimePenalty };
}
