import { describe, expect, it } from "vitest";
import { shiftBack } from "./caesar";
import { getDemo } from "./cardsMeta";

describe("shiftBack", () => {
  it("goes back in the alphabet, keeps the case and the other characters", () => {
    expect([..."Def abc, D!"].map((c) => shiftBack(c, 3)).join("")).toBe("Abc xyz, A!");
  });
});

describe("example animation of card 71", () => {
  it("has an example which reads in both languages", () => {
    const read = (lang) => [...getDemo(71, lang).message].map((c) => shiftBack(c, getDemo(71).shift)).join("");
    expect(read("fr")).toBe("Bonne chance");
    expect(read("en")).toBe("Good luck");
  });
});
