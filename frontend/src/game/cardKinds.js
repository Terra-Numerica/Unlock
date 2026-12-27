import { isMalus, isScene } from "./cardsMeta";

/**
 * "scene" (location photos, explored by clicking numbered spots) | "malus" (penalty cards) |
 * "clue" (documents, objects, puzzles: everything else). From the `type` of cards.yml.
 */
export function cardKind(id) {
  if (isScene(id)) return "scene";
  if (isMalus(id)) return "malus";
  return "clue";
}

/** className of a card root: base class, reveal state and kind (drives the look in CSS). */
export function cardClassName(id, flipped, extra = "") {
  return `card card--${cardKind(id)} ${flipped ? "revealed" : ""} ${extra}`
    .replace(/\s+/g, " ")
    .trim();
}
