import { useCallback, useEffect, useRef, useState } from "react";
import Chronometre from "../Chronometre";
import {
  ANALYSIS_PASSWORD_PURCHASE,
  ASK_PURCHASES,
  BUY_ANALYSIS_PASSWORD,
  BUY_PASSWORD,
  COMPUTER_OFF,
  COMPUTER_PASSWORD_PURCHASE,
  PURCHASES,
  SHOW_DESKTOP,
} from "../../crypto/computerMessages";
import { publicUrl } from "../../utils/paths";
import { texts } from "../../i18n";
import "../../styles/ComputerScreen.css";

// The professor's computer, over the board. It is loaded at its first opening, then only hidden, so that the
// player finds it as it was left, on its desktop.
function ComputerScreen({ open, onClose, onBuyPassword, visitedCards, temps, lang }) {
  const g = texts(lang).game;
  const frame = useRef(null);
  const [loaded, setLoaded] = useState(false);
  if (open && !loaded) setLoaded(true);

  useEffect(() => {
    if (!open) return;
    frame.current?.contentWindow.postMessage(SHOW_DESKTOP, window.location.origin);
    frame.current?.focus();
  }, [open]);

  // what the team has paid for, told to the computer when it asks and at each new purchase
  const purchases = [COMPUTER_PASSWORD_PURCHASE, ANALYSIS_PASSWORD_PURCHASE]
    .filter((name) => visitedCards.includes(name))
    .join();
  const sendPurchases = useCallback(() => {
    const names = purchases ? purchases.split(",") : [];
    frame.current?.contentWindow.postMessage({ type: PURCHASES, names }, window.location.origin);
  }, [purchases]);
  useEffect(sendPurchases, [sendPurchases]);

  useEffect(() => {
    const onMessage = (event) => {
      if (event.origin !== window.location.origin) return;
      if (event.data === COMPUTER_OFF) onClose();
      if (event.data === ASK_PURCHASES) sendPurchases();
      if (event.data === BUY_PASSWORD) onBuyPassword(COMPUTER_PASSWORD_PURCHASE);
      if (event.data === BUY_ANALYSIS_PASSWORD) onBuyPassword(ANALYSIS_PASSWORD_PURCHASE);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [onClose, onBuyPassword, sendPurchases]);

  if (!loaded) return null;
  return (
    <div className={`computer-screen${open ? "" : " is-hidden"}`} role="dialog" aria-label={g.computer}>
      <div className="computer-screen-bar">
        <Chronometre time={temps} />
        <button type="button" className="hud-btn" onClick={onClose}>
          ← {g.backToGame}
        </button>
      </div>
      <iframe ref={frame} src={`${publicUrl("/crypto")}?lang=${lang}`} title={g.computer} />
    </div>
  );
}

export default ComputerScreen;
