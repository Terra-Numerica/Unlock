import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Card from "./Card";
import MalusCard from "./MalusCard";
import MinimizedBar from "./MinimizedBar";
import { isMalus } from "../../game/cardsMeta";
import { cardKind } from "../../game/cardKinds";
import { layoutLines } from "../../game/boardLayout";
import { useGame } from "../../game/GameContext";
import { useDragAutoScroll } from "../../hooks/useDragAutoScroll";

/** Width of an element, followed as it is resized. */
function useWidth(ref, initial) {
  const [width, setWidth] = useState(initial);
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);
  return width;
}

/**
 * The desk: one row per scene, made of the scene and of the cards discovered after it, in the order
 * of discovery (see game/boardOrder.js). The scene is on the left, the first card next to it, and the
 * following cards overlap a little, like a hand of cards (see game/boardLayout.js: the overlap adapts
 * to the width of the window, and cards that would not fit go on another line). The card the player
 * clicks is brought to the front. A card that is not on the board (not revealed yet, reduced, or
 * removed by the game) is left out. A penalty card is not part of a row: it only stays for a few
 * seconds, so it is shown in the middle of the visible part of the page.
 */
function GameBoard({ minimizedCards, setMinimizedCards }) {
  const game = useGame();
  const scroll = useRef(null);
  const width = useWidth(scroll, 1400);
  useDragAutoScroll(scroll);

  const rows = [];
  const penalties = [];
  for (const id of game.sequence) {
    if (!game.isVisible(id) || game.isMinimized(id)) continue;
    if (isMalus(id)) {
      penalties.push(id);
      continue;
    }
    if (cardKind(id) === "scene" || rows.length === 0) rows.push([]);
    rows[rows.length - 1].push(id);
  }

  const renderCard = (id) => (isMalus(id) ? <MalusCard key={id} id={id} /> : <Card key={id} id={id} />);

  return (
    <div className="cards-scroll" ref={scroll}>
      <div className="cards-row">
        {rows.map((row) => {
          const withScene = cardKind(row[0]) === "scene";
          const scene = withScene ? row[0] : null;
          const clues = withScene ? row.slice(1) : row;
          let next = 0;
          const lines = layoutLines(clues.length, width, withScene);
          return (
            <div className="cards-section" key={row[0]}>
              {(lines.length ? lines : [{ count: 0, step: 0 }]).map((line, i) => {
                const cards = clues.slice(next, next + line.count);
                next += line.count;
                return (
                  <div
                    className={`cards-line${i > 0 && withScene ? " cards-line--indented" : ""}`}
                    key={i}
                    style={{ "--clue-step": `${line.step}px` }}
                  >
                    {i === 0 && scene !== null && renderCard(scene)}
                    {cards.map(renderCard)}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>

      {penalties.length > 0 &&
        createPortal(
          <div className="malus-layer">
            {penalties.map((id) => (
              <MalusCard key={id} id={id} />
            ))}
          </div>,
          document.body,
        )}

      <MinimizedBar
        minimizedCards={minimizedCards}
        onRestore={(id) => setMinimizedCards((prev) => prev.filter((c) => c !== id))}
      />
    </div>
  );
}

export default GameBoard;
