import { isMalus } from "../../game/cardsMeta";
import { useGame } from "../../game/GameContext";

/** Magnifier in the footer of a revealed card: shows its picture full screen. */
function CardZoomButton({ cardId }) {
  const { zoomCard } = useGame();
  if (isMalus(cardId)) return null; // no picture to enlarge

  return (
    <button
      type="button"
      className="btn-zoom-card"
      title="Agrandir la carte"
      aria-label="Agrandir la carte"
      onClick={(e) => {
        e.stopPropagation();
        zoomCard(cardId);
      }}
    ></button>
  );
}

export default CardZoomButton;
