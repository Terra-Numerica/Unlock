import { describe, it, expect } from "vitest";
import { richParts } from "./richText";
import { fr } from "../i18n/fr";
import { en } from "../i18n/en";

describe("richParts", () => {
  it("marks bold and italic parts", () => {
    expect(richParts("a **b** c //d//")).toEqual([
      { text: "a ", tag: null },
      { text: "b", tag: "strong" },
      { text: " c ", tag: null },
      { text: "d", tag: "em" },
    ]);
  });

  it("keeps a lone marker as text", () => {
    expect(richParts("a // b ** c")).toEqual([{ text: "a // b ** c", tag: null }]);
  });

  it("the rules of both languages place the disclaimer and leave no marker unpaired", () => {
    for (const texts of [fr, en]) {
      expect(texts.rulesContent.filter((rule) => rule.includes("{disclaimer}"))).toHaveLength(1);
      const shown = texts.rulesContent.flatMap((rule) => richParts(rule)).map((part) => part.text);
      expect(shown.join("")).not.toMatch(/\*\*|\/\//);
    }
  });
});
