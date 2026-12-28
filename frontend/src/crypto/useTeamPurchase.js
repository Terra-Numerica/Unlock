import { useEffect, useState } from "react";
import { ASK_PURCHASES, PURCHASES, isEmbedded } from "./computerMessages";

/** Has the team already paid for this, on this screen or a teammate's? The game knows (false on its own). */
export function useTeamPurchase(name) {
  const [paid, setPaid] = useState(false);

  useEffect(() => {
    if (!isEmbedded()) return undefined;
    const onMessage = (event) => {
      if (event.origin !== window.location.origin || event.data?.type !== PURCHASES) return;
      setPaid(event.data.names.includes(name));
    };
    window.addEventListener("message", onMessage);
    window.parent.postMessage(ASK_PURCHASES, window.location.origin);
    return () => window.removeEventListener("message", onMessage);
  }, [name]);

  return paid;
}
