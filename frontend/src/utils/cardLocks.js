import { getCardDisplayId } from "./cardImages";
import { getNeeds } from "../game/cardsMeta";
import { texts } from "../i18n";

/**
 * Lock of the markers of a card, from the `needs` of cards.yml (`hasCard(id)`: the player owns that card).
 * The needs of a needed card count too: card 31 needs 67, which needs 62, so having 67 is not enough.
 */
export function getCardLock(id, hasCard, lang = "fr") {
  const needs = getNeeds(id);
  const lock = getLockInfo(needs.map((need) => ({ id: need, has: hasCard(need) })), lang);
  if (lock.locked) return lock;

  const unsolved = needs.find((need) => getCardLock(need, hasCard).locked);
  if (unsolved === undefined) return lock;
  return {
    locked: true,
    message: texts(lang).game.solveFirst.replace("{card}", getCardDisplayId(unsolved)),
  };
}

export function getLockInfo(requirements, lang = "fr") {
  const missingCards = requirements.filter((card) => !card.has);

  if (missingCards.length === 0) {
    return { locked: false, message: null };
  }

  const g = texts(lang).game;
  const labels = missingCards.map((card) => getCardDisplayId(card.id));
  if (labels.length === 1) {
    return { locked: true, message: g.solveFirst.replace("{card}", labels[0]) };
  }
  const cards = `${labels.slice(0, -1).join(", ")} ${g.and} ${labels[labels.length - 1]}`;
  return { locked: true, message: g.needCards.replace("{cards}", cards) };
}
