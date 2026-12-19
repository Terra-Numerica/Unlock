import GameCard from "../GameCard";
import LockedHotspot from "../LockedHotspot";

function Card26Enigma({
  showCard26,
  isFlipped26,
  minimizedCards,
  hasCard23,
  handleSafeCardClick,
  setIsFlipped26,
  setShowCard37,
  setShowCard87,
  setIsFlipped87,
  setShowCard77,
  setIsFlipped77,
  setShowCard49,
  setIsFlipped49,
  setMinimizedCards,
  openHintModal,
  setShowPhone,
  triggerMalusCard,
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
      <div className="hotspot hotspot-need-23">
        <span className="tooltip">
          Vous avez besoin de la 23 pour résoudre cette énigme
        </span>
      </div>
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
      {isFlipped26 && (
        <>
          <LockedHotspot
            className="hotspot hotspot-37"
            locked={!hasCard23}
            tooltip="Cette énigme nécessite la carte 23"
            onClick={() =>
              handleSafeCardClick("reveal-37", () => setShowCard37(true))
            }
          />
          <LockedHotspot
            className="hotspot hotspot-87"
            locked={!hasCard23}
            tooltip="Cette énigme nécessite la carte 23"
            onClick={() =>
              triggerMalusCard("87", setShowCard87, setIsFlipped87)
            }
          />
          <LockedHotspot
            className="hotspot hotspot-77"
            locked={!hasCard23}
            tooltip="Cette énigme nécessite la carte 23"
            onClick={() =>
              triggerMalusCard("77", setShowCard77, setIsFlipped77)
            }
          />
          <LockedHotspot
            className="hotspot hotspot-49"
            locked={!hasCard23}
            tooltip="Cette énigme nécessite la carte 23"
            onClick={() =>
              triggerMalusCard("49", setShowCard49, setIsFlipped49)
            }
          />
        </>
      )}
    </GameCard>
  );
}

export default Card26Enigma;
