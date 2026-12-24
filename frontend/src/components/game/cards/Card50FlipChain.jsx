import CardMarkers from "../CardMarkers";
import GameCard from "../GameCard";

function Card50FlipChain({
  showCard50,
  isFlipped50,
  minimizedCards,
  handleSafeCardClick,
  handleFlip50,
  setMinimizedCards,
  openHintModal,
  setShowMorseHelp,
}) {
  return (
    <GameCard
      id={50}
      visible={showCard50}
      flipped={isFlipped50}
      minimized={minimizedCards.includes(50)}
      onSafeFlip={() => handleSafeCardClick("card50", handleFlip50)}
      onMinimize={() => setMinimizedCards((prev) => [...prev, 50])}
    >
      {isFlipped50 && (
        <button
          className="btn-hint-light"
 title="Voir un indice"
 aria-label="Voir un indice"
 onClick={(e) => {
            e.stopPropagation();
            openHintModal("card50");
          }}
 ></button>
      )}
      {isFlipped50 && <CardMarkers cardId={50} />}
      {isFlipped50 && (
        <button
          className="btn-open-keypad btn-open-keypad--morse"
          title="Ouvrir le clavier Morse"
          aria-label="Ouvrir le clavier Morse"
          onClick={(e) => {
            e.stopPropagation();
            setShowMorseHelp(true);
          }}
        ></button>
      )}
    </GameCard>
  );
}

export default Card50FlipChain;
