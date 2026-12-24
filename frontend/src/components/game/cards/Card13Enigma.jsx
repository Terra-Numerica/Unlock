import CardMarkers from "../CardMarkers";
import GameCard from "../GameCard";

function Card13Enigma({
  showCard13,
  isFlipped13,
  minimizedCards,
  handleSafeCardClick,
  setIsFlipped13,
  setMinimizedCards,
  openHintModal,
}) {
  return (
    <GameCard
      id={13}
      visible={showCard13}
      flipped={isFlipped13}
      minimized={minimizedCards.includes(13)}
      onSafeFlip={() =>
        handleSafeCardClick("card13", () => setIsFlipped13(true))
      }
      onMinimize={() => setMinimizedCards((prev) => [...prev, 13])}
    >
      {isFlipped13 && (
        <button
          className="btn-hint-light"
 title="Voir un indice"
 aria-label="Voir un indice"
 onClick={(e) => {
            e.stopPropagation();
            openHintModal("card13");
          }}
 ></button>
      )}
      {isFlipped13 && <CardMarkers cardId={13} />}
    </GameCard>
  );
}

export default Card13Enigma;
