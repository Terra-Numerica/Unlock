import { createContext, useContext } from "react";

/**
 * What cards need from the game, without threading it through every component:
 *  - lang: "fr" | "en";
 *  - openCard(id, from): put a card on the board (`from`: the card whose marker was clicked) (a penalty card triggers its penalty);
 *  - openProp(name): zoom on a prop image (not a card);
 *  - zoomCard(id): show the picture of a card full screen;
 *  - sequence: the cards in the order of discovery (game/boardOrder.js), which is the order of the board;
 *  - isFront(id) / bringToFront(id): the card the player last clicked is drawn above its neighbours;
 *  - isSpent(id): a penalty card that already struck (its markers become inert);
 *  - focusCard(id, from): bring an owned card into view on the board (or show its picture if it left it);
 *    `from` is the card the player comes from, so that the back button can return to it;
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
  sequence: [],
  isFront: () => false,
  bringToFront: () => {},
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
