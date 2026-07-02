import { describe, it, expect } from "vitest";
import {
  getLockInfo,
  getLockInfoForCard31,
  getLockInfoForCard56,
  getLockInfoForCard97,
} from "./cardLocks";

describe("cardLocks", () => {
  it("getLockInfoForCard97 locks when prerequisites missing", () => {
    expect(getLockInfoForCard97(false, false, false, false).locked).toBe(true);
    expect(getLockInfoForCard97(true, true, true, true).locked).toBe(false);
  });

  it("getLockInfoForCard56 requires card 74 then 71", () => {
    expect(getLockInfoForCard56(false, false).message).toContain("74");
    expect(getLockInfoForCard56(true, false).message).toContain("74");
    expect(getLockInfoForCard56(true, true).locked).toBe(false);
  });

  it("getLockInfoForCard31 requires card 67 then 62", () => {
    expect(getLockInfoForCard31(false, false).locked).toBe(true);
    expect(getLockInfoForCard31(true, true).locked).toBe(false);
  });

  it("getLockInfo formats single and multiple missing cards", () => {
    expect(getLockInfo([{ id: 4, has: false }]).message).toContain("4");
    expect(
      getLockInfo([
        { id: 4, has: true },
        { id: 75, has: false },
      ]).locked,
    ).toBe(true);
  });
});
