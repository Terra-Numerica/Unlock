import { getCardLabel } from "../game/cardsMeta";

// Images of the cards come from the layered sources (assets-src/cards/card-NNN.png)
const cardImages = import.meta.glob("../../assets-src/cards/card-[0-9][0-9][0-9].png", {
  eager: true,
});

/** Image of the front of a card (not for penalty cards, which have none). */
export function getCardFront(id) {
  const path = `../../assets-src/cards/card-${String(id).padStart(3, "0")}.png`;
  const image = cardImages[path];
  if (!image) console.error(`No image for card ${id}: ${path}`);
  return image?.default ?? null;
}

/** Number shown to the player for a card. */
export function getCardDisplayId(id) {
  return getCardLabel(id);
}
