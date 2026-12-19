import { getCardImage } from "../../utils/cardImages";
import { cardClassName } from "../../game/cardKinds";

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
      data-card={id}
      onClick={handleClick}
    >
      <div className="card-inner">
        <div className="card-face back">
          <img src={getCardImage(`card${id}-back.png`)} alt={`Carte ${id} dos`} />
        </div>
        <div className="card-face front">
          <img src={getCardImage(`card${id}-front.png`)} alt={`Carte ${id}`} />
          {children}
        </div>
      </div>
      {flipped && onMinimize && (
        <button
          className="minimize-btn"
          title="Réduire la carte"
          aria-label="Réduire la carte"
          onClick={(e) => {
            e.stopPropagation();
            onMinimize();
          }}
        ></button>
      )}
    </div>
  );
}

export default GameCard;
