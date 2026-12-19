import { getCardImage } from "../../../utils/cardImages";
import LockedHotspot from "../LockedHotspot";
import { cardClassName } from "../../../game/cardKinds";

function Card56Enigma({
  showCard56,
  isFlipped56,
  minimizedCards,
  lock56,
  handleSafeCardClick,
  setIsFlipped56,
  setShowCard61,
  setIsFlipped61,
  setShowCard62,
  setShowCard63,
  setIsFlipped63,
  setShowCard64,
  setIsFlipped64,
  setMinimizedCards,
  openHintModal,
  triggerMalusCard,
}) {
  if (!showCard56 || minimizedCards.includes(56)) return null;

  return (
    <div
      className={cardClassName(56, isFlipped56)}
              data-card={56}
      onClick={
        !isFlipped56
          ? () => handleSafeCardClick("card56", () => setIsFlipped56(true))
          : undefined
      }
    >
      <div className="card-inner">
        <div className="card-face back">
          <img src={getCardImage("card56-back.png")} alt="Dos carte 56" />
        </div>
        <div className="card-face front">
          <img src={getCardImage("card56-front.png")} alt="Face carte 56" />
          <div className="hotspot hotspot-info">
            <span className="tooltip">
              Vous avez besoin de la 74 pour résoudre cette énigme
            </span>
          </div>
        </div>
      </div>
      {isFlipped56 && (
        <button
          className="btn-hint-light"
 title="Voir un indice"
 aria-label="Voir un indice"
 onClick={(e) => {
            e.stopPropagation();
            openHintModal("card56");
          }}
 ></button>
      )}
      {isFlipped56 && (
        <>
          <LockedHotspot
            className="hotspot hotspot-61"
            locked={lock56.locked}
            tooltip={lock56.message}
            onClick={() =>
              triggerMalusCard("61", setShowCard61, setIsFlipped61)
            }
          />
          <LockedHotspot
            className="hotspot hotspot-62"
            locked={lock56.locked}
            tooltip={lock56.message}
            onClick={() =>
              handleSafeCardClick("reveal-62", () => setShowCard62(true))
            }
          />
          <LockedHotspot
            className="hotspot hotspot-63"
            locked={lock56.locked}
            tooltip={lock56.message}
            onClick={() =>
              triggerMalusCard("63", setShowCard63, setIsFlipped63)
            }
          />
          <LockedHotspot
            className="hotspot hotspot-64"
            locked={lock56.locked}
            tooltip={lock56.message}
            onClick={() =>
              triggerMalusCard("64", setShowCard64, setIsFlipped64)
            }
          />
        </>
      )}
      {isFlipped56 && (
        <button
          className="minimize-btn"
          title="Réduire la carte"
          aria-label="Réduire la carte"
          onClick={(e) => {
            e.stopPropagation();
            setMinimizedCards((prev) => [...prev, 56]);
          }}
        ></button>
      )}
    </div>
  );
}

export default Card56Enigma;
