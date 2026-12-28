import { getCardDisplayId } from "../../utils/cardImages";
import CardPicture from "./CardPicture";
import { texts } from "../../i18n";
import { useGame } from "../../game/GameContext";

// Cards the player put aside with the reduce button: a reversible tray (click = back on the board).
// Cards removed by the game itself go to the history modal instead.
function MinimizedBar({ minimizedCards, onRestore }) {
  const { lang } = useGame();
  const g = texts(lang).game;
  if (minimizedCards.length === 0) return null;

  return (
    <section className="minimized-zone" aria-label={g.minimizedCards}>
      <h3 className="minimized-title">{g.minimizedCards}</h3>
      <div className="minimized-list">
        {minimizedCards.map((id) => (
          <button
            type="button"
            className="mini-card"
            key={id}
            onClick={() => onRestore(id)}
            title={g.restoreCard.replace("{card}", getCardDisplayId(id))}
            aria-label={g.restoreCard.replace("{card}", getCardDisplayId(id))}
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
