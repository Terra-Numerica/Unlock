import cardsYml from "../../assets-src/cards/cards.yml";

/**
 * Card metadata, from assets-src/cards/cards.yml (see assets-src/cards/CONVENTIONS.md).
 * Marker positions are written in pixels of the exported card image; the game uses fractions
 * of the image (pos / size), so they stay valid at any display size.
 */
export const DEFAULTS = cardsYml.defaults ?? {};

const byId = new Map((cardsYml.cards ?? []).map((card) => [card.id, card]));

export function getCardMeta(id) {
  return byId.get(id) ?? null;
}

/** [width, height] in pixels of the exported image of a card. */
export function cardImageSize(card) {
  return card?.size ?? DEFAULTS.size ?? [800, 800];
}

/**
 * Markers of a card with their position as a fraction of the image (0..1), from its top-left
 * corner: [{ id, type, hidden, x, y }].
 */
export function getMarkers(id) {
  const card = getCardMeta(id);
  if (!card?.markers) return [];
  const [width, height] = cardImageSize(card);
  return card.markers.map((marker) => ({
    id: marker.id,
    type: marker.type,
    hidden: Boolean(marker.hidden),
    x: marker.pos[0] / width,
    y: marker.pos[1] / height,
  }));
}
