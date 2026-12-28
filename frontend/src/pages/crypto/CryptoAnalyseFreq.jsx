import { useContext, useId, useMemo, useState } from "react";
import CryptoIcon from "./CryptoIcon";
import { Link } from "react-router-dom";
import {
  TEXTE_ORIGINAL,
  changeLettre,
  calculerFrequences,
  sortedRefFrequencies,
} from "../../crypto/cryptoConstants";
import { CryptoLangContext, useCryptoText } from "./cryptoText";
import FrenchFlag from "../../components/FrenchFlag";

export default function CryptoAnalyseFreq() {
  const { freq: t, close, instructions, percent } = useCryptoText();
  const lang = useContext(CryptoLangContext);
  const [texte, setTexte] = useState(TEXTE_ORIGINAL);
  const [letter, setLetter] = useState("");
  const [replacement, setReplacement] = useState("");
  const [showHelp, setShowHelp] = useState(false);
  const helpId = useId();

  const freqCalc = useMemo(() => calculerFrequences(texte), [texte]);
  const freqRef = useMemo(() => sortedRefFrequencies(), []);

  const applySwap = (e) => {
    e.preventDefault();
    const a = letter.trim().slice(0, 1);
    const b = replacement.trim().slice(0, 1);
    if (!a || !b) return;
    setTexte((prev) => changeLettre(prev, a, b));
    setLetter("");
    setReplacement("");
  };

  const reset = () => {
    setTexte(TEXTE_ORIGINAL);
    setLetter("");
    setReplacement("");
  };

  return (
    <div className="crypto-panel crypto-panel--wide">
      <Link to="/crypto" className="crypto-close" aria-label={close} title={close}>
        ×
      </Link>
      <button
        type="button"
        className="crypto-info-btn"
        aria-expanded={showHelp}
        aria-controls={helpId}
        aria-label={instructions}
        title={instructions}
        onClick={() => setShowHelp((v) => !v)}
      >
        i
      </button>
      <h1>
        {t.title} {lang === "en" && <FrenchFlag />}
      </h1>

      <div className="crypto-panel-body">

        {showHelp ? (
          <div id={helpId} className="crypto-help" role="region" aria-label={instructions}>
            <p>{t.helpIntro}</p>
            <ol>
              {t.helpSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <p>{t.helpOutro}</p>
          </div>
        ) : null}

        <div className="crypto-freq-layout">
          <div className="crypto-freq-form">
            <h2 className="crypto-freq-title">{t.frequencies}</h2>
            <div className="crypto-freq-cols">
              <div>
                <h3 className="crypto-freq-subtitle">{t.textColumn}</h3>
                <table className="crypto-freq-table">
                  <tbody>
                    {Object.entries(freqCalc).map(([lettre, pct]) => (
                      <tr key={lettre}>
                        <td>{lettre}</td>
                        <td>
                          {pct}
                          {percent}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div>
                <h3 className="crypto-freq-subtitle">{t.referenceColumn}</h3>
                <table className="crypto-freq-table">
                  <tbody>
                    {Object.entries(freqRef).map(([lettre, pct]) => (
                      <tr key={lettre}>
                        <td>{lettre}</td>
                        <td>
                          {pct}
                          {percent}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="crypto-freq-main">
            <div className="crypto-texte">
              <h2 className="crypto-freq-title">{t.original}</h2>
              <p className="crypto-muted">{TEXTE_ORIGINAL}</p>
            </div>

            <form className="crypto-freq-form crypto-freq-swap" onSubmit={applySwap}>
              <h2>{t.swap}</h2>
              <input
                type="text"
                maxLength={1}
                value={letter}
                onChange={(e) => setLetter(e.target.value)}
                placeholder="a"
                aria-label={t.sourceLetter}
              />
              <span className="crypto-muted">⇄</span>
              <input
                type="text"
                maxLength={1}
                value={replacement}
                onChange={(e) => setReplacement(e.target.value)}
                placeholder="e"
                aria-label={t.targetLetter}
              />
              <button type="submit" className="crypto-btn">
                <CryptoIcon className="crypto-btn-icon">
                  <path d="M4 12.5l5 5L20 6.5" />
                </CryptoIcon>
                {t.apply}
              </button>
              <button
                type="button"
                className="crypto-btn crypto-btn--secondary"
                onClick={reset}
              >
                <CryptoIcon className="crypto-btn-icon">
                  <path d="M4 12a8 8 0 1 0 2.7-6" />
                  <path d="M4 4v5h5" />
                </CryptoIcon>
                {t.reset}
              </button>
            </form>

            <div className="crypto-texte">
              <h2 className="crypto-freq-title">{t.current}</h2>
              <p>{texte}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
