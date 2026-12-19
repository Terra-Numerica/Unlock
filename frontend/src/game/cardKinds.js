/** Location photos: the scenes the player explores by clicking numbered spots. */
export const SCENE_CARD_IDS = [1, 16, 37, 45, 76];

/** Penalty cards ("Erreur : vous perdez 5 min"). */
export const MALUS_CARD_IDS = [
  2, 3, 5, 6, 7, 8, 38, 39, 40, 41, 42, 43, 44, 49, 61, 63, 64, 77, 84, 85,
  87, 90, 93, 94, 95,
];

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
