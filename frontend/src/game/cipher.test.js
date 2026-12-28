import { describe, expect, it } from "vitest";
import { decipher, demoShifts, shiftBack } from "./cipher";
import { getDemo } from "./cardsMeta";

describe("shiftBack", () => {
  it("goes back in the alphabet, keeps the case and the other characters", () => {
    expect([..."Def abc, D!"].map((c) => shiftBack(c, 3)).join("")).toBe("Abc xyz, A!");
  });
});

describe("example animations (cards 71 and 9)", () => {
  it.each([71, 9])("card %i reads in both languages", (id) => {
    const read = (lang) => decipher(getDemo(id, lang).message, demoShifts(getDemo(id, lang)));
    expect(read("fr")).toBe("Bonne chance");
    expect(read("en")).toBe("Good luck");
  });
});
