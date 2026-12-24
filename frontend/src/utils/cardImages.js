import { getCardLabel } from "../game/cardsMeta";

const allCardImages = import.meta.glob("../assets/cards/*.png", {
  eager: true,
});

// Cards whose image comes from the layered sources (assets-src/cards/card-NNN.png)
const sourceCardImages = import.meta.glob("../../assets-src/cards/card-[0-9][0-9][0-9].png", {
  eager: true,
});

/** Image of the front of a card: the new card-NNN.png if it exists, else the legacy cardN-front.png. */
export function getCardFront(id) {
  const path = `../../assets-src/cards/card-${String(id).padStart(3, "0")}.png`;
  return sourceCardImages[path]?.default ?? getLegacyCardImage(`card${id}-front.png`);
}

export function getCardDisplayId(id) {
  return getCardLabel(id);
}

export function getCardImage(imageName) {
  const front = /^card(\d+)-front\.png$/.exec(imageName);
  if (front) return getCardFront(Number(front[1]));
  return getLegacyCardImage(imageName);
}

function getLegacyCardImage(imageName) {
  const path = `../assets/cards/${imageName}`;
  const imageModule = allCardImages[path];

  if (!imageModule) {
    console.error(`Image not found: ${path}`);
    return null;
  }
  return imageModule.default;
}
