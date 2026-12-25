import { cardClassName, MALUS_CARD_IDS } from "../../game/cardKinds";
import { malusMessage } from "../../game/cardsMeta";
import { useGame } from "../../game/GameContext";

/** Face of a penalty card: no picture, the message of cards.yml. */
export function MalusMessage({ id }) {
  const { lang } = useGame();
  return <p className="malus-message">{malusMessage(id, lang)}</p>;
}

// A penalty card has no picture: a red card with the message of cards.yml
function MalusCard({ id }) {
  const game = useGame();
  if (!game.isVisible(id) || game.isMinimized(id)) return null;
  const flipped = game.isFlipped(id);

  return (
    <div
      className={cardClassName(id, flipped, game.isFront(id) ? "card--front" : "")}
      onClickCapture={() => game.bringToFront(id)}
      data-card={id}
    >
      <div className="card-inner">
        <div className="card-face back">
          <span className="card-no">{id}</span>
        </div>
        <div className="card-face front">
          <MalusMessage id={id} />
        </div>
      </div>
    </div>
  );
}

export { MALUS_CARD_IDS };

export default MalusCard;
