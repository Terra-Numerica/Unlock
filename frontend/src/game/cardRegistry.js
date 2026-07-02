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

export function createCardFlipHandlers(actions) {
  const { setCardVisible, setCardFlipped, setMinimizedCards, setDeletedCards } =
    actions;

  const hideAndDelete = (ids) => {
    ids.forEach((id) => setCardVisible(id, false));
    setMinimizedCards((prev) => prev.filter((cardId) => !ids.includes(cardId)));
    setDeletedCards((prev) => [...prev, ...ids]);
  };

  return {
    handleFlip11: () => {
      setCardFlipped(11, true);
      hideAndDelete([13, 78]);
    },
    handleFlip62: () => {
      setCardFlipped(62, true);
      hideAndDelete([56, 71, 74]);
    },
    handleFlip50: () => {
      setCardFlipped(50, true);
      hideAndDelete([31, 62, 67]);
    },
    handleFlip88: () => {
      setCardFlipped(88, true);
      hideAndDelete([4, 50, 75]);
    },
    handleFlip55: () => {
      setCardFlipped(55, true);
      hideAndDelete([14, 16, 17, 18, 37, 59, 76, 97, 91]);
    },
    handleFlip96: () => {
      setCardFlipped(96, true);
      hideAndDelete([88]);
    },
    handleFlip37: () => {
      setCardFlipped(37, true);
      hideAndDelete([1, 23, 26]);
    },
    handleFlip97: () => {
      setCardFlipped(97, true);
      hideAndDelete([9, 96]);
    },
  };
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
