import { describe, expect, it } from "vitest";
import { placeCard } from "./boardOrder";

// 1, 16, 37, 45, 76 are scenes (`type: scene` in cards.yml); the others are clues
describe("placeCard", () => {
  it("adds a new card at the end when it comes from the last section", () => {
    expect(placeCard([1, 26], 37, 26)).toEqual([1, 26, 37]);
    expect(placeCard([1, 23], 26, 1)).toEqual([1, 23, 26]);
  });

  it("adds a scene at the end, even when found from an earlier scene", () => {
    expect(placeCard([1, 23, 37, 74], 16, 1)).toEqual([1, 23, 37, 74, 16]);
  });

  it("puts a card found by going back just before the next scene", () => {
    // 5 comes from the scene 1, which is followed by the scene 37
    expect(placeCard([1, 23, 26, 37, 74], 5, 1)).toEqual([1, 23, 26, 5, 37, 74]);
    // 8 comes from 74, in the section of 37
    expect(placeCard([1, 23, 37, 74, 16], 8, 74)).toEqual([1, 23, 37, 74, 8, 16]);
  });

  it("keeps the numbers out of it: a lower number does not go first", () => {
    expect(placeCard([1, 26, 37], 4, 37)).toEqual([1, 26, 37, 4]);
  });

  it("adds at the end a card with no origin or an unknown origin", () => {
    expect(placeCard([1, 26], 55)).toEqual([1, 26, 55]);
    expect(placeCard([1, 26], 55, 99)).toEqual([1, 26, 55]);
  });

  it("ignores a card that is already in the sequence", () => {
    const sequence = [1, 26];
    expect(placeCard(sequence, 26, 1)).toBe(sequence);
  });
});
