import { getCardImage } from "../../utils/cardImages";

function ImageZoomOverlay({ imageSrc, alt = "Zoom", onClose }) {
  if (!imageSrc) return null;

  return (
    <div className="overlay-postit" onClick={onClose}>
      <div className="zoom-container" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>
          ×
        </button>
        <img src={imageSrc} alt={alt} className="zoomed-image" />
      </div>
    </div>
  );
}

export function HistoryZoomOverlay({ cardId, onClose }) {
  if (!cardId) return null;

  return (
    <ImageZoomOverlay
      imageSrc={getCardImage(`card${cardId}-front.png`)}
      alt={`Carte ${cardId}`}
      onClose={onClose}
    />
  );
}

export default ImageZoomOverlay;
