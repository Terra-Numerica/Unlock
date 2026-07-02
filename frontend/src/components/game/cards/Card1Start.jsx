import GameCard from "../GameCard";
import LockedHotspot from "../LockedHotspot";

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
        <>
          <div
            className="hotspot hotspot-23"
            onClick={(e) => {
              e.stopPropagation();
              handleSafeCardClick("reveal-23", () => setShowCard23(true));
            }}
          />
          <div
            className="hotspot hotspot-26"
            onClick={(e) => {
              e.stopPropagation();
              handleSafeCardClick("reveal-26", () => setShowCard26(true));
            }}
          />
        </>
      )}
    </GameCard>
  );
}

export default Card1Start;
