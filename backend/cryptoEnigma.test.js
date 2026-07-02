import { describe, it, expect } from "vitest";
import { enigma, verifAlphabet } from "./cryptoEnigma";

describe("cryptoEnigma", () => {
  it("verifAlphabet accepts a permutation of 26 letters", () => {
    expect(verifAlphabet("abcdefghijklmnopqrstuvwxyz")).toBe(true);
    expect(verifAlphabet("abc")).toBe(false);
    expect(verifAlphabet("")).toBe(false);
  });

  it("enigma encodes a simple message", () => {
    const r1 = "ekmflgdqvzntowyhxuspaibrcj";
    const r2 = "ajdksiruxblhwtmcqgznpyfvoe";
    const r3 = "bdfhjlcprtxvznyeiwgakmusqo";
    const ref = "yruhjkgdxqonpslmebtficvawz";
    const result = enigma("a", r1, r2, r3, ref, [0, 0, 0]);
    expect(typeof result).toBe("string");
    expect(result.length).toBe(1);
  });
});
