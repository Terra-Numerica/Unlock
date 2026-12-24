import { getMarkers } from "../../game/cardsMeta";
import { useGame } from "../../game/GameContext";

/**
 * Clickable markers of a card, from its metadata (assets-src/cards/cards.yml).
 * To be rendered inside the front face: positions are fractions of the artwork.
 * A marker shows the number of the card it opens, whatever that card is (a penalty card must not
 * look different), unless it is hidden (a number that is part of a puzzle). When the card's
 * requirements are not met the markers are locked, except those flagged `free`.
 */
function CardMarkers({ cardId }) {
  const { openCard, openProp, lockFor } = useGame();
  const lock = lockFor(cardId);

  return getMarkers(cardId).map((marker) => {
    const locked = lock.locked && !marker.free;
    const classes = ["marker"];
    const invisible = marker.hidden || marker.prop; // a prop is part of the picture: no number
    if (invisible) classes.push("marker--hidden");
    if (locked) classes.push("marker--locked");

    return (
      <button
        key={marker.prop ?? marker.id}
        type="button"
        className={classes.join(" ")}
        style={{ left: `${marker.x * 100}%`, top: `${marker.y * 100}%` }}
        aria-label={invisible ? "Zone cliquable" : `Ouvrir la carte ${marker.id}`}
        aria-disabled={locked || undefined}
        onClick={(e) => {
          e.stopPropagation();
          if (locked) return;
          if (marker.prop) openProp(marker.prop);
          else openCard(marker.id);
        }}
      >
        {invisible ? null : marker.id}
        {locked && lock.message && <span className="marker-tip">{lock.message}</span>}
      </button>
    );
  });
}

export default CardMarkers;
