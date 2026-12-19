import { describe, expect, it } from "vitest";
import { readFileSync, existsSync } from "node:fs";
import { cardImageSize, getCardMeta, getMarkers, DEFAULTS } from "./cardsMeta";
import cardsYml from "../../assets-src/cards/cards.yml";

const SOURCES = new URL("../../assets-src/cards/", import.meta.url);

function pngSize(file) {
  const buf = readFileSync(file);
  return [buf.readUInt32BE(16), buf.readUInt32BE(20)]; // IHDR width, height
}

describe("cards.yml", () => {
  it("has no duplicate card id", () => {
    const ids = cardsYml.cards.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("has an image of the declared size for every card that is not a malus", () => {
    for (const card of cardsYml.cards) {
      if (card.type === "malus") continue;
      const file = new URL(`card-${String(card.id).padStart(3, "0")}.png`, SOURCES);
      expect(existsSync(file), `missing image for card ${card.id}`).toBe(true);
      expect(pngSize(file), `size of card ${card.id}`).toEqual(cardImageSize(card));
    }
  });

  it("keeps every marker inside its image", () => {
    for (const card of cardsYml.cards) {
      const [w, h] = cardImageSize(card);
      for (const m of card.markers ?? []) {
        expect(m.pos[0], `card ${card.id} marker ${m.id} x`).toBeGreaterThanOrEqual(0);
        expect(m.pos[0], `card ${card.id} marker ${m.id} x`).toBeLessThanOrEqual(w);
        expect(m.pos[1], `card ${card.id} marker ${m.id} y`).toBeGreaterThanOrEqual(0);
        expect(m.pos[1], `card ${card.id} marker ${m.id} y`).toBeLessThanOrEqual(h);
        expect(typeof m.id, `card ${card.id}: a marker needs the id of its target`).toBe("number");
      }
    }
  });

  it("gives the standard size by default", () => {
    expect(DEFAULTS.size).toEqual([800, 800]);
  });
});

describe("getMarkers", () => {
  it("converts pixels to fractions of the image", () => {
    const [m] = getMarkers(1);
    expect(m.id).toBe(23);
    expect(m.x).toBeCloseTo(490 / 800);
    expect(m.y).toBeCloseTo(220 / 800);
  });

  it("flags hidden markers and returns nothing for a card without markers", () => {
    expect(getMarkers(4)[0]).toMatchObject({ id: 50, hidden: true });
    expect(getMarkers(2)).toEqual([]);
    expect(getCardMeta(999)).toBeNull();
  });
});
