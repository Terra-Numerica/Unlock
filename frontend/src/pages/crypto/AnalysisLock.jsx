import { useState } from "react";
import { Link } from "react-router-dom";
import { ANALYSIS_PASSWORD, PASSWORD_CLUE_AFTER, PASSWORD_SALE_AFTER, isAnalysisPassword } from "../../crypto/cryptoConstants";
import { BUY_ANALYSIS_PASSWORD, ANALYSIS_PASSWORD_PURCHASE, isEmbedded } from "../../crypto/computerMessages";
import { useComputerState } from "../../crypto/computerSession";
import { useTeamPurchase } from "../../crypto/useTeamPurchase";
import { hintPenalty } from "../../game/cardsMeta";
import { useCryptoText } from "./cryptoText";

// The frequency analysis is locked: its password is the secret word of the course file, which only Enigma reads.
// The same way out as on the locked screen: a clue after some failures, then the password for a penalty.
export default function AnalysisLock({ onUnlock }) {
  const t = useCryptoText();
  const [pwd, setPwd] = useState("");
  const [err, setErr] = useState("");
  const [failures, setFailures] = useComputerState("analysis-failures", 0);
  const [bought, setBought] = useComputerState("analysis-bought", false);
  // paid by anybody of the team: shown, not sold again
  const paid = useTeamPurchase(ANALYSIS_PASSWORD_PURCHASE) || bought;

  const submit = (e) => {
    e.preventDefault();
    if (isAnalysisPassword(pwd)) {
      onUnlock();
      return;
    }
    setErr(t.analysisLock.wrongPassword);
    if (pwd.trim()) setFailures((count) => count + 1);
  };

  // the game takes the penalty off (the computer opened on its own has no game to do it)
  const buy = () => {
    window.parent.postMessage(BUY_ANALYSIS_PASSWORD, window.location.origin);
    setBought(true);
  };

  return (
    <div className="crypto-panel crypto-panel--narrow crypto-panel--gate">
      <Link to="/crypto" className="crypto-close" aria-label={t.close} title={t.close}>
        ×
      </Link>
      <h1>{t.freq.title}</h1>
      <div className="crypto-panel-body">
        <p>{t.analysisLock.locked}</p>
        <form className="crypto-gate-form" onSubmit={submit}>
          <div className="crypto-form-row">
            <label htmlFor="analysis-password">{t.lock.password}</label>
            <input
              id="analysis-password"
              type="text" /* masked by the style, not type="password": see CryptoLock.jsx */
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
          {failures >= PASSWORD_CLUE_AFTER && <p className="crypto-note">{t.analysisLock.clue}</p>}
          {paid && <p className="crypto-note">{t.lock.revealed.replace("{password}", ANALYSIS_PASSWORD)}</p>}
          {!paid && failures >= PASSWORD_SALE_AFTER && isEmbedded() && (
            <button type="button" className="crypto-btn crypto-btn--penalty" onClick={buy}>
              ⚠ {t.lock.buy.replace("{minutes}", hintPenalty())}
            </button>
          )}
        </form>
      </div>
    </div>
  );
}
