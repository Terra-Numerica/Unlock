import { getCardImage } from "../../utils/cardImages";
import { cardClassName, MALUS_CARD_IDS } from "../../game/cardKinds";

function MalusCard({ id, visible, flipped, minimizedCards }) {
  if (!visible || minimizedCards.includes(id)) return null;

  return (
    <div className={cardClassName(id, flipped)} data-card={id}>
      <div className="card-inner">
        <div className="card-face back">
          <span className="card-no">{id}</span>
        </div>
        <div className="card-face front">
          <img src={getCardImage(`card${id}-front.png`)} alt={`Face ${id}`} />
        </div>
      </div>
    </div>
  );
}

export { MALUS_CARD_IDS };

export default MalusCard;
