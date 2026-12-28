import { describe, expect, it } from "vitest";
import { demoShifts, encipher, shiftLetter } from "./cipher";
import { getDemo } from "./cardsMeta";

describe("shiftLetter", () => {
  it("goes further in the alphabet, keeps the case and the other characters", () => {
    expect([..."Abc xyz, A!"].map((c) => shiftLetter(c, 3)).join("")).toBe("Def abc, D!");
  });
});

describe("example animations (cards 71 and 9)", () => {
  it.each([
    [71, "fr", "Erqqh fkdqfh"],
    [71, "en", "Jrrg oxfn"],
    [9, "fr", "Lwjvo kdixka"],
    [9, "en", "Qwkl vcys"],
  ])("card %i (%s) encodes its message", (id, lang, coded) => {
    const demo = getDemo(id, lang);
    expect(encipher(demo.message, demoShifts(demo))).toBe(coded);
  });
});
