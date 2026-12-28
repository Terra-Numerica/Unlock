import { describe, expect, it } from "vitest";
import { MORSE_CODE, drawCode, morseTones } from "./morse";

describe("morse", () => {
  it("draws the code of a letter", () => {
    expect(drawCode(MORSE_CODE.V)).toBe("• • • –");
  });

  it("times dots, dashes and the silences", () => {
    expect(morseTones(MORSE_CODE.A)).toEqual({
      tones: [{ start: 0, length: 1 }, { start: 2, length: 3 }],
      duration: 8,
    });
  });
});
