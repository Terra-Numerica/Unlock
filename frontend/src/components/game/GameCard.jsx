import CardZoomButton from "./CardZoomButton";
import CardMarkers from "./CardMarkers";
import { getCardFront } from "../../utils/cardImages";
import { cardClassName, cardOrder } from "../../game/cardKinds";
import CardNeeds from "./CardNeeds";
import { getCardLabel } from "../../game/cardsMeta";

/**
 * A card of the board: picture, requirements badges and, once flipped, its markers (from cards.yml)
 * and the header buttons. Cards with a mechanism of their own live in ./cards/.
 *
 * - onSafeFlip / onFlip: click on the back (the "safe" one is guarded against double clicks)
 * - onMinimize: shows the reduce button once flipped
 * - hintId: shows the hint button once flipped (opens the hint modal of that puzzle)
 * - onHint: opens the hint modal, required with hintId
 */
function GameCard({
  id,
  visible,
  flipped,
  minimized,
  onFlip,
  onSafeFlip,
  onMinimize,
  hintId,
  onHint,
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
          {flipped && <CardMarkers cardId={id} />}
          {flipped && hintId && (
            <button
              className="btn-hint-light"
              title="Voir un indice"
              aria-label="Voir un indice"
              onClick={(e) => {
                e.stopPropagation();
                onHint(hintId);
              }}
            ></button>
          )}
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
