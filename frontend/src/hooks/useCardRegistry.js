import { useCallback, useMemo, useReducer } from "react";
import {
  CARD_IDS,
  buildCardCompat,
  createInitialCards,
} from "../game/cardRegistry";

function cardsReducer(state, action) {
  switch (action.type) {
    case "SET_VISIBLE": {
      const current = state[action.id] ?? { visible: false, flipped: false };
      const visible =
        typeof action.value === "function"
          ? action.value(current.visible)
          : action.value;
      return { ...state, [action.id]: { ...current, visible } };
    }
    case "SET_FLIPPED": {
      const current = state[action.id] ?? { visible: false, flipped: false };
      const flipped =
        typeof action.value === "function"
          ? action.value(current.flipped)
          : action.value;
      return { ...state, [action.id]: { ...current, flipped } };
    }
    default:
      return state;
  }
}

export function useCardRegistry() {
  const [cards, dispatch] = useReducer(cardsReducer, undefined, createInitialCards);

  const setCardVisible = useCallback((id, value) => {
    dispatch({ type: "SET_VISIBLE", id, value });
  }, []);

  const setCardFlipped = useCallback((id, value) => {
    dispatch({ type: "SET_FLIPPED", id, value });
  }, []);

  const isCardVisible = useCallback((id) => cards[id]?.visible ?? false, [cards]);
  const isCardFlipped = useCallback((id) => cards[id]?.flipped ?? false, [cards]);

  const compat = useMemo(
    () => buildCardCompat(cards, setCardVisible, setCardFlipped),
    [cards, setCardVisible, setCardFlipped],
  );

  return {
    cards,
    setCardVisible,
    setCardFlipped,
    isCardVisible,
    isCardFlipped,
    ...compat,
  };
}

export { CARD_IDS };
