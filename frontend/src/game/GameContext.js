import { createContext, useContext } from "react";

/**
 * What cards need from the game, without threading it through every component:
 *  - lang: "fr" | "en";
 *  - openCard(id): put a card on the board (a penalty card triggers its penalty);
 *  - openProp(name): zoom on a prop image (not a card);
 *  - zoomCard(id): show the picture of a card full screen;
 *  - isSpent(id): a penalty card that already struck (its markers become inert);
 *  - focusCard(id): bring an owned card into view on the board (or show its picture if it left it);
 *  - hasCard(id): does the player have this card (flipped, or merged into another one);
 *  - lockFor(id): { locked, message } for the markers of card `id`.
 *
 * Board state and actions of a card, so that a card component only needs its id:
 *  - isVisible(id) / isFlipped(id) / isMinimized(id);
 *  - flip(id): the player flips the card (once per card), with the removals attached to it;
 *  - minimize(id): put the card in the reduced tray;
 *  - hasHint(id) / openHint(id): the hint modal of the puzzle of this card;
 *  - openTool(kind): the keypad of the card ("phone" | "morse");
 *  - merge(resultId): the player dropped one half of a merged card onto the other.
 */
export const GameContext = createContext({
  lang: "fr",
  openCard: () => {},
  openProp: () => {},
  zoomCard: () => {},
  focusCard: () => {},
  isSpent: () => false,
  hasCard: () => false,
  lockFor: () => ({ locked: false, message: null }),
  isVisible: () => false,
  isFlipped: () => false,
  isMinimized: () => false,
  flip: () => {},
  minimize: () => {},
  hasHint: () => false,
  openHint: () => {},
  openTool: () => {},
  merge: () => {},
});

export const useGame = () => useContext(GameContext);
