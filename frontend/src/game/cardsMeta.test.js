import { describe, expect, it } from "vitest";
import { readFileSync, existsSync } from "node:fs";
import { cardImageSize, getCardMeta, getMarkers, isMalus, mergeRole, getTool, getToolArea, DEFAULTS } from "./cardsMeta";
import { getProp, rotorPostIt } from "./props";
import cardsYml from "../../assets-src/cards/cards.yml";

const cardsWithMarkers = () => cardsYml.cards.filter((c) => c.markers);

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
        if (m.prop) expect(typeof m.prop).toBe("string");
        else expect(typeof m.id, `card ${card.id}: a marker needs the id of its target`).toBe("number");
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

describe("markers vs target cards", () => {
  it("a marker is typed malus exactly when its target card is a malus card", () => {
    const wrong = [];
    for (const card of cardsWithMarkers()) {
      for (const marker of card.markers.filter((m) => !m.prop)) {
        if ((marker.type === "malus") !== isMalus(marker.id)) wrong.push(`${card.id}->${marker.id}`);
      }
    }
    expect(wrong).toEqual([]);
  });

  it("every marker targets a declared card", () => {
    for (const card of cardsWithMarkers()) {
      for (const marker of card.markers.filter((m) => !m.prop)) expect(getCardMeta(marker.id), `${card.id}->${marker.id}`).toBeTruthy();
    }
  });
});

describe("props", () => {
  it("every prop marker is a known prop", () => {
    for (const card of cardsWithMarkers()) {
      for (const marker of card.markers.filter((m) => m.prop)) {
        expect(getProp(marker.prop), `${card.id}: ${marker.prop}`).toBeTruthy();
      }
    }
  });

  it("builds the post-its from the real rotor wirings", () => {
    expect(rotorPostIt(2)).toEqual({ title: "Rotor 2 :", lines: ["AJDKSIRUXBL", "HWTMCQGZNP", "YFVOE"] });
    expect(rotorPostIt(1).lines.join("")).toBe("EKMFLGDQVZNTOWYHXUSPAIBRCJ");
    expect(rotorPostIt(3).lines.join("")).toBe("BDFHJLCPRTXVZNYEIWGAKMUSQO");
  });
});

describe("merged cards and tools", () => {
  it("tells the target from the dragged half of a merged card", () => {
    expect(mergeRole(58)).toEqual({ result: 59, role: "target", other: 91 });
    expect(mergeRole(91)).toEqual({ result: 59, role: "dragged", other: 58 });
    expect(mergeRole(13)).toBeNull();
  });

  it("knows the keypad of a card", () => {
    expect(getTool(26)).toBe("phone");
    expect(getTool(50)).toBe("morse");
    expect(getTool(13)).toBeNull();
  });

  it("gives the keypad zone as fractions of the image", () => {
    expect(getToolArea(1)).toBeNull(); // no keypad
    const area = getToolArea(26);
    if (area) {
      for (const v of Object.values(area)) expect(v).toBeGreaterThanOrEqual(0);
      expect(area.x + area.w).toBeLessThanOrEqual(1);
      expect(area.y + area.h).toBeLessThanOrEqual(1);
    }
  });
});
