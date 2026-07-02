import GameCard from "../GameCard";
import LockedHotspot from "../LockedHotspot";

function Card97Choices({
  showCard97,
  isFlipped97,
  minimizedCards,
  lock97,
  handleSafeCardClick,
  handleFlip97,
  setShowCard38,
  setIsFlipped38,
  setShowCard40,
  setIsFlipped40,
  setShowCard41,
  setIsFlipped41,
  setShowCard55,
  setMinimizedCards,
  openHintModal,
  triggerMalusCard,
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
      <div className="hotspot hotspot-need-97">
        <span className="tooltip">
          Vous avez besoin des cartes 17 et 18 pour résoudre cette énigme
        </span>
      </div>
      <div className="hotspot hotspot-unused-97">
        <span className="tooltip">
          Vous n'avez plus besoin de ces cartes
        </span>
      </div>
      {isFlipped97 && (
        <button
          className="btn-hint-light"
          onClick={(e) => {
            e.stopPropagation();
            openHintModal("card97");
          }}
        >
          💡
        </button>
      )}
      {isFlipped97 && (
        <>
          <LockedHotspot
            className="hotspot hotspot-97-38"
            locked={lock97.locked}
            tooltip={lock97.message}
            onClick={() =>
              triggerMalusCard("38", setShowCard38, setIsFlipped38)
            }
          />
          <LockedHotspot
            className="hotspot hotspot-97-40"
            locked={lock97.locked}
            tooltip={lock97.message}
            onClick={() =>
              triggerMalusCard("40", setShowCard40, setIsFlipped40)
            }
          />
          <LockedHotspot
            className="hotspot hotspot-97-55"
            locked={lock97.locked}
            tooltip={lock97.message}
            onClick={() =>
              handleSafeCardClick("reveal-55", () => setShowCard55(true))
            }
          />
          <LockedHotspot
            className="hotspot hotspot-97-41"
            locked={lock97.locked}
            tooltip={lock97.message}
            onClick={() =>
              triggerMalusCard("41", setShowCard41, setIsFlipped41)
            }
          />
        </>
      )}
    </GameCard>
  );
}

export default Card97Choices;
