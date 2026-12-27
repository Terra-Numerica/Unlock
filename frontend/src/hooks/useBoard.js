import { useCallback, useEffect, useRef, useState } from "react";
import { useCardRegistry } from "./useCardRegistry";
import { CARD_IDS, createCardFlip } from "../game/cardRegistry";
import { placeCard } from "../game/boardOrder";
import { cardKind } from "../game/cardKinds";
import { cardOpening, getCardLabel, mergedInto, mergeParts } from "../game/cardsMeta";
import { publicUrl } from "../utils/paths";

const computerCard = cardOpening("crypto"); // the professor's computer

// The cards of the game: which are on the board, flipped, reduced or removed, and in which order.
// What the player does here is told to the team (`send`, a no-op solo); the `remote…` functions apply what a
// teammate did, without telling it again.
export function useBoard({ send, lang, t, triggerAlert }) {
  const registry = useCardRegistry();
  const { isCardVisible, isCardFlipped } = registry;
  const registrySetVisible = registry.setCardVisible;
  const registrySetFlipped = registry.setCardFlipped;

  const [minimizedCards, setMinimizedCards] = useState([]);
  const [deletedCards, setDeletedCards] = useState([]);

  // Order of the cards on the board (see game/boardOrder.js). Every card that appears goes through
  // `place`; the card whose marker it was found on, if any, is held in originRef meanwhile (see `from`).
  const originRef = useRef(null);
  const [sequence, setSequence] = useState(() => CARD_IDS.filter((id) => isCardVisible(id)));

  // Run `action`, during which the cards that appear are found on card `origin`
  const from = useCallback((origin, action) => {
    originRef.current = origin;
    try {
      action();
    } finally {
      originRef.current = null;
    }
  }, []);

  // Put a card on the board or take it off. `scroll`: go to a new scene; `tell`: tell the team
  const place = useCallback(
    (id, value, { scroll, tell }) => {
      let origin = null;
      if (value === true) {
        origin = originRef.current;
        setSequence((prev) => placeCard(prev, id, origin));
        // A new scene opens a new row, possibly below the visible part of the board: scroll to it
        if (scroll && cardKind(id) === "scene") {
          setTimeout(() => {
            document
              .querySelector(`.card[data-card="${getCardLabel(id)}"]`)
              ?.scrollIntoView({ behavior: "smooth", block: "center" });
          }, 100);
        }
      }
      registrySetVisible(id, value);
      if (tell) send({ type: "visible", id, value, from: origin });
    },
    [registrySetVisible, send],
  );
  const setCardVisible = useCallback((id, value) => place(id, value, { scroll: true, tell: true }), [place]);
  const remoteSetVisible = useCallback(
    (id, value, { origin, scroll }) => from(origin, () => place(id, value, { scroll, tell: false })),
    [from, place],
  );

  // The computer of the professor is opened in a new tab by the player who flips its card only
  const ownComputerFlip = useRef(false);
  const isComputerFlipped = isCardFlipped(computerCard);
  useEffect(() => {
    if (!isComputerFlipped || !ownComputerFlip.current) return undefined;
    const timer = setTimeout(() => {
      window.open(`${window.location.origin}${publicUrl("/crypto")}?lang=${lang}`, "_blank");
    }, 1000);
    return () => clearTimeout(timer);
  }, [isComputerFlipped, lang]);

  // Turn a card over, without the removals attached to a flip (penalty cards)
  const setCardFlipped = useCallback(
    (id, value) => {
      registrySetFlipped(id, value);
      if (id === computerCard && value) ownComputerFlip.current = true;
      send({ type: "flipped", id, value });
    },
    [registrySetFlipped, send],
  );

  // What is on the board is read when a card is flipped, not when the callback is built
  const isVisibleRef = useRef(isCardVisible);
  useEffect(() => {
    isVisibleRef.current = isCardVisible;
  }, [isCardVisible]);

  const announceRemoved = (ids) => {
    if (!ids.length) return;
    const cards = ids.map(getCardLabel).join(", ");
    const message = ids.length > 1 ? t.board.cardsRemoved : t.board.cardRemoved;
    triggerAlert(message.replace("{cards}", cards), "info", 5000);
  };

  // Flip a card with the removals attached to it, on this screen: returns the cards taken off the board
  const applyFlip = useCallback(
    (id) =>
      createCardFlip({
        setCardVisible: (cardId, value) => place(cardId, value, { scroll: true, tell: false }),
        setCardFlipped: registrySetFlipped,
        setMinimizedCards,
        setDeletedCards,
        isVisible: (cardId) => isVisibleRef.current(cardId),
      })(id),
    [place, registrySetFlipped],
  );
  const flipCard = (id) => {
    const removed = applyFlip(id);
    if (id === computerCard) ownComputerFlip.current = true;
    send({ type: "flip", id });
    announceRemoved(removed);
  };
  // `announce`: a teammate flips it now, say what left the board
  const remoteFlip = (id, { announce }) => {
    const removed = applyFlip(id);
    if (announce) announceRemoved(removed);
  };

  // Cards the player owns: flipped ones, plus the two halves of a merged card (58 and 91 give 59)
  const hasCard = (id) => {
    if (isCardFlipped(id)) return true;
    const merged = mergedInto(id);
    return merged !== null && isCardVisible(merged);
  };

  const minimize = (id) => setMinimizedCards((prev) => [...prev, id]);
  const restore = useCallback((id) => setMinimizedCards((prev) => prev.filter((other) => other !== id)), []);

  // The player dropped one half of a merged card onto the other
  const merge = (resultId) => {
    const parts = mergeParts(resultId);
    if (!parts.every((id) => isCardFlipped(id))) return;
    parts.forEach((id) => setCardVisible(id, false));
    setMinimizedCards((prev) => prev.filter((id) => !parts.includes(id)));
    setCardVisible(resultId, true);
  };

  return {
    isVisible: isCardVisible,
    isFlipped: isCardFlipped,
    sequence,
    minimizedCards,
    setMinimizedCards,
    deletedCards,
    from,
    setCardVisible,
    setCardFlipped,
    flipCard,
    remoteSetVisible,
    remoteSetFlipped: registrySetFlipped,
    remoteFlip,
    hasCard,
    minimize,
    restore,
    merge,
  };
}
