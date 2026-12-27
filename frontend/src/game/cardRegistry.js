import { cardIds, getRemoves, startsVisible } from "./cardsMeta";

/** All the cards of the game. */
export const CARD_IDS = cardIds();

function createInitialCards() {
  const cards = {};
  for (const id of CARD_IDS) {
    cards[id] = { visible: startsVisible(id), flipped: false };
  }
  return cards;
}

/**
 * Returns flipCard(id): flip a card and apply the removals attached to it, if any.
 * It returns the cards which were on the board and have been removed (`isVisible`: what is on the board).
 */
export function createCardFlip(actions) {
  const { setCardVisible, setCardFlipped, setMinimizedCards, setDeletedCards, isVisible } =
    actions;

  return (id) => {
    setCardFlipped(id, true);
    // `removes` of cards.yml: those cards leave the board (they end up in the history)
    const removed = getRemoves(id);
    if (!removed.length) return [];
    const onBoard = removed.filter((removedId) => isVisible(removedId));
    removed.forEach((removedId) => setCardVisible(removedId, false));
    setMinimizedCards((prev) => prev.filter((cardId) => !removed.includes(cardId)));
    setDeletedCards((prev) => [...prev, ...removed]);
    return onBoard;
  };
}

export { createInitialCards };
