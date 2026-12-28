import cardsYml from "../../assets-src/cards/cards.yml";

/**
 * Card metadata, from assets-src/cards/cards.yml (see assets-src/cards/CONVENTIONS.md).
 * Marker positions are written in pixels of the exported card image; the game uses fractions
 * of the image (pos / size), so they stay valid at any display size.
 */
export const DEFAULTS = cardsYml.defaults ?? {};

const byId = new Map((cardsYml.cards ?? []).map((card) => [card.id, card]));

/** The word that ends the game. */
export const FINAL_PASSWORD = cardsYml.final_password;

export function getCardMeta(id) {
  return byId.get(id) ?? null;
}

/** [width, height] in pixels of the exported image of a card. */
export function cardImageSize(card) {
  return card?.size ?? DEFAULTS.size ?? [800, 800];
}

/**
 * Markers of a card with their position as a fraction of the image (0..1), from its top-left
 * corner: [{ id, prop, type, hidden, free, x, y, w, h }] (`prop`: name of a zoomable image instead of a card `id`; `w`, `h`: only for a marker
 * with a `size`, a clickable rectangle around `x`, `y`). `free` markers ignore the card's needs.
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
    w: marker.size ? marker.size[0] / width : null,
    h: marker.size ? marker.size[1] / height : null,
  }));
}

/**
 * Where to draw the French flag which tells an English player that the puzzle of a card needs French
 * (`french_answer` in cards.yml, in pixels), as fractions of the image: { x, y }, or null.
 */
export function getFrenchFlag(id) {
  const card = getCardMeta(id);
  if (!card?.french_answer) return null;
  const [width, height] = cardImageSize(card);
  return { x: card.french_answer[0] / width, y: card.french_answer[1] / height };
}

/**
 * Captions written over the picture of a card (`legends` in cards.yml), in a language ("fr" | "en"):
 * [{ text, x, y, size, width, color, monospace, bold, align }]. `x`, `y`: centre of the text; `size`: height of the characters;
 * `width`: width before the text wraps. All as fractions of the image (of its width for `size`).
 */
export function getLegends(id, lang = "fr") {
  const card = getCardMeta(id);
  if (!card?.legends) return [];
  const [width, height] = cardImageSize(card);
  return card.legends.map((legend) => ({
    // a plain string is the same text in every language (a key, numbers)
    text: typeof legend.text === "string" ? legend.text : (legend.text[lang] ?? legend.text.fr),
    x: legend.pos[0] / width,
    y: legend.pos[1] / height,
    size: (legend.size ?? 28) / width,
    width: (legend.width ?? 0.9 * width) / width,
    color: legend.color ?? "#ffffff",
    monospace: Boolean(legend.monospace),
    bold: Boolean(legend.bold),
    align: legend.align ?? "center",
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

/** Ids of all the cards, in the order of cards.yml. */
export function cardIds() {
  return [...byId.keys()];
}

/** A card on the board when the game starts. */
export function startsVisible(id) {
  return Boolean(getCardMeta(id)?.start);
}

export function isScene(id) {
  return getCardMeta(id)?.type === "scene";
}

/** Cards taken off the board when this one is flipped. */
export function getRemoves(id) {
  return getCardMeta(id)?.removes ?? [];
}

/** Hints of the puzzle of a card in a language ("fr" | "en"): { title, steps, reveals }, or null. */
export function getHint(id, lang = "fr") {
  const hint = getCardMeta(id)?.hint;
  if (!hint) return null;
  const text = (value) => value[lang] ?? value.fr;
  return { title: text(hint.title), steps: hint.steps.map(text), reveals: hint.reveals };
}

/**
 * Messages which cards say once (`notice` in cards.yml), in a language ("fr" | "en"):
 * [{ id, cards, text }]. It is due when all the `cards` (its own and those of `with`) are flipped.
 */
export function getNotices(lang = "fr") {
  return [...byId.values()]
    .filter((card) => card.notice)
    .map(({ id, notice }) => ({
      id,
      cards: [id, ...(notice.with ?? [])],
      text: notice.text[lang] ?? notice.text.fr,
    }));
}

/**
 * The example animation of a card (`demo` in cards.yml), in a language: { type, shift, key, message }, or null.
 * The hint button of the card plays it.
 */
export function getDemo(id, lang = "fr") {
  const demo = byId.get(id)?.demo;
  if (!demo) return null;
  const { type, shift, key, message } = demo;
  return { type, shift, key: key?.[lang] ?? key?.fr, message: message?.[lang] ?? message?.fr }; // no message: "enigma"
}

/** Penalty, in minutes, to have the solution of a puzzle revealed. */
export function hintPenalty() {
  return DEFAULTS.hint_penalty ?? 5;
}

/** The card with a keypad ("phone" | "morse"): its `code` is the answer, `unlocks` the card it brings, if any. */
export function getToolCard(tool) {
  return [...byId.values()].find((card) => card.tool === tool) ?? null;
}

/** The card which opens something outside the board when flipped ("crypto": the professor's computer). */
export function cardOpening(what) {
  return [...byId.values()].find((card) => card.opens === what)?.id ?? null;
}
