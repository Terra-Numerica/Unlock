import CardMarkers from "../CardMarkers";
import GameCard from "../GameCard";

function Card97Choices({
  showCard97,
  isFlipped97,
  minimizedCards,
  handleSafeCardClick,
  handleFlip97,
  setMinimizedCards,
  openHintModal,
}) {
  return (
    <GameCard
      id={97}
      visible={showCard97}
      flipped={isFlipped97}
      minimized={minimizedCards.includes(97)}
      onSafeFlip={() => handleSafeCardClick("card97", handleFlip97)}
      onMinimize={() => setMinimizedCards((prev) => [...prev, 97])}
    >
      {isFlipped97 && (
        <button
          className="btn-hint-light"
 title="Voir un indice"
 aria-label="Voir un indice"
 onClick={(e) => {
            e.stopPropagation();
            openHintModal("card97");
          }}
 ></button>
      )}
      {isFlipped97 && <CardMarkers cardId={97} />}
    </GameCard>
  );
}

export default Card97Choices;
