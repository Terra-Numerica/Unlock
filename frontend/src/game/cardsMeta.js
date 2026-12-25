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
 * corner: [{ id, prop, type, hidden, free, x, y }] (`prop`: name of a zoomable image instead of a card `id`). `free` markers ignore the card's needs.
 */
export function getMarkers(id) {
  const card = getCardMeta(id);
  if (!card?.markers) return [];
  const [width, height] = cardImageSize(card);
  return card.markers.map((marker) => ({
    id: marker.id,
    prop: marker.prop ?? null,
    type: marker.type,
    hidden: Boolean(marker.hidden),
    free: Boolean(marker.free),
    x: marker.pos[0] / width,
    y: marker.pos[1] / height,
  }));
}

/** Number shown to the player for a card (a merged card, like 59, has its own label: "58-91"). */
export function getCardLabel(id) {
  return getCardMeta(id)?.label ?? String(id);
}

/** Keypad the card opens, if any: "phone" | "morse". */
export function getTool(id) {
  return getCardMeta(id)?.tool ?? null;
}

/**
 * Zone of the artwork that opens the keypad, as fractions of the image: { x, y, w, h } (top-left
 * corner and size), or null when the card does not declare one (`tool_area` in cards.yml, in pixels).
 */
export function getToolArea(id) {
  const card = getCardMeta(id);
  if (!card?.tool || !card.tool_area) return null;
  const [width, height] = cardImageSize(card);
  const [x, y, w, h] = card.tool_area;
  return { x: x / width, y: y / height, w: w / width, h: h / height };
}

/** A card that comes face up (a card obtained by merging, like 59). */
export function startsFaceUp(id) {
  return Boolean(getCardMeta(id)?.face_up);
}

/** Cards the player must have to solve this one: [ids], possibly empty. */
export function getNeeds(id) {
  return getCardMeta(id)?.needs ?? [];
}

export function isMalus(id) {
  return getCardMeta(id)?.type === "malus";
}

/** Ids of all the penalty cards. */
export function malusCardIds() {
  return [...byId.values()].filter((card) => card.type === "malus").map((card) => card.id);
}

/** The card made by merging this one with another (58 and 91 give 59), if any. */
export function mergedInto(id) {
  return [...byId.values()].find((card) => card.merge?.includes(id))?.id ?? null;
}

/**
 * Merge a card takes part in: { result, role: "target" | "dragged", other }, or null. In `merge: [58, 91]`
 * of card 59 the first card is the one the second is dragged onto.
 */
export function mergeRole(id) {
  const result = mergedInto(id);
  if (result === null) return null;
  const [target, dragged] = getCardMeta(result).merge;
  return id === target
    ? { result, role: "target", other: dragged }
    : { result, role: "dragged", other: target };
}

/** Both halves of a merged card, [target, dragged]. */
export function mergeParts(resultId) {
  return getCardMeta(resultId)?.merge ?? [];
}

/** Penalty, in minutes, of a malus card: its own, else the default. */
export function malusPenalty(id) {
  return getCardMeta(id)?.penalty ?? DEFAULTS.malus?.penalty ?? 5;
}

/** Message of a penalty card in a language ("fr" | "en"): its own, else the default, {penalty} replaced. */
export function malusMessage(id, lang = "fr") {
  const messages = getCardMeta(id)?.message ?? DEFAULTS.malus?.message ?? {};
  const template = messages[lang] ?? messages.fr ?? "";
  return template.replaceAll("{penalty}", String(malusPenalty(id)));
}
