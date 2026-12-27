import { describe, it, expect } from "vitest";
import { getCardLock, getLockInfo } from "./cardLocks";

const owning = (...ids) => (id) => ids.includes(id);

describe("cardLocks", () => {
  it("locks a card until all its needs are owned", () => {
    expect(getCardLock(97, owning()).message).toContain("17 et 18");
    expect(getCardLock(97, owning(17)).message).toContain("18");
    expect(getCardLock(97, owning(17, 18)).locked).toBe(false);
    expect(getCardLock(1, owning()).locked).toBe(false);
  });

  it("also asks for the needs of the needed cards", () => {
    expect(getCardLock(31, owning()).message).toContain("67");
    expect(getCardLock(31, owning(67)).message).toContain("résoudre l'énigme de la carte 67");
    expect(getCardLock(31, owning(67, 62)).locked).toBe(false);
    expect(getCardLock(56, owning(74)).message).toContain("74");
    expect(getCardLock(56, owning(74, 71)).locked).toBe(false);
  });

  it("formats single and multiple missing cards", () => {
    expect(getLockInfo([{ id: 4, has: false }]).message).toContain("4");
    expect(getLockInfo([{ id: 4, has: true }, { id: 75, has: false }]).locked).toBe(true);
  });
});
