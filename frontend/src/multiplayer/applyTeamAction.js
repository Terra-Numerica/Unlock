import { getToolCard, hintPenalty } from "../game/cardsMeta";

// The message telling that a teammate solved the puzzle of a keypad
const SOLVED_MESSAGES = { phone: "unlockedOffice", morse: "solvedMorse" };

/**
 * An action of a teammate, or of the log replayed after a reload: same effect as on the screen of the player
 * who did it (the card the new one was found on is kept, so that the boards are laid out the same way).
 * `live`: a teammate does it now (not the log replayed), so that the messages of the game are shown too and the
 * board scrolls to a new scene as it does for the player who made it appear.
 */
export function applyTeamAction(action, { live = false, board, addVisited, closeTool, complete, triggerAlert, t }) {
  switch (action.type) {
    case "visible":
      board.remoteSetVisible(action.id, action.value, { origin: action.from, scroll: live });
      // The puzzle was solved by a teammate: its window closes here too
      for (const [tool, message] of Object.entries(SOLVED_MESSAGES)) {
        if (!action.value || action.id !== getToolCard(tool).unlocks) continue;
        closeTool(tool);
        if (live) triggerAlert(t.team[message].replace("{name}", action.by ?? "?"), "success");
      }
      break;
    case "flipped":
      board.remoteSetFlipped(action.id, action.value);
      break;
    case "flip":
      board.remoteFlip(action.id, { announce: live });
      break;
    case "visited":
      addVisited(action.key);
      // a password paid with the time of the team: the others are told why it dropped
      if (live && t.team.bought[action.key]) {
        const message = t.team.bought[action.key].replace("{name}", action.by ?? "?");
        triggerAlert(message.replace("{minutes}", hintPenalty()), "warning");
      }
      break;
    case "complete":
      complete();
      break;
    default:
  }
}
