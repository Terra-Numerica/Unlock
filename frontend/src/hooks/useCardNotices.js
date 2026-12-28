import { useEffect, useRef } from "react";
import { getNotices } from "../game/cardsMeta";

const DURATION_MS = 12000;

/** Say the `notice` of a card (cards.yml), once, as soon as all the cards it is about are flipped. */
export function useCardNotices({ isFlipped, lang, triggerAlert }) {
  const said = useRef(new Set());

  useEffect(() => {
    for (const { id, cards, text } of getNotices(lang)) {
      if (said.current.has(id) || !cards.every(isFlipped)) continue;
      said.current.add(id);
      triggerAlert(text, "info", DURATION_MS);
    }
  }, [isFlipped, lang, triggerAlert]);
}
