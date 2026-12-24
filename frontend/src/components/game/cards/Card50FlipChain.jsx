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
          className="btn-morse-help"
          onClick={(e) => {
            e.stopPropagation();
            setShowMorseHelp(true);
          }}
          title="Ouvrir le clavier Morse"
          style={{
            position: "absolute",
            top: "60px",
            right: "10px",
            background: "rgba(0,0,0,0.8)",
            border: "2px solid #fff",
            borderRadius: "50%",
            width: "40px",
            height: "40px",
            cursor: "pointer",
            fontSize: "20px",
            zIndex: 999,
            color: "white",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          ⌨️
        </button>
      )}
    </GameCard>
  );
}

export default Card50FlipChain;
