import GameCard from "../GameCard";
import LockedHotspot from "../LockedHotspot";

function Card13Enigma({
  showCard13,
  isFlipped13,
  minimizedCards,
  hasCard78,
  handleSafeCardClick,
  setIsFlipped13,
  setShowCard11,
  setShowCard6,
  setIsFlipped6,
  setShowCard7,
  setIsFlipped7,
  setShowCard8,
  setIsFlipped8,
  setShowCard90,
  setIsFlipped90,
  setMinimizedCards,
  openHintModal,
  triggerMalusCard,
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
      <div className="hotspot hotspot-info">
        <span className="tooltip">
          Vous avez besoin de la 78 pour résoudre cette énigme
        </span>
      </div>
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
      {isFlipped13 && (
        <>
          <LockedHotspot
            className="hotspot hotspot-6"
            locked={!hasCard78}
            tooltip="Cette énigme nécessite la carte 78"
            onClick={() =>
              triggerMalusCard("6", setShowCard6, setIsFlipped6)
            }
          />
          <LockedHotspot
            className="hotspot hotspot-7"
            locked={!hasCard78}
            tooltip="Cette énigme nécessite la carte 78"
            onClick={() =>
              triggerMalusCard("7", setShowCard7, setIsFlipped7)
            }
          />
          <LockedHotspot
            className="hotspot hotspot-8"
            locked={!hasCard78}
            tooltip="Cette énigme nécessite la carte 78"
            onClick={() =>
              triggerMalusCard("8", setShowCard8, setIsFlipped8)
            }
          />
          <LockedHotspot
            className="hotspot hotspot-90"
            locked={!hasCard78}
            tooltip="Cette énigme nécessite la carte 78"
            onClick={() =>
              triggerMalusCard("90", setShowCard90, setIsFlipped90)
            }
          />
          <div
            className="hotspot hotspot-11"
            onClick={(e) => {
              e.stopPropagation();
              handleSafeCardClick("reveal-11", () => setShowCard11(true));
            }}
          />
        </>
      )}
    </GameCard>
  );
}

export default Card13Enigma;
