export const CARD_DISPLAY_ID = {
  59: "58-91",
};

const allCardImages = import.meta.glob("../assets/cards/*.png", {
  eager: true,
});

export function getCardDisplayId(id) {
  return CARD_DISPLAY_ID[id] ?? String(id);
}

export function getCardImage(imageName) {
  const path = `../assets/cards/${imageName}`;
  const imageModule = allCardImages[path];

  if (!imageModule) {
    console.error(`Image introuvable : ${path}`);
    return null;
  }
  return imageModule.default;
}
