import { useState } from "react";
import { getCardLabel, mergedInto } from "../game/cardsMeta";

// Going from a card to another one (a "needs" pastille, a marker to a card the player already has): the card
// the player leaves is remembered, and the back button of the header goes back to it.
// `zoom(id)`: show the picture of a card which left the board.
export function useCardNavigation({ isVisible, restore, zoom }) {
  const [frontCard, setFrontCard] = useState(null); // last card clicked: drawn above its neighbours
  const [navStack, setNavStack] = useState([]);

  // Is the card (or the merged card it went into) on the board, whether or not it is reduced?
  const boardTarget = (id) => {
    const target = isVisible(id) ? id : mergedInto(id);
    return target !== null && isVisible(target) ? target : null;
  };

  // Scroll to a card of the board and make it pulse (taking it out of the reduced tray if needed)
  const showCard = (target) => {
    restore(target);
    setFrontCard(target);
    setTimeout(() => {
      const el = document.querySelector(`.card[data-card="${getCardLabel(target)}"]`);
      if (!el) return;
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      el.classList.remove("card--ping");
      void el.offsetWidth; // restart the animation if it is already running
      el.classList.add("card--ping");
      setTimeout(() => el.classList.remove("card--ping"), 1800);
    }, 60);
  };

  // Bring an owned card to the player's eyes (`from`: the card the player comes from, to go back to
  // it). A card the game removed, or merged into another one, shows its picture (or the merged one).
  const focusCard = (id, from = null) => {
    const target = boardTarget(id);
    if (target === null) {
      zoom(id);
      return;
    }
    if (from !== null && from !== target) {
      setNavStack((prev) => (prev[prev.length - 1] === from ? prev : [...prev.slice(-49), from]));
    }
    showCard(target);
  };

  // Back to the card the player left last that is still on the board
  const backTarget = navStack.map(boardTarget).findLast((target) => target !== null) ?? null;
  const goBack = () => {
    if (backTarget === null) return;
    const index = navStack.map(boardTarget).lastIndexOf(backTarget);
    setNavStack(navStack.slice(0, index));
    showCard(backTarget);
  };

  return { frontCard, bringToFront: setFrontCard, focusCard, backTarget, goBack };
}
