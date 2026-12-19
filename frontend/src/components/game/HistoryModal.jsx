import { getCardImage, getCardDisplayId } from "../../utils/cardImages";

function HistoryModal({ show, deletedCards, onClose, onZoomCard }) {
  if (!show) return null;

  return (
    <div className="history-modal-overlay" onClick={onClose}>
      <div
        className="history-modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        <h2>Cartes retirées par le jeu</h2>
        <p className="history-subtitle">
          Ces cartes ont été retirées du plateau au fil de la partie.
        </p>
        <button className="close-btn" onClick={onClose}>
          ×
        </button>
        <div className="history-cards-list">
          {deletedCards.length === 0 ? (
            <p className="no-history">Aucune carte retirée pour le moment</p>
          ) : (
            <ul className="history-numbers-list">
              {deletedCards.map((cardId, index) => (
                <li key={index} className="history-number-item">
                  <img
                    src={getCardImage(`card${cardId}-front.png`)}
                    alt={`Carte ${getCardDisplayId(cardId)}`}
                    className="history-card-thumbnail"
                    onClick={(e) => {
                      e.stopPropagation();
                      onZoomCard(cardId);
                    }}
                  />
                  <span className="history-card-label">
                    Carte {getCardDisplayId(cardId)}
                  </span>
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
  if (cardId === null) return null;

  return (
    <div className="history-zoom-overlay" onClick={onClose}>
      <div
        className="history-zoom-container"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="history-zoom-close" onClick={onClose}>
          ×
        </button>
        <img
          src={getCardImage(`card${cardId}-front.png`)}
          alt={`Carte ${getCardDisplayId(cardId)}`}
          className="history-zoomed-image"
        />
      </div>
    </div>
  );
}

export default HistoryModal;
