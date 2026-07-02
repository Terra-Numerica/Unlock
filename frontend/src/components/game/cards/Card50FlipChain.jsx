import GameCard from "../GameCard";
import LockedHotspot from "../LockedHotspot";

function Card50FlipChain({
  showCard50,
  isFlipped50,
  minimizedCards,
  lock50,
  handleSafeCardClick,
  handleFlip50,
  setShowCard88,
  setShowCard85,
  setIsFlipped85,
  setShowCard84,
  setIsFlipped84,
  setShowCard44,
  setIsFlipped44,
  setMinimizedCards,
  openHintModal,
  setShowMorseHelp,
  triggerMalusCard,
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
      <div className="hotspot hotspot-need-50">
        <span className="tooltip">
          Vous avez besoin de ces cartes pour résoudre l'énigme
        </span>
      </div>
      <div className="hotspot hotspot-unused-50">
        <span className="tooltip">
          Vous n'avez plus besoin de ces cartes
        </span>
      </div>
      {isFlipped50 && (
        <button
          className="btn-hint-light"
          onClick={(e) => {
            e.stopPropagation();
            openHintModal("card50");
          }}
        >
          💡
        </button>
      )}
      {isFlipped50 && (
        <>
          <LockedHotspot
            className="hotspot hotspot-50-88"
            locked={lock50.locked}
            tooltip={lock50.message}
            onClick={() =>
              handleSafeCardClick("reveal-88", () => setShowCard88(true))
            }
          />
          <LockedHotspot
            className="hotspot hotspot-50-85"
            locked={lock50.locked}
            tooltip={lock50.message}
            onClick={() =>
              triggerMalusCard("85", setShowCard85, setIsFlipped85)
            }
          />
          <LockedHotspot
            className="hotspot hotspot-50-84"
            locked={lock50.locked}
            tooltip={lock50.message}
            onClick={() =>
              triggerMalusCard("84", setShowCard84, setIsFlipped84)
            }
          />
          <LockedHotspot
            className="hotspot hotspot-50-44"
            locked={lock50.locked}
            tooltip={lock50.message}
            onClick={() =>
              triggerMalusCard("44", setShowCard44, setIsFlipped44)
            }
          />
        </>
      )}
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
