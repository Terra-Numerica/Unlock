import { useEffect, useRef, useState } from "react";
import Chronometre from "../Chronometre";
import { BUY_ANALYSIS_PASSWORD, BUY_PASSWORD, COMPUTER_OFF, SHOW_DESKTOP } from "../../crypto/computerMessages";
import { publicUrl } from "../../utils/paths";
import { texts } from "../../i18n";
import "../../styles/ComputerScreen.css";

// The professor's computer, over the board. It is loaded at its first opening, then only hidden, so that the
// player finds it as it was left, on its desktop.
function ComputerScreen({ open, onClose, onBuyPassword, temps, lang }) {
  const g = texts(lang).game;
  const frame = useRef(null);
  const [loaded, setLoaded] = useState(false);
  if (open && !loaded) setLoaded(true);

  useEffect(() => {
    if (!open) return;
    frame.current?.contentWindow.postMessage(SHOW_DESKTOP, window.location.origin);
    frame.current?.focus();
  }, [open]);

  useEffect(() => {
    const onMessage = (event) => {
      if (event.origin !== window.location.origin) return;
      if (event.data === COMPUTER_OFF) onClose();
      // the name under which the team pays each password once
      if (event.data === BUY_PASSWORD) onBuyPassword("computer-password");
      if (event.data === BUY_ANALYSIS_PASSWORD) onBuyPassword("analysis-password");
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [onClose, onBuyPassword]);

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
