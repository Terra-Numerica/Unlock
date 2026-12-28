import { describe, expect, it } from "vitest";
import { readFileSync, existsSync } from "node:fs";
import { FINAL_PASSWORD, cardIds, startsVisible, getRemoves, getHint, getNeeds, getToolCard, cardOpening, isScene, cardImageSize, getCardMeta, getMarkers, isMalus, mergeRole, getTool, getToolArea, getFrenchFlag, getNotices, getLegends, DEFAULTS } from "./cardsMeta";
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

describe("clickable areas", () => {
  it("cover the post-it of each rotor, inside the image", () => {
    for (const card of [11, 21, 45]) {
      const area = getMarkers(card).find((m) => m.prop);
      expect(area.w * area.h, `card ${card}`).toBeGreaterThan(0.03);
      expect(area.x - area.w / 2).toBeGreaterThanOrEqual(0);
      expect(area.x + area.w / 2).toBeLessThanOrEqual(1);
    }
  });
});

describe("French flags", () => {
  it("stay inside their image", () => {
    const flagged = cardIds().filter((id) => getFrenchFlag(id));
    expect(flagged.length).toBeGreaterThan(0);
    for (const id of flagged) {
      const { x, y } = getFrenchFlag(id);
      for (const v of [x, y]) expect(v >= 0 && v <= 1, `card ${id}`).toBe(true);
    }
  });

  it("are optional", () => {
    expect(getFrenchFlag(1)).toBeNull();
  });
});

describe("legends", () => {
  it("are written in both languages, inside their image", () => {
    for (const card of cardsYml.cards.filter((c) => c.legends)) {
      const [w, h] = cardImageSize(card);
      for (const legend of card.legends) {
        const texts = typeof legend.text === "string" ? [legend.text] : [legend.text.fr, legend.text.en];
        for (const text of texts) expect(text, `card ${card.id}`).toBeTruthy();
        expect(legend.pos[0] >= 0 && legend.pos[0] <= w && legend.pos[1] >= 0 && legend.pos[1] <= h, `card ${card.id}`).toBe(true);
      }
    }
  });

  it("are given in the language of the player, with defaults", () => {
    const [legend] = getLegends(23, "en");
    expect(legend.text).toContain("moon");
    expect(legend).toMatchObject({ color: "#ffffff", bold: false, align: "center" });
    expect(getLegends(1)).toEqual([]);
    expect(getLegends(9, "en")[0]).toMatchObject({ text: "C H I F F  R E", monospace: true }); // same in both languages
  });
});

describe("notices", () => {
  it("are written in both languages and name cards that exist", () => {
    for (const lang of ["fr", "en"]) {
      for (const { id, cards, text } of getNotices(lang)) {
        expect(text, `card ${id}`).toBeTruthy();
        for (const card of cards) expect(getCardMeta(card), `card ${id} -> ${card}`).toBeTruthy();
      }
    }
  });

  it("waits for the Caesar table and the message", () => {
    expect(getNotices().find((n) => n.id === 71).cards).toEqual([71, 74]);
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
    expect(rotorPostIt(2)).toEqual({ heading: "Enigma", title: "Rotor 2 :", lines: ["AJDKSIRUXBL", "HWTMCQGZNP", "YFVOE"] });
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

describe("rules of the game", () => {
  const known = (id) => cardIds().includes(id);

  it("only names cards that exist", () => {
    for (const id of cardIds()) {
      for (const other of [...getNeeds(id), ...getRemoves(id)]) expect(known(other), `card ${id} -> ${other}`).toBe(true);
      const hint = getHint(id);
      if (!hint) continue;
      expect(known(hint.reveals), `hint of card ${id}`).toBe(true);
      expect(hint.title, `hint of card ${id}`).toBeTruthy();
      expect(hint.steps.length, `hint of card ${id}`).toBeGreaterThan(0);
    }
  });

  it("writes every hint in both languages", () => {
    for (const card of cardsYml.cards.filter((c) => c.hint)) {
      for (const text of [card.hint.title, ...card.hint.steps]) {
        expect(text.fr, `card ${card.id}`).toBeTruthy();
        expect(text.en, `card ${card.id}`).toBeTruthy();
      }
    }
  });

  it("has no card which needs itself, directly or not", () => {
    const loops = (id, seen = []) => seen.includes(id) || getNeeds(id).some((n) => loops(n, [...seen, id]));
    expect(cardIds().filter((id) => loops(id))).toEqual([]);
  });

  it("starts with a card, has a final word and a computer", () => {
    expect(cardIds().filter(startsVisible).length).toBeGreaterThan(0);
    expect(FINAL_PASSWORD).toMatch(/^[A-Z]+$/);
    expect(known(cardOpening("crypto"))).toBe(true);
  });

  it("gives each keypad an answer it can type and the card it brings", () => {
    for (const tool of ["phone", "morse"]) {
      const card = getToolCard(tool);
      expect(card.code, tool).toMatch(tool === "phone" ? /^[A-Z]+$/ : /^[A-Z0-9]{1,12}$/);
      // the phone opens a door; the Morse keypad only says what to do next
      if (tool === "phone") expect(known(card.unlocks), tool).toBe(true);
    }
  });

  it("types a marker as scene exactly when its target is a scene", () => {
    for (const card of cardsWithMarkers()) {
      for (const m of card.markers.filter((m) => !m.prop)) expect(m.type === "scene", `${card.id}->${m.id}`).toBe(isScene(m.id));
    }
  });
});
