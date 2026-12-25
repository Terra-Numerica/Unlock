import CardZoomButton from "../CardZoomButton";
import CardNeeds from "../CardNeeds";
import { getCardFront } from "../../../utils/cardImages";
import { cardClassName, cardOrder } from "../../../game/cardKinds";

function Card58DragDrop({
  showCard58,
  isFlipped58,
  showCard91,
  isFlipped91,
  minimizedCards,
  handleSafeCardClick,
  setIsFlipped58,
  setIsFlipped91,
  setShowCard58,
  setShowCard91,
  setShowCard59,
  setMinimizedCards,
}) {
  return (
    <>
      {showCard58 && !minimizedCards.includes(58) && (
        <div
          className={cardClassName(58, isFlipped58)} style={{ order: cardOrder(58) }}
              data-card={58}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            const draggedId = e.dataTransfer.getData("cardId");
            if (draggedId === "91") {
              if (!isFlipped58 || !isFlipped91) return;
              setShowCard91(false);
              setShowCard58(false);
              setMinimizedCards((prev) =>
                prev.filter((id) => id !== 91 && id !== 58),
              );
              setShowCard59(true);
            }
          }}
          onClick={
            !isFlipped58
              ? () =>
                  handleSafeCardClick("card58", () => setIsFlipped58(true))
              : undefined
          }
        >
          <div className="card-inner">
            <div className="card-face back">
              <span className="card-no">58</span>
            </div>
            <div className="card-face front">
              <img src={getCardFront(58)} alt="Face carte 58" />
              <CardNeeds cardId={58} />
            </div>
          </div>
          {isFlipped58 && (
            <>
<CardZoomButton cardId={58} />
<button
              className="minimize-btn"
          title="Réduire la carte"
          aria-label="Réduire la carte"
              onClick={(e) => {
                e.stopPropagation();
                setMinimizedCards((prev) => [...prev, 58]);
              }}
            ></button>
</>
          )}
        </div>
      )}
      {showCard91 && !minimizedCards.includes(91) && (
        <div
          className={cardClassName(91, isFlipped91)} style={{ order: cardOrder(91) }}
              data-card={91}
          draggable
          onDragStart={(e) => e.dataTransfer.setData("cardId", "91")}
          onClick={() =>
            handleSafeCardClick("card91", () => setIsFlipped91(true))
          }
        >
          <div className="card-inner">
            <div className="card-face back">
              <span className="card-no">91</span>
            </div>
            <div className="card-face front">
              <img src={getCardFront(91)} alt="Face carte 91" />
            </div>
          </div>
          {isFlipped91 && (
            <>
<CardZoomButton cardId={91} />
<button
              className="minimize-btn"
          title="Réduire la carte"
          aria-label="Réduire la carte"
              onClick={(e) => {
                e.stopPropagation();
                setMinimizedCards((prev) => [...prev, 91]);
              }}
            ></button>
</>
          )}
        </div>
      )}
    </>
  );
}

export default Card58DragDrop;
