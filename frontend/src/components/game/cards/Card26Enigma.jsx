import CardMarkers from "../CardMarkers";
import GameCard from "../GameCard";

function Card26Enigma({
  showCard26,
  isFlipped26,
  minimizedCards,
  handleSafeCardClick,
  setIsFlipped26,
  setMinimizedCards,
  openHintModal,
  setShowPhone,
}) {
  return (
    <GameCard
      id={26}
      visible={showCard26}
      flipped={isFlipped26}
      minimized={minimizedCards.includes(26)}
      onSafeFlip={() =>
        handleSafeCardClick("card26", () => setIsFlipped26(true))
      }
      onMinimize={() => setMinimizedCards((prev) => [...prev, 26])}
    >
      {isFlipped26 && (
        <button
          className="btn-hint-light"
 title="Voir un indice"
 aria-label="Voir un indice"
 onClick={(e) => {
            e.stopPropagation();
            openHintModal("card26");
          }}
 ></button>
      )}
      {isFlipped26 && (
        <button
          className="btn-open-keypad"
 title="Ouvrir le clavier"
 aria-label="Ouvrir le clavier"
 onClick={(e) => {
            e.stopPropagation();
            setShowPhone(true);
          }}
 ></button>
      )}
      {isFlipped26 && <CardMarkers cardId={26} />}
    </GameCard>
  );
}

export default Card26Enigma;
