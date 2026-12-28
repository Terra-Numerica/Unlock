import { getCardFront } from "../../utils/cardImages";
import { getLegends, isMalus, malusMessage, malusPenalty } from "../../game/cardsMeta";
import CardLegends from "./CardLegends";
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

  if (getLegends(id, lang).length === 0) {
    return <img src={getCardFront(id)} alt={alt} className={className} onClick={onClick} />;
  }

  return (
    <span className="card-art" onClick={onClick}>
      <img src={getCardFront(id)} alt={alt} className={className} />
      <CardLegends cardId={id} />
    </span>
  );
}

export default CardPicture;
