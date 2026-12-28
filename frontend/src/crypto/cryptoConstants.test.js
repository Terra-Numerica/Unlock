import { isAnalysisPassword } from "./cryptoConstants";
import { describe, it, expect } from "vitest";
import {
  applySwap,
  changeLettre,
  isComputerPassword,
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

  it("calculerFrequences ignores spaces and punctuation in the total", () => {
    expect(calculerFrequences("a, a b !")).toEqual({ a: 66.67, b: 33.33 });
  });

  it("applySwap places the target letter and tells when a placed one is undone", () => {
    const first = applySwap({ text: "xyz", placed: [] }, "x", "e");
    expect(first).toEqual({ text: "eyz", placed: ["e"], moved: null });
    const second = applySwap(first, "Y", "E");
    expect(second).toEqual({ text: "yez", placed: ["e"], moved: { letter: "e", to: "y" } });
    expect(applySwap(first, "y", "y").placed).toEqual(["e", "y"]);
    expect(applySwap(first, "y", "1")).toEqual({ ...first, moved: null });
  });

  it("isComputerPassword forgives capitals, spaces and hyphens", () => {
    for (const typed of ["lune1969", " Lune 1969 ", "LUNE-1969", "moon1969"]) expect(isComputerPassword(typed)).toBe(true);
    for (const typed of ["lune", "1969", "lune1968", ""]) expect(isComputerPassword(typed)).toBe(false);
  });

  it("sortedRefFrequencies returns descending order", () => {
    const ref = sortedRefFrequencies();
    const values = Object.values(ref);
    expect(values[0]).toBeGreaterThanOrEqual(values[1]);
  });
});

describe("isAnalysisPassword", () => {
  it("ignores capitals, spaces and accents, and accepts the English word", () => {
    for (const typed of ["frequence", " Fréquence ", "FREQUENCY"]) expect(isAnalysisPassword(typed), typed).toBe(true);
    expect(isAnalysisPassword("frequences")).toBe(false);
  });
});
