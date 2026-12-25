import CardZoomButton from "./CardZoomButton";
import { getCardFront } from "../../utils/cardImages";
import { cardClassName, cardOrder } from "../../game/cardKinds";
import CardNeeds from "./CardNeeds";
import { getCardLabel } from "../../game/cardsMeta";

function GameCard({
  id,
  visible,
  flipped,
  minimized,
  onFlip,
  onSafeFlip,
  onMinimize,
  children,
  className = "",
}) {
  if (!visible || minimized) return null;

  const handleClick =
    !flipped && onSafeFlip ? onSafeFlip : !flipped ? onFlip : undefined;

  return (
    <div
      className={cardClassName(id, flipped, className)}
      style={{ order: cardOrder(id) }}
      data-card={getCardLabel(id)}
      onClick={handleClick}
    >
      <div className="card-inner">
        <div className="card-face back">
          <span className="card-no">{id}</span>
        </div>
        <div className="card-face front">
          <img src={getCardFront(id)} alt={`Carte ${id}`} />
          <CardNeeds cardId={id} />
          {children}
        </div>
      </div>
      {flipped && onMinimize && (
        <>
<CardZoomButton cardId={id} />
<button
          className="minimize-btn"
          title="Réduire la carte"
          aria-label="Réduire la carte"
          onClick={(e) => {
            e.stopPropagation();
            onMinimize();
          }}
        ></button>
</>
      )}
    </div>
  );
}

export default GameCard;
