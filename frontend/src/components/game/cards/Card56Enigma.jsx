import CardZoomButton from "../CardZoomButton";
import CardMarkers from "../CardMarkers";
import CardNeeds from "../CardNeeds";
import { getCardFront } from "../../../utils/cardImages";
import { cardClassName, cardOrder } from "../../../game/cardKinds";

function Card56Enigma({
  showCard56,
  isFlipped56,
  minimizedCards,
  handleSafeCardClick,
  setIsFlipped56,
  setMinimizedCards,
  openHintModal,
}) {
  if (!showCard56 || minimizedCards.includes(56)) return null;

  return (
    <div
      className={cardClassName(56, isFlipped56)} style={{ order: cardOrder(56) }}
              data-card={56}
      onClick={
        !isFlipped56
          ? () => handleSafeCardClick("card56", () => setIsFlipped56(true))
          : undefined
      }
    >
      <div className="card-inner">
        <div className="card-face back">
          <span className="card-no">56</span>
        </div>
        <div className="card-face front">
          <img src={getCardFront(56)} alt="Face carte 56" />
          <CardNeeds cardId={56} />
          {isFlipped56 && <CardMarkers cardId={56} />}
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
<CardZoomButton cardId={56} />
<button
          className="minimize-btn"
          title="Réduire la carte"
          aria-label="Réduire la carte"
          onClick={(e) => {
            e.stopPropagation();
            setMinimizedCards((prev) => [...prev, 56]);
          }}
        ></button>
</>
      )}
    </div>
  );
}

export default Card56Enigma;
