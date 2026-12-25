import CardZoomButton from "./CardZoomButton";
import CardMarkers from "./CardMarkers";
import CardNeeds from "./CardNeeds";
import { getCardFront } from "../../utils/cardImages";
import { cardClassName, cardOrder } from "../../game/cardKinds";
import { getCardLabel, getTool, startsFaceUp } from "../../game/cardsMeta";
import { useGame } from "../../game/GameContext";

// Keypad button of a card, by the `tool` of cards.yml
const TOOLS = {
  phone: { className: "btn-open-keypad", label: "Ouvrir le clavier" },
  morse: {
    className: "btn-open-keypad btn-open-keypad--morse",
    label: "Ouvrir le clavier Morse",
  },
};

/**
 * A picture card of the board. All it needs is its id: what it shows (markers, requirements, keypad)
 * comes from cards.yml, how it behaves (flip, reduce, hints) from the game context.
 */
function Card({ id }) {
  const game = useGame();
  if (!game.isVisible(id) || game.isMinimized(id)) return null;

  const flipped = game.isFlipped(id) || startsFaceUp(id);
  const tool = TOOLS[getTool(id)];

  return (
    <div
      className={cardClassName(id, flipped)}
      style={{ order: cardOrder(id) }}
      data-card={getCardLabel(id)}
      onClick={flipped ? undefined : () => game.flip(id)}
    >
      <div className="card-inner">
        <div className="card-face back">
          <span className="card-no">{id}</span>
        </div>
        <div className="card-face front">
          <img src={getCardFront(id)} alt={`Carte ${id}`} />
          <CardNeeds cardId={id} />
          {flipped && <CardMarkers cardId={id} />}
          {flipped && game.hasHint(id) && (
            <button
              className="btn-hint-light"
              title="Voir un indice"
              aria-label="Voir un indice"
              onClick={(e) => {
                e.stopPropagation();
                game.openHint(id);
              }}
            ></button>
          )}
          {flipped && tool && (
            <button
              className={tool.className}
              title={tool.label}
              aria-label={tool.label}
              onClick={(e) => {
                e.stopPropagation();
                game.openTool(getTool(id));
              }}
            ></button>
          )}
        </div>
      </div>
      {flipped && (
        <>
          <CardZoomButton cardId={id} />
          <button
            className="minimize-btn"
            title="Réduire la carte"
            aria-label="Réduire la carte"
            onClick={(e) => {
              e.stopPropagation();
              game.minimize(id);
            }}
          ></button>
        </>
      )}
    </div>
  );
}

export default Card;
