/**
 * Layout of a row of the board (see GameBoard.jsx): the scene on the left, the first card next to it,
 * and the following cards overlapping their predecessor like a hand of cards. This mirrors the CSS
 * (`--card-size` in `.cards-row`): sizes are in pixels, `width` is the width of the board.
 *
 * The overlap shrinks when the row would not fit, but never below MIN_STEP: the number of a card sits
 * in the middle of its footer, so the visible part of an overlapped card must hold half of the card
 * and half of the number's pastille. Cards that do not fit even so go on a following line, which
 * starts under the first card of the line above (in the second slot, below the scene).
 */
export const GAP = 40; // between the scene and its first card (also the horizontal gap of the grid)
export const OVERLAP = 0.15; // preferred share of a card hidden by the next one
export const PASTILLE = 0.3; // widest number pastille ("58-91") as a share of the card width
const MIN_STEP = 0.5 + PASTILLE / 2; // share of the card width that must stay visible

/** Width of a card for a board `width` pixels wide (4 columns and 3 gaps, capped at 350px). */
export function cardSize(width) {
  return Math.min(350, Math.max(120, (width - 3 * GAP) / 4));
}

/**
 * Lines of a row of `count` cards that come after the scene (`withScene`: the first line starts with
 * it, and the following lines leave its place empty). Returns [{ count, step }]: how many cards go on each line and the visible width of each card
 * but the last (distance between the left edges of two neighbours).
 */
export function layoutLines(count, width, withScene = true) {
  const size = cardSize(width);
  const preferred = size * (1 - OVERLAP);
  const minimum = size * MIN_STEP;
  const lines = [];
  let remaining = count;
  while (remaining > 0) {
    const available = width - (withScene ? size + GAP : 0); // later lines are indented like the first one
    const room = Math.max(1, 1 + Math.floor((available - size) / minimum));
    const n = Math.min(remaining, room);
    const step = n > 1 ? Math.min(preferred, (available - size) / (n - 1)) : preferred;
    lines.push({ count: n, step });
    remaining -= n;
  }
  return lines;
}
