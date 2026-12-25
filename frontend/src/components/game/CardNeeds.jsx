import { getNeeds } from "../../game/cardsMeta";
import { getCardDisplayId } from "../../utils/cardImages";
import { useGame } from "../../game/GameContext";

/** Cards needed to solve this one, as green pastilles in the header; once the card is owned the pastille becomes a button that shows it. */
function CardNeeds({ cardId }) {
  const { hasCard, focusCard } = useGame();
  const needs = getNeeds(cardId);
  if (needs.length === 0) return null;

  return (
    <div className="card-needs">
      {needs.map((id) => {
        const done = hasCard(id);
        const label = getCardDisplayId(id);
        if (!done) {
          return (
            <span
              key={id}
              className="need"
              title={`Vous avez besoin de la carte ${label} pour résoudre cette énigme`}
            >
              {label}
            </span>
          );
        }
        // A card the player has: the pastille leads to it
        return (
          <button
            key={id}
            type="button"
            className="need need--done"
            title={`Vous avez la carte ${label} : cliquer pour la montrer`}
            aria-label={`Montrer la carte ${label}`}
            onClick={(e) => {
              e.stopPropagation();
              focusCard(id, cardId);
            }}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}

export default CardNeeds;
