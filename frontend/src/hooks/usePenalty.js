import { useCallback } from "react";
import { malusPenalty } from "../game/cardsMeta";

// How long a penalty card stays on screen before the penalty is applied and the card disappears. The
// card carries its own message, so no other message is shown.
const MALUS_DISPLAY_MS = 4000;

// roomId: in a room, the penalty is taken off the time of the team by the server (sendPenalty), once per
// penalty card whoever clicked it; solo, it is taken off here. once(key, action): a penalty card strikes only once.
export function usePenalty({ roomId, once, setTemps, sendPenalty }) {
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
      once(cardId, () => {
        setShow(true);
        handlePenaltySequence(setIsFlipped, setShow, malusPenalty(Number(cardId)), cardId);
      });
    },
    [once, handlePenaltySequence],
  );

  // key: in a room, a penalty with a key strikes the team once, whoever asks for it
  const applyTimePenalty = useCallback(
    (seconds = 300, key = null) => {
      if (roomId) sendPenalty(seconds, key);
      else setTemps((prev) => Math.max(0, prev - seconds));
    },
    [roomId, sendPenalty, setTemps],
  );

  return { triggerMalusCard, applyTimePenalty };
}
