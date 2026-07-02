import GameCard from "../GameCard";
import LockedHotspot from "../LockedHotspot";

function Card96Choices({
  showCard96,
  isFlipped96,
  isFlipped9,
  minimizedCards,
  handleSafeCardClick,
  handleFlip96,
  setShowCard39,
  setIsFlipped39,
  setShowCard42,
  setIsFlipped42,
  setShowCard43,
  setIsFlipped43,
  setShowCard97,
  setMinimizedCards,
  openHintModal,
  triggerMalusCard,
}) {
  const needsCard9 = !isFlipped9;
  const lockTooltip = "Cette énigme nécessite la carte 9";

  return (
    <GameCard
      id={96}
      visible={showCard96}
      flipped={isFlipped96}
      minimized={minimizedCards.includes(96)}
      onSafeFlip={() => handleSafeCardClick("card96", handleFlip96)}
      onMinimize={() => setMinimizedCards((prev) => [...prev, 96])}
    >
      <div className="hotspot hotspot-unused-96">
        <span className="tooltip">
          Vous n'avez plus besoin de cette carte
        </span>
      </div>
      <div className="hotspot hotspot-need-9">
        <span className="tooltip">
          Vous avez besoin de la 9 pour résoudre cette énigme
        </span>
      </div>
      {isFlipped96 && (
        <button
          className="btn-hint-light"
          onClick={(e) => {
            e.stopPropagation();
            openHintModal("card96");
          }}
        >
          💡
        </button>
      )}
      {isFlipped96 && (
        <>
          <LockedHotspot
            className="hotspot hotspot-96-39"
            locked={needsCard9}
            tooltip={lockTooltip}
            onClick={() =>
              triggerMalusCard("39", setShowCard39, setIsFlipped39)
            }
          />
          <LockedHotspot
            className="hotspot hotspot-96-42"
            locked={needsCard9}
            tooltip={lockTooltip}
            onClick={() =>
              triggerMalusCard("42", setShowCard42, setIsFlipped42)
            }
          />
          <LockedHotspot
            className="hotspot hotspot-96-97"
            locked={needsCard9}
            tooltip={lockTooltip}
            onClick={() =>
              handleSafeCardClick("reveal-97", () => setShowCard97(true))
            }
          />
          <LockedHotspot
            className="hotspot hotspot-96-43"
            locked={needsCard9}
            tooltip={lockTooltip}
            onClick={() =>
              triggerMalusCard("43", setShowCard43, setIsFlipped43)
            }
          />
        </>
      )}
    </GameCard>
  );
}

export default Card96Choices;
