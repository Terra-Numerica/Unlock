import { describe, it, expect } from "vitest";
import {
  changeLettre,
  calculerFrequences,
  sortedRefFrequencies,
} from "./cryptoConstants";

describe("cryptoConstants", () => {
  it("changeLettre swaps letters preserving case", () => {
    expect(changeLettre("AbC", "a", "z")).toBe("ZbC");
  });

  it("calculerFrequences counts letters only", () => {
    const freq = calculerFrequences("aaB");
    expect(freq.a).toBeGreaterThan(0);
    expect(freq.b).toBeGreaterThan(0);
    expect(freq.c).toBeUndefined();
  });

  it("sortedRefFrequencies returns descending order", () => {
    const ref = sortedRefFrequencies();
    const values = Object.values(ref);
    expect(values[0]).toBeGreaterThanOrEqual(values[1]);
  });
});
