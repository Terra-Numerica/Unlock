import { describe, expect, it, vi } from "vitest";
import { applyTeamAction } from "./applyTeamAction";
import { fr } from "../i18n/fr";
import { getToolCard } from "../game/cardsMeta";

function effects(live) {
  return {
    live,
    board: { remoteSetVisible: vi.fn(), remoteSetFlipped: vi.fn(), remoteFlip: vi.fn() },
    addVisited: vi.fn(),
    closeTool: vi.fn(),
    complete: vi.fn(),
    triggerAlert: vi.fn(),
    t: fr,
  };
}

describe("applyTeamAction", () => {
  const unlocked = { type: "visible", id: getToolCard("phone").unlocks, value: true, from: 26, by: "Ana" };

  it("puts the card on the board and closes the keypad the teammate solved", () => {
    const e = effects(true);
    applyTeamAction(unlocked, e);
    expect(e.board.remoteSetVisible).toHaveBeenCalledWith(unlocked.id, true, { origin: 26, scroll: true });
    expect(e.closeTool).toHaveBeenCalledWith("phone");
    expect(e.triggerAlert.mock.calls[0][0]).toContain("Ana");
  });

  it("stays silent and does not scroll while replaying the log", () => {
    const e = effects(false);
    applyTeamAction(unlocked, e);
    applyTeamAction({ type: "flip", id: 11 }, e);
    expect(e.board.remoteSetVisible).toHaveBeenCalledWith(unlocked.id, true, { origin: 26, scroll: false });
    expect(e.board.remoteFlip).toHaveBeenCalledWith(11, { announce: false });
    expect(e.triggerAlert).not.toHaveBeenCalled();
  });

  it("tells why the time dropped when a teammate buys a password, not on replay", () => {
    const action = { type: "visited", key: "analysis-password", by: "Ana" };
    const live = effects(true);
    applyTeamAction(action, live);
    expect(live.triggerAlert.mock.calls[0][0]).toContain("Ana");
    const replayed = effects(false);
    applyTeamAction(action, replayed);
    expect(replayed.addVisited).toHaveBeenCalledWith("analysis-password");
    expect(replayed.triggerAlert).not.toHaveBeenCalled();
  });

  it("applies the other actions", () => {
    const e = effects(true);
    applyTeamAction({ type: "flipped", id: 6, value: true }, e);
    applyTeamAction({ type: "visited", key: "card6" }, e);
    applyTeamAction({ type: "complete" }, e);
    applyTeamAction({ type: "unknown" }, e);
    expect(e.board.remoteSetFlipped).toHaveBeenCalledWith(6, true);
    expect(e.addVisited).toHaveBeenCalledWith("card6");
    expect(e.complete).toHaveBeenCalledOnce();
  });
});
