import { describe, it, expect } from "vitest";
import {
  applySwap,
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

  it("sortedRefFrequencies returns descending order", () => {
    const ref = sortedRefFrequencies();
    const values = Object.values(ref);
    expect(values[0]).toBeGreaterThanOrEqual(values[1]);
  });
});
