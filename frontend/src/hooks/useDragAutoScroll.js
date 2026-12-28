import { useEffect } from "react";

const EDGE_PX = 110; // distance from the top or bottom of the area where it starts to scroll
const MAX_PX = 24; // scrolled per `dragover`, which the browser repeats while the pointer stays there

/**
 * While a card is dragged, scroll the area of `ref` when the pointer comes near its top or bottom (or goes past
 * them, over the header): the browser does not do it for a scrolling area inside the page, and the card to drop
 * it on may be out of sight.
 */
export function useDragAutoScroll(ref) {
  useEffect(() => {
    const onDragOver = (event) => {
      const area = ref.current;
      if (!area || !event.dataTransfer?.types.includes("cardid")) return;
      const { top, bottom } = area.getBoundingClientRect();
      const up = top + EDGE_PX - event.clientY;
      const down = event.clientY - (bottom - EDGE_PX);
      // the closer to the edge, the faster
      if (up > 0) area.scrollTop -= Math.ceil(MAX_PX * Math.min(up / EDGE_PX, 1));
      else if (down > 0) area.scrollTop += Math.ceil(MAX_PX * Math.min(down / EDGE_PX, 1));
    };
    document.addEventListener("dragover", onDragOver);
    return () => document.removeEventListener("dragover", onDragOver);
  }, [ref]);
}
