import GameCard from "../GameCard";

function Card55Info({
  showCard55,
  isFlipped55,
  minimizedCards,
  handleSafeCardClick,
  handleFlip55,
  setShowCard22,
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
      {isFlipped55 && (
        <div
          className="hotspot hotspot-55-22"
          onClick={(e) => {
            e.stopPropagation();
            handleSafeCardClick("reveal-22", () => setShowCard22(true));
          }}
        />
      )}
    </GameCard>
  );
}

export default Card55Info;
