import { getCardDisplayId } from "./cardImages";
import { getNeeds } from "../game/cardsMeta";

/**
 * Lock of the markers of a card, from the `needs` of cards.yml (`hasCard(id)`: the player owns that card).
 * The needs of a needed card count too: card 31 needs 67, which needs 62, so having 67 is not enough.
 */
export function getCardLock(id, hasCard) {
  const needs = getNeeds(id);
  const lock = getLockInfo(needs.map((need) => ({ id: need, has: hasCard(need) })));
  if (lock.locked) return lock;

  const unsolved = needs.find((need) => getCardLock(need, hasCard).locked);
  if (unsolved === undefined) return lock;
  return {
    locked: true,
    message: `Vous devez d'abord résoudre l'énigme de la carte ${getCardDisplayId(unsolved)}`,
  };
}

export function getLockInfo(requirements) {
  const missingCards = requirements.filter((card) => !card.has);

  if (missingCards.length === 0) {
    return { locked: false, message: null };
  }

  const labels = missingCards.map((card) => getCardDisplayId(card.id));

  let cardsText = "";
  if (labels.length === 1) {
    cardsText = labels[0];
  } else if (labels.length === 2) {
    cardsText = `${labels[0]} et ${labels[1]}`;
  } else {
    cardsText =
      labels.slice(0, -1).join(", ") + " et " + labels[labels.length - 1];
  }

  return {
    locked: true,
    message:
      labels.length === 1
        ? `Vous devez d'abord résoudre l'énigme de la carte ${cardsText}`
        : `Cette énigme nécessite les cartes ${cardsText}`,
  };
}
