/** Tous les identifiants de cartes utilisés dans le jeu. */
export const CARD_IDS = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 13, 14, 16, 17, 18, 21, 22, 23, 26, 31, 37,
  38, 39, 40, 41, 42, 43, 44, 45, 49, 50, 55, 56, 58, 59, 61, 62, 63, 64, 67,
  71, 74, 75, 76, 77, 78, 84, 85, 87, 88, 90, 91, 93, 94, 95, 96, 97,
];

function createInitialCards() {
  const cards = {};
  for (const id of CARD_IDS) {
    cards[id] = { visible: id === 1, flipped: false };
  }
  return cards;
}

/**
 * Cards the game takes off the board when a card is flipped (they end up in the history):
 * flipping the key card removes the listed ones.
 */
export const FLIP_REMOVES = {
  11: [13, 78],
  37: [1, 23, 26],
  50: [31, 62, 67],
  55: [14, 16, 17, 18, 37, 59, 76, 97, 91],
  62: [56, 71, 74],
  88: [4, 50, 75],
  96: [88],
  97: [9, 96],
};

/** Returns flipCard(id): flip a card and apply the removals attached to it, if any. */
export function createCardFlip(actions) {
  const { setCardVisible, setCardFlipped, setMinimizedCards, setDeletedCards } =
    actions;

  return (id) => {
    setCardFlipped(id, true);
    const removed = FLIP_REMOVES[id];
    if (!removed) return;
    removed.forEach((removedId) => setCardVisible(removedId, false));
    setMinimizedCards((prev) => prev.filter((cardId) => !removed.includes(cardId)));
    setDeletedCards((prev) => [...prev, ...removed]);
  };
}

/** handleFlipN() for each card with removals (kept for the components not yet on the generic API). */
export function createCardFlipHandlers(actions) {
  const flipCard = createCardFlip(actions);
  return Object.fromEntries(
    Object.keys(FLIP_REMOVES).map((id) => [`handleFlip${id}`, () => flipCard(Number(id))]),
  );
}

export function buildCardCompat(cards, setCardVisible, setCardFlipped) {
  const compat = {};
  for (const id of CARD_IDS) {
    const state = cards[id] ?? { visible: false, flipped: false };
    compat[`showCard${id}`] = state.visible;
    compat[`isFlipped${id}`] = state.flipped;
    compat[`setShowCard${id}`] = (value) => {
      setCardVisible(
        id,
        typeof value === "function" ? value(state.visible) : value,
      );
    };
    compat[`setIsFlipped${id}`] = (value) => {
      setCardFlipped(
        id,
        typeof value === "function" ? value(state.flipped) : value,
      );
    };
  }
  return compat;
}

export { createInitialCards };
