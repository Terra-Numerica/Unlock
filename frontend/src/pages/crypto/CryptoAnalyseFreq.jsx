import { useContext, useId, useMemo, useRef, useState } from "react";
import CryptoIcon from "./CryptoIcon";
import { Link } from "react-router-dom";
import {
  TEXTE_ORIGINAL,
  applySwap,
  calculerFrequences,
  sortedRefFrequencies,
} from "../../crypto/cryptoConstants";
import { CryptoLangContext, useCryptoText } from "./cryptoText";
import { useComputerState } from "../../crypto/computerSession";
import FrenchFlag from "../../components/FrenchFlag";
import AnalysisLock from "./AnalysisLock";

const START = { text: TEXTE_ORIGINAL, placed: [], moved: null };

// The text with the placed letters in colour
const marked = (text, placed) =>
  [...text].map((char, i) =>
    placed.includes(char.toLowerCase()) ? (
      <mark key={i} className="crypto-placed">
        {char}
      </mark>
    ) : (
      char
    ),
  );

export default function CryptoAnalyseFreq() {
  const [open, setOpen] = useComputerState("analysis-open", false);
  return open ? <AnalysisTool /> : <AnalysisLock onUnlock={() => setOpen(true)} />;
}

function AnalysisTool() {
  const { freq: t, close, instructions, percent } = useCryptoText();
  const lang = useContext(CryptoLangContext);
  // the current text, the letters the player has placed, and the one the last exchange undid
  const [{ text: texte, placed, moved }, setState] = useComputerState("frequences", START);
  const [letter, setLetter] = useState("");
  const [replacement, setReplacement] = useState("");
  const [showHelp, setShowHelp] = useState(false);
  const helpId = useId();
  const letterInput = useRef(null);

  const freqCalc = useMemo(() => calculerFrequences(texte), [texte]);
  const freqRef = useMemo(() => sortedRefFrequencies(), []);

  const swap = (e) => {
    e.preventDefault();
    if (!/^[a-z]$/i.test(letter) || !/^[a-z]$/i.test(replacement)) return;
    setState((prev) => applySwap(prev, letter, replacement));
    setLetter("");
    setReplacement("");
    letterInput.current.focus(); // ready for the next exchange, all from the keyboard
  };

  const reset = () => {
    setState(START);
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
                      <tr key={lettre} className={placed.includes(lettre) ? "crypto-placed-row" : undefined}>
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
              <h2 className="crypto-freq-title">{t.current}</h2>
              <p>{marked(texte, placed)}</p>
              {/* always there, shown once a letter is placed: what is below does not move */}
              <p className={`crypto-muted crypto-placed-legend${placed.length ? "" : " is-hidden"}`}>{t.placedLegend}</p>
            </div>

            <form className="crypto-freq-form crypto-freq-swap" onSubmit={swap}>
              <h2>{t.swap}</h2>
              <input
                ref={letterInput}
                type="text"
                maxLength={1}
                value={letter}
                onChange={(e) => setLetter(e.target.value)}
                placeholder="a"
                aria-label={t.sourceLetter}
              />
              <span className="crypto-muted">{t.by}</span>
              <input
                type="text"
                maxLength={1}
                value={replacement}
                onChange={(e) => setReplacement(e.target.value)}
                placeholder="e"
                aria-label={t.targetLetter}
              />
              {/* together: they never go on two different lines */}
              <div className="crypto-freq-buttons">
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
              </div>
            </form>

            <div role="status">
              {moved && (
                <div className="crypto-alert">
                  {t.moved.replace("{letter}", moved.letter).replace("{to}", moved.to)}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
