import { getCardImage, getCardDisplayId } from "../../utils/cardImages";

function MinimizedBar({ minimizedCards, onRestore }) {
  if (minimizedCards.length === 0) return null;

  return (
    <div className="minimized-zone">
      {minimizedCards.map((id) => (
        <div
          className="mini-card"
          key={id}
          onClick={() => onRestore(id)}
        >
          <img src={getCardImage(`card${id}-front.png`)} alt="" />
          <div className="mini-card-id">{getCardDisplayId(id)}</div>
          <div className="mini-card-plus">+</div>
        </div>
      ))}
    </div>
  );
}

export default MinimizedBar;
