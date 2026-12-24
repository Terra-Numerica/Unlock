import { getCardFront } from "../../utils/cardImages";
import { isMalus, malusMessage, malusPenalty } from "../../game/cardsMeta";
import { useGame } from "../../game/GameContext";

/**
 * Square picture of a card for the lists (history, reduced cards).
 * A penalty card has no image: it is drawn as a red square with its message
 * (`compact`: just the penalty, for small sizes).
 */
function CardPicture({ id, alt, className = "", compact = false, onClick }) {
  const { lang } = useGame();

  if (isMalus(id)) {
    const text = compact ? `−${malusPenalty(id)} min` : malusMessage(id, lang);
    return (
      <div
        className={`${className} card-picture--malus${compact ? " card-picture--compact" : ""}`}
        role="img"
        aria-label={alt}
        onClick={onClick}
      >
        <span>{text}</span>
      </div>
    );
  }

  return <img src={getCardFront(id)} alt={alt} className={className} onClick={onClick} />;
}

export default CardPicture;
