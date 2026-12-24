import CardMarkers from "../CardMarkers";
import GameCard from "../GameCard";

function Card55Info({
  showCard55,
  isFlipped55,
  minimizedCards,
  handleSafeCardClick,
  handleFlip55,
  setMinimizedCards,
}) {
  return (
    <GameCard
      id={55}
      visible={showCard55}
      flipped={isFlipped55}
      minimized={minimizedCards.includes(55)}
      onSafeFlip={() => handleSafeCardClick("card55", handleFlip55)}
      onMinimize={() => setMinimizedCards((prev) => [...prev, 55])}
    >
      {isFlipped55 && <CardMarkers cardId={55} />}
    </GameCard>
  );
}

export default Card55Info;
