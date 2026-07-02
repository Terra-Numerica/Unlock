import { getCardDisplayId } from "./cardImages";

export function getLockInfoForCard97(hasCard17, hasCard18, isFlipped17, isFlipped18) {
  if (!hasCard17) {
    return { locked: true, message: "Cette énigme nécessite la carte 17" };
  }
  if (!hasCard18) {
    return { locked: true, message: "Cette énigme nécessite la carte 18" };
  }
  if ((hasCard17 && !isFlipped17) || (hasCard18 && !isFlipped18)) {
    return {
      locked: true,
      message: "Vous devez d'abord résoudre les énigmes des cartes 17 et 18",
    };
  }
  return { locked: false, message: null };
}

export function getLockInfoForCard56(hasCard74, hasCard71) {
  if (!hasCard74) {
    return { locked: true, message: "Cette énigme nécessite la carte 74" };
  }
  if (hasCard74 && !hasCard71) {
    return {
      locked: true,
      message: "Vous devez d'abord résoudre l'énigme de la carte 74",
    };
  }
  return { locked: false, message: null };
}

export function getLockInfoForCard31(hasCard67, hasCard62) {
  if (!hasCard67) {
    return { locked: true, message: "Cette énigme nécessite la carte 67" };
  }
  if (hasCard67 && !hasCard62) {
    return {
      locked: true,
      message: "Vous devez d'abord résoudre l'énigme de la carte 67",
    };
  }
  return { locked: false, message: null };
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
