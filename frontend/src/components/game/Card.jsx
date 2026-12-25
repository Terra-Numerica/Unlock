import CardZoomButton from "./CardZoomButton";
import CardMarkers from "./CardMarkers";
import CardNeeds from "./CardNeeds";
import { getCardFront } from "../../utils/cardImages";
import { cardClassName } from "../../game/cardKinds";
import { getCardLabel, getTool, getToolArea, mergeRole, startsFaceUp } from "../../game/cardsMeta";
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
  const toolArea = getToolArea(id); // the keypad drawn on the card, clickable
  const merge = mergeRole(id); // two cards that make a third one when dragged together

  return (
    <div
      className={cardClassName(id, flipped, game.isFront(id) ? "card--front" : "")}
      onClickCapture={() => game.bringToFront(id)}
      data-card={getCardLabel(id)}
      onClick={flipped ? undefined : () => game.flip(id)}
      draggable={merge?.role === "dragged" || undefined}
      onDragStart={merge?.role === "dragged" ? (e) => e.dataTransfer.setData("cardId", String(id)) : undefined}
      onDragOver={merge?.role === "target" ? (e) => e.preventDefault() : undefined}
      onDrop={
        merge?.role === "target"
          ? (e) => {
              if (e.dataTransfer.getData("cardId") === String(merge.other)) game.merge(merge.result);
            }
          : undefined
      }
    >
      <div className="card-inner">
        <div className="card-face back">
          <span className="card-no">{id}</span>
        </div>
        <div className="card-face front">
          <img src={getCardFront(id)} alt={`Carte ${id}`} />
          <CardNeeds cardId={id} />
          {flipped && <CardMarkers cardId={id} />}
          {flipped && tool && toolArea && (
            <button
              type="button"
              className="tool-area"
              title={tool.label}
              aria-label={tool.label}
              style={{
                left: `${toolArea.x * 100}%`,
                top: `${toolArea.y * 100}%`,
                width: `${toolArea.w * 100}%`,
                height: `${toolArea.h * 100}%`,
              }}
              onClick={(e) => {
                e.stopPropagation();
                game.openTool(getTool(id));
              }}
            ></button>
          )}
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
