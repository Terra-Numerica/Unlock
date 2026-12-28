import { useEffect, useState } from "react";
import {
  CRYPTO_PASSWORD,
  CRYPTO_UNLOCK_KEY,
  PASSWORD_CLUE_AFTER,
  PASSWORD_SALE_AFTER,
  isComputerPassword,
} from "../../crypto/cryptoConstants";
import { BUY_PASSWORD, COMPUTER_PASSWORD_PURCHASE, isEmbedded } from "../../crypto/computerMessages";
import { useComputerState } from "../../crypto/computerSession";
import { useTeamPurchase } from "../../crypto/useTeamPurchase";
import { hintPenalty } from "../../game/cardsMeta";
import { useCryptoText } from "./cryptoText";

const time = (d, locale) => d.toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit" });
const date = (d, locale) => d.toLocaleDateString(locale, { weekday: "long", day: "numeric", month: "long" });

// Locked screen of the professor's computer: the post-it stuck on the frame gives the password as a riddle. A
// player who fails gets a clue, then may have the password for a penalty: the game cannot be finished without it.
export default function CryptoLock({ onUnlock }) {
  const t = useCryptoText();
  const [now, setNow] = useState(() => new Date());
  const [pwd, setPwd] = useState("");
  const [err, setErr] = useState("");
  const [failures, setFailures] = useComputerState("lock-failures", 0);
  const [bought, setBought] = useComputerState("lock-bought", false);
  // paid by anybody of the team: shown, not sold again
  const paid = useTeamPurchase(COMPUTER_PASSWORD_PURCHASE) || bought;

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(id);
  }, []);

  const submit = (e) => {
    e.preventDefault();
    if (isComputerPassword(pwd)) {
      sessionStorage.setItem(CRYPTO_UNLOCK_KEY, "1");
      onUnlock();
      return;
    }
    setErr(t.lock.wrongPassword);
    if (pwd.trim()) setFailures((count) => count + 1);
  };

  // the game takes the penalty off (the computer opened on its own has no game to do it)
  const buy = () => {
    window.parent.postMessage(BUY_PASSWORD, window.location.origin);
    setBought(true);
  };

  return (
    <div className="crypto-lock">
      <h1 className="crypto-sr-only">{t.lock.heading}</h1>
      <div className="crypto-lock-clock">{time(now, t.locale)}</div>
      <div className="crypto-lock-date">{date(now, t.locale)}</div>
      <form className="crypto-lock-form" onSubmit={submit}>
        {/* fixed: the user name is only there for the look, it is not checked */}
        <div className="crypto-form-row">
          <label htmlFor="user">{t.lock.user}</label>
          <input id="user" type="text" value="lune" readOnly />
        </div>
        <div className="crypto-form-row">
          <label htmlFor="mdp">{t.lock.password}</label>
          {/* Not type="password": it is a password of the game, printed on the screen. A browser would offer to
              save it, or warn that it is known from data leaks, with a window which holds the keyboard. */}
          <input
            id="mdp"
            type="text"
            className="crypto-secret"
            spellCheck={false}
            value={pwd}
            onChange={(e) => {
              setPwd(e.target.value);
              setErr("");
            }}
            autoFocus
            autoComplete="off"
          />
        </div>
        {err ? <div className="crypto-alert">{err}</div> : null}
        <button type="submit" className="crypto-btn">
          {t.lock.unlock}
        </button>
        {failures >= PASSWORD_CLUE_AFTER && <p className="crypto-lock-clue">{t.lock.clue}</p>}
        {paid && <p className="crypto-lock-clue">{t.lock.revealed.replace("{password}", CRYPTO_PASSWORD)}</p>}
        {!paid && failures >= PASSWORD_SALE_AFTER && isEmbedded() && (
          <button type="button" className="crypto-btn crypto-btn--penalty" onClick={buy}>
            ⚠ {t.lock.buy.replace("{minutes}", hintPenalty())}
          </button>
        )}
      </form>
    </div>
  );
}
