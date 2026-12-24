import { getNeeds } from "../../game/cardsMeta";
import { getCardDisplayId } from "../../utils/cardImages";
import { useGame } from "../../game/GameContext";

/** Cards needed to solve this one, as green pastilles in the header (done once the card is owned). */
function CardNeeds({ cardId }) {
  const { hasCard } = useGame();
  const needs = getNeeds(cardId);
  if (needs.length === 0) return null;

  return (
    <div className="card-needs">
      {needs.map((id) => {
        const done = hasCard(id);
        const label = getCardDisplayId(id);
        return (
          <span
            key={id}
            className={`need${done ? " need--done" : ""}`}
            title={
              done
                ? `Vous avez la carte ${label}`
                : `Vous avez besoin de la carte ${label} pour résoudre cette énigme`
            }
          >
            {label}
          </span>
        );
      })}
    </div>
  );
}

export default CardNeeds;
