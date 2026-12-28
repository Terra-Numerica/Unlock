import { getCardDisplayId } from "../../utils/cardImages";
import CardPicture from "./CardPicture";
import { cardKind } from "../../game/cardKinds";
import { texts } from "../../i18n";
import { useGame } from "../../game/GameContext";

function HistoryModal({ show, deletedCards, onClose, onZoomCard }) {
  const { lang } = useGame();
  const t = texts(lang);
  const g = t.game;
  if (!show) return null;

  return (
    <div className="history-modal-overlay" onClick={onClose}>
      <div
        className="history-modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        <h2>{g.removedByGame}</h2>
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label={t.close}
        ></button>
        <div className="history-cards-list">
          {deletedCards.length === 0 ? (
            <p className="no-history">{g.noRemovedCard}</p>
          ) : (
            <ul className="history-numbers-list">
              {deletedCards.map((cardId, index) => (
                <li key={index}>
                  <button
                    type="button"
                    className={`history-number-item history-card--${cardKind(cardId)}`}
                    onClick={() => onZoomCard(cardId)}
                    title={g.enlargeCard}
                    aria-label={g.card.replace("{card}", getCardDisplayId(cardId))}
                  >
                    <CardPicture id={cardId} alt="" className="history-card-thumbnail" compact />
                    <span className="history-card-label">{getCardDisplayId(cardId)}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export function HistoryZoomModal({ cardId, onClose }) {
  const { lang } = useGame();
  const t = texts(lang);
  if (cardId === null) return null;

  return (
    <div className="history-zoom-overlay" onClick={onClose}>
      <div
        className={`history-zoom-container history-card--${cardKind(cardId)}`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label={t.close}
        ></button>
        <CardPicture
          id={cardId}
          alt={t.game.card.replace("{card}", getCardDisplayId(cardId))}
          className="history-zoomed-image"
        />
        <span className="history-zoom-label">{getCardDisplayId(cardId)}</span>
      </div>
    </div>
  );
}

export default HistoryModal;
