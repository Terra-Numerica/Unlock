import Card from "./Card";
import MalusCard from "./MalusCard";
import MinimizedBar from "./MinimizedBar";
import { CARD_IDS } from "../../game/cardRegistry";
import { isMalus } from "../../game/cardsMeta";

/**
 * The desk: one grid with every card of the game. A card that is not on the board (not revealed yet,
 * reduced, or removed by the game) renders nothing; the grid order is the number of the card (CSS
 * `order`, see cardOrder in game/cardKinds.js), not the order of this list.
 */
function GameBoard({ minimizedCards, setMinimizedCards }) {
  return (
    <div className="cards-scroll">
      <div className="cards-row">
        {CARD_IDS.map((id) =>
          isMalus(id) ? <MalusCard key={id} id={id} /> : <Card key={id} id={id} />,
        )}
      </div>

      <MinimizedBar
        minimizedCards={minimizedCards}
        onRestore={(id) => setMinimizedCards((prev) => prev.filter((c) => c !== id))}
      />
    </div>
  );
}

export default GameBoard;
