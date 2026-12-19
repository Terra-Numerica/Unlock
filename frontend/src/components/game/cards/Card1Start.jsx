import GameCard from "../GameCard";
import CardMarkers from "../CardMarkers";

function Card1Start({
  showCard1,
  isFlipped1,
  minimizedCards,
  handleSafeCardClick,
  setIsFlipped1,
  setShowCard23,
  setShowCard26,
  setMinimizedCards,
}) {
  const OPEN = { 23: setShowCard23, 26: setShowCard26 };

  return (
    <GameCard
      id={1}
      visible={showCard1}
      flipped={isFlipped1}
      minimized={minimizedCards.includes(1)}
      onSafeFlip={() =>
        handleSafeCardClick("card1", () => setIsFlipped1(true))
      }
      onMinimize={() => setMinimizedCards((prev) => [...prev, 1])}
    >
      {isFlipped1 && (
        <CardMarkers
          cardId={1}
          onOpen={(target) =>
            handleSafeCardClick(`reveal-${target}`, () => OPEN[target]?.(true))
          }
        />
      )}
    </GameCard>
  );
}

export default Card1Start;
