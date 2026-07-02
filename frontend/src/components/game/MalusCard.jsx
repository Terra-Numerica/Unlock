import { getCardImage } from "../../utils/cardImages";

function MalusCard({ id, visible, flipped, minimizedCards }) {
  if (!visible || minimizedCards.includes(id)) return null;

  return (
    <div className={`card ${flipped ? "revealed" : ""}`}>
      <div className="card-inner">
        <div className="card-face back">
          <img src={getCardImage(`card${id}-back.png`)} alt={`Dos ${id}`} />
        </div>
        <div className="card-face front">
          <img src={getCardImage(`card${id}-front.png`)} alt={`Face ${id}`} />
        </div>
      </div>
    </div>
  );
}

export const MALUS_CARD_IDS = [
  2, 3, 5, 6, 7, 8, 38, 39, 40, 41, 42, 43, 44, 49, 61, 63, 64, 77, 84, 85,
  87, 90, 93, 94, 95,
];

export default MalusCard;
