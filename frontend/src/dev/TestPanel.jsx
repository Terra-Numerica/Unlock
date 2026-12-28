import { useState } from "react";
import { CARD_IDS } from "../game/cardRegistry";
import "./TestPanel.css";

// Tools of the test mode (see testMode.js): stop the chronometer and put any card on the board, face down, so
// that a part of the game can be tried without playing what comes before. In French only: it is not part of the game.
function TestPanel({ paused, onPause, onAddCard }) {
  const [numbers, setNumbers] = useState("");
  const [unknown, setUnknown] = useState("");

  const addCards = (event) => {
    event.preventDefault();
    const missing = [];
    for (const number of numbers.split(/[\s,;]+/).filter(Boolean)) {
      const id = CARD_IDS.find((cardId) => String(cardId) === number);
      if (id === undefined) missing.push(number);
      else onAddCard(id);
    }
    setUnknown(missing.join(", "));
    setNumbers("");
  };

  return (
    <form className="test-panel" onSubmit={addCards}>
      <strong>Mode test</strong>
      <label>
        <input type="checkbox" checked={paused} onChange={(e) => onPause(e.target.checked)} /> Chrono arrêté
      </label>
      <input
        type="text"
        value={numbers}
        onChange={(e) => setNumbers(e.target.value)}
        placeholder="Cartes, ex. : 22 17 18"
        aria-label="Numéros des cartes à ajouter"
      />
      <button type="submit">Ajouter</button>
      {unknown && <span>Inconnues : {unknown}</span>}
    </form>
  );
}

export default TestPanel;
