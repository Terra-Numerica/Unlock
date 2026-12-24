import { getCardDisplayId } from "../../utils/cardImages";
import CardPicture from "./CardPicture";

// Cards the player put aside with the reduce button: a reversible tray (click = back on the board).
// Cards removed by the game itself go to the history modal instead.
function MinimizedBar({ minimizedCards, onRestore }) {
  if (minimizedCards.length === 0) return null;

  return (
    <section className="minimized-zone" aria-label="Cartes réduites">
      <h3 className="minimized-title">Cartes réduites</h3>
      <div className="minimized-list">
        {minimizedCards.map((id) => (
          <button
            type="button"
            className="mini-card"
            key={id}
            onClick={() => onRestore(id)}
            title={`Remettre la carte ${getCardDisplayId(id)} sur le plateau`}
            aria-label={`Remettre la carte ${getCardDisplayId(id)} sur le plateau`}
          >
            <CardPicture id={id} alt="" compact />
            <span className="mini-card-id">{getCardDisplayId(id)}</span>
            <span className="mini-card-plus" aria-hidden="true">+</span>
          </button>
        ))}
      </div>
    </section>
  );
}

export default MinimizedBar;
