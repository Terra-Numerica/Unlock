import { getFrenchFlag, getMarkers, isMalus } from "../../game/cardsMeta";
import FrenchFlag from "../FrenchFlag";
import { useGame } from "../../game/GameContext";
import { texts } from "../../i18n";

/**
 * Clickable markers of a card, from its metadata (assets-src/cards/cards.yml).
 * To be rendered inside the front face: positions are fractions of the artwork.
 * A marker shows the number of the card it opens, whatever that card is (a penalty card must not
 * look different), unless it is hidden (a number that is part of a puzzle). When the card's
 * requirements are not met the markers are locked, except those flagged `free`. A marker to a penalty
 * card that already struck is spent: it stays in place, dimmed and inert.
 */
function CardMarkers({ cardId }) {
  const { lang, openCard, openProp, lockFor, isSpent } = useGame();
  const g = texts(lang).game;
  const lock = lockFor(cardId);
  const flag = lang === "en" ? getFrenchFlag(cardId) : null;

  const markers = getMarkers(cardId).map((marker) => {
    const locked = lock.locked && !marker.free;
    const spent = !marker.prop && isMalus(marker.id) && isSpent(marker.id);
    const classes = ["marker"];
    const invisible = marker.hidden || marker.prop; // a prop is part of the picture: no number
    if (invisible) classes.push("marker--hidden");
    if (marker.w) classes.push("marker--area");
    if (locked) classes.push("marker--locked");
    if (spent) classes.push("marker--spent");

    return (
      <button
        key={marker.prop ?? marker.id}
        type="button"
        className={classes.join(" ")}
        style={{
          left: `${marker.x * 100}%`,
          top: `${marker.y * 100}%`,
          ...(marker.w && { width: `${marker.w * 100}%`, height: `${marker.h * 100}%` }),
        }}
        aria-label={invisible ? g.clickableArea : g.openCard.replace("{card}", marker.id)}
        aria-disabled={locked || spent || undefined}
        title={spent ? g.spent : undefined}
        onClick={(e) => {
          e.stopPropagation();
          if (locked || spent) return;
          if (marker.prop) openProp(marker.prop);
          else openCard(marker.id, cardId);
        }}
      >
        {invisible ? null : marker.id}
        {locked && lock.message && <span className="marker-tip">{lock.message}</span>}
      </button>
    );
  });

  return (
    <>
      {markers}
      {flag && (
        <FrenchFlag
          className="french-flag--card"
          style={{ left: `${flag.x * 100}%`, top: `${flag.y * 100}%` }}
        />
      )}
    </>
  );
}

export default CardMarkers;
