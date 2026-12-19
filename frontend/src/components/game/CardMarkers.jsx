import { getMarkers } from "../../game/cardsMeta";

/**
 * Clickable markers of a card, from its metadata (assets-src/cards/cards.yml).
 * To be rendered inside the front face: positions are fractions of the artwork.
 * A marker shows the number of the card it opens, unless it is hidden (part of a puzzle).
 */
function CardMarkers({ cardId, onOpen }) {
  return getMarkers(cardId).map((marker) => (
    <button
      key={marker.id}
      type="button"
      className={`marker marker--${marker.type}${marker.hidden ? " marker--hidden" : ""}`}
      style={{ left: `${marker.x * 100}%`, top: `${marker.y * 100}%` }}
      title={marker.hidden ? undefined : `Carte ${marker.id}`}
      aria-label={marker.hidden ? "Zone cliquable" : `Ouvrir la carte ${marker.id}`}
      onClick={(e) => {
        e.stopPropagation();
        onOpen(marker.id);
      }}
    >
      {marker.hidden ? null : marker.id}
    </button>
  ));
}

export default CardMarkers;
