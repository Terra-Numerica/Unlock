import { isMalus } from "../../game/cardsMeta";
import { useGame } from "../../game/GameContext";
import { texts } from "../../i18n";

/** Magnifier in the footer of a revealed card: shows its picture full screen. */
function CardZoomButton({ cardId }) {
  const { lang, zoomCard } = useGame();
  const g = texts(lang).game;
  if (isMalus(cardId)) return null; // no picture to enlarge

  return (
    <button
      type="button"
      className="btn-zoom-card"
      title={g.enlargeCard}
      aria-label={g.enlargeCard}
      onClick={(e) => {
        e.stopPropagation();
        zoomCard(cardId);
      }}
    ></button>
  );
}

export default CardZoomButton;
