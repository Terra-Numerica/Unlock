import { describe, expect, it } from "vitest";
import { cardSize, layoutLines, OVERLAP, PASTILLE } from "./boardLayout";

describe("cardSize", () => {
  it("follows the CSS: 4 columns and 3 gaps, between 120 and 350 px", () => {
    expect(cardSize(1628)).toBe(350);
    expect(cardSize(1000)).toBe(220);
    expect(cardSize(300)).toBe(120);
  });
});

describe("layoutLines", () => {
  it("keeps the preferred overlap when the row has room", () => {
    const [line] = layoutLines(2, 1628);
    expect(line.count).toBe(2);
    expect(line.step).toBeCloseTo(350 * (1 - OVERLAP));
  });

  it("squeezes the overlap before wrapping", () => {
    const lines = layoutLines(4, 1100); // size 245: the scene and 4 cards do not fit at the preferred step
    expect(lines).toHaveLength(1);
    expect(lines[0].step).toBeLessThan(245 * (1 - OVERLAP));
  });

  it("never overlaps so much that the number of a card gets hidden", () => {
    for (const width of [700, 1000, 1366, 1628, 2200]) {
      const size = cardSize(width);
      for (const { count, step } of layoutLines(9, width)) {
        if (count > 1) expect(step).toBeGreaterThanOrEqual(size * (0.5 + PASTILLE / 2) - 0.001);
      }
    }
  });

  it("goes on a new line when the cards do not fit, and counts every card once", () => {
    const lines = layoutLines(7, 1366);
    expect(lines.length).toBeGreaterThan(1);
    expect(lines.reduce((sum, l) => sum + l.count, 0)).toBe(7);
  });

  it("gives a line that continues a row the same room as the first one: it is indented like it", () => {
    const [first, second] = layoutLines(8, 1366);
    expect(second.count).toBeGreaterThan(0);
    expect(second.count).toBeLessThanOrEqual(first.count);
  });

  it("uses the whole width on a row that has no scene", () => {
    expect(layoutLines(3, 1366, false)[0].count).toBeGreaterThanOrEqual(layoutLines(3, 1366, true)[0].count);
  });
});
