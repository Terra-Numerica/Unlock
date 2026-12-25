import { malusCardIds } from "./cardsMeta";

/** Location photos: the scenes the player explores by clicking numbered spots. */
export const SCENE_CARD_IDS = [1, 16, 37, 45, 76];

/** Penalty cards ("Erreur : vous perdez 5 min"): the cards of type malus in cards.yml. */
export const MALUS_CARD_IDS = malusCardIds();

/** "scene" | "malus" | "clue" (documents, objects, puzzles: everything else). */
export function cardKind(id) {
  if (SCENE_CARD_IDS.includes(id)) return "scene";
  if (MALUS_CARD_IDS.includes(id)) return "malus";
  return "clue";
}

/** className of a card root: base class, reveal state and kind (drives the look in CSS). */
export function cardClassName(id, flipped, extra = "") {
  return `card card--${cardKind(id)} ${flipped ? "revealed" : ""} ${extra}`
    .replace(/\s+/g, " ")
    .trim();
}
