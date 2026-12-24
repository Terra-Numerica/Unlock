import CardMarkers from "../CardMarkers";
import GameCard from "../GameCard";

function Card96Choices({
  showCard96,
  isFlipped96,
  minimizedCards,
  handleSafeCardClick,
  handleFlip96,
  setMinimizedCards,
  openHintModal,
}) {

  return (
    <GameCard
      id={96}
      visible={showCard96}
      flipped={isFlipped96}
      minimized={minimizedCards.includes(96)}
      onSafeFlip={() => handleSafeCardClick("card96", handleFlip96)}
      onMinimize={() => setMinimizedCards((prev) => [...prev, 96])}
    >
      {isFlipped96 && (
        <button
          className="btn-hint-light"
 title="Voir un indice"
 aria-label="Voir un indice"
 onClick={(e) => {
            e.stopPropagation();
            openHintModal("card96");
          }}
 ></button>
      )}
      {isFlipped96 && <CardMarkers cardId={96} />}
    </GameCard>
  );
}

export default Card96Choices;
