import { malusCardIds, getCardLabel } from "./cardsMeta";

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

/**
 * Position of a card on the board (CSS `order` of its grid item): the number shown to the player,
 * so that a card already discovered is easy to find again. A merged card ("58-91") takes its first
 * number; ties keep the source order of GameBoard.jsx.
 */
export function cardOrder(id) {
  return parseInt(getCardLabel(id), 10) || id;
}
