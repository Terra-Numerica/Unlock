import { cardKind } from "./cardKinds";

/**
 * Where a card that has just been revealed goes in the sequence of the board (the grid shows the
 * cards in the order of this list, see `order` in Card.jsx).
 *
 * The sequence is the order of discovery, so that new cards add up to the ones the player already
 * has. Exception: a card found on a card the player went back to (`from`) takes its place at the end
 * of the section of that card, just before the next scene, instead of landing after everything else.
 * A scene starts a new section, so a scene is always added at the end.
 */
export function placeCard(sequence, id, from = null) {
  if (sequence.includes(id)) return sequence;
  const start = from === null ? -1 : sequence.indexOf(from);
  if (start < 0 || cardKind(id) === "scene") return [...sequence, id];

  let next = start + 1;
  while (next < sequence.length && cardKind(sequence[next]) !== "scene") next += 1;
  return [...sequence.slice(0, next), id, ...sequence.slice(next)];
}
