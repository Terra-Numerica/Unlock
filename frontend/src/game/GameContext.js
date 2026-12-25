import { createContext, useContext } from "react";

/**
 * What cards need from the game, without threading it through every component:
 *  - lang: "fr" | "en";
 *  - openCard(id): put a card on the board (a penalty card triggers its penalty);
 *  - openProp(name): zoom on a prop image (not a card);
 *  - zoomCard(id): show the picture of a card full screen;
 *  - hasCard(id): does the player have this card (flipped, or merged into another one);
 *  - lockFor(id): { locked, message } for the markers of card `id`.
 */
export const GameContext = createContext({
  lang: "fr",
  openCard: () => {},
  openProp: () => {},
  zoomCard: () => {},
  hasCard: () => false,
  lockFor: () => ({ locked: false, message: null }),
});

export const useGame = () => useContext(GameContext);
