import { getCardDisplayId } from "../../utils/cardImages";
import CardPicture from "./CardPicture";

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
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Fermer"
        ></button>
        <div className="history-cards-list">
          {deletedCards.length === 0 ? (
            <p className="no-history">Aucune carte retirée pour le moment</p>
          ) : (
            <ul className="history-numbers-list">
              {deletedCards.map((cardId, index) => (
                <li key={index}>
                  <button
                    type="button"
                    className="history-number-item"
                    onClick={() => onZoomCard(cardId)}
                    title="Agrandir la carte"
                  >
                    <CardPicture
                      id={cardId}
                      alt=""
                      className="history-card-thumbnail"
                    />
                    <span className="history-card-label">
                      Carte {getCardDisplayId(cardId)}
                    </span>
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
  if (cardId === null) return null;

  return (
    <div className="history-zoom-overlay" onClick={onClose}>
      <div
        className="history-zoom-container"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Fermer"
        ></button>
        <CardPicture
          id={cardId}
          alt={`Carte ${getCardDisplayId(cardId)}`}
          className="history-zoomed-image"
        />
      </div>
    </div>
  );
}

export default HistoryModal;
