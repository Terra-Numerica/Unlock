import { useEffect, useId, useMemo, useState } from "react";
import CryptoIcon from "./CryptoIcon";
import { Link, useNavigate } from "react-router-dom";
import {
  TEXTE_ORIGINAL,
  changeLettre,
  calculerFrequences,
  sortedRefFrequencies,
} from "../../crypto/cryptoConstants";
import { CRYPTO_FREQ_SESSION_KEY } from "../../crypto/cryptoConstants";

export default function CryptoAnalyseFreq() {
  const navigate = useNavigate();
  const [texte, setTexte] = useState(TEXTE_ORIGINAL);
  const [letter, setLetter] = useState("");
  const [replacement, setReplacement] = useState("");
  const [showHelp, setShowHelp] = useState(false);
  const helpId = useId();

  useEffect(() => {
    if (sessionStorage.getItem(CRYPTO_FREQ_SESSION_KEY) !== "1") {
      navigate("/crypto/frequences", { replace: true });
    }
  }, [navigate]);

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
      <Link to="/crypto" className="crypto-close" aria-label="Fermer" title="Fermer">
        ×
      </Link>
      <button
        type="button"
        className="crypto-info-btn"
        aria-expanded={showHelp}
        aria-controls={helpId}
        aria-label="Instructions"
        title="Instructions"
        onClick={() => setShowHelp((v) => !v)}
      >
        i
      </button>
      <h1>Outil d’analyse fréquentielle</h1>

      <div className="crypto-panel-body">

        {showHelp ? (
          <div id={helpId} className="crypto-help" role="region" aria-label="Instructions">
            <p>
              Dans une langue, certaines lettres reviennent bien plus souvent que d’autres. Si un texte a
              été chiffré en remplaçant chaque lettre par une autre, la lettre la plus fréquente du
              message chiffré correspond probablement à l’une des lettres les plus fréquentes de la langue.
            </p>
            <ol>
              <li>
                Comparez, dans « Fréquences », la colonne « Texte » avec la « Référence français » :
                les pourcentages sont calculés sur la longueur totale du texte.
              </li>
              <li>
                Saisissez deux lettres dans « Échanger » puis cliquez sur « Appliquer » : elles sont
                échangées partout dans le texte courant, et les fréquences se mettent à jour.
              </li>
              <li>
                Recommencez jusqu’à obtenir un texte qui a du sens. « Réinitialiser » revient au texte
                de départ.
              </li>
            </ol>
            <p>Le texte original, en haut, sert de point de repère.</p>
          </div>
        ) : null}

        <div className="crypto-freq-layout">
          <div className="crypto-freq-form">
            <h2 style={{ marginTop: 0, fontSize: "1.1rem" }}>Fréquences</h2>
            <div className="crypto-freq-cols">
              <div>
                <h3 className="crypto-freq-subtitle">Texte</h3>
                <table className="crypto-freq-table">
                  <tbody>
                    {Object.entries(freqCalc).map(([lettre, pct]) => (
                      <tr key={lettre}>
                        <td>{lettre}</td>
                        <td>{pct} %</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div>
                <h3 className="crypto-freq-subtitle">Référence français</h3>
                <table className="crypto-freq-table">
                  <tbody>
                    {Object.entries(freqRef).map(([lettre, pct]) => (
                      <tr key={lettre}>
                        <td>{lettre}</td>
                        <td>{pct} %</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="crypto-freq-main">
            <div className="crypto-texte">
              <h2 style={{ marginTop: 0, fontSize: "1.1rem" }}>Texte original (référence)</h2>
              <p className="crypto-muted">{TEXTE_ORIGINAL}</p>
            </div>

            <form className="crypto-freq-form crypto-freq-swap" onSubmit={applySwap}>
              <h2>Échanger</h2>
              <input
                type="text"
                maxLength={1}
                value={letter}
                onChange={(e) => setLetter(e.target.value)}
                placeholder="a"
                aria-label="Lettre source"
              />
              <span className="crypto-muted">⇄</span>
              <input
                type="text"
                maxLength={1}
                value={replacement}
                onChange={(e) => setReplacement(e.target.value)}
                placeholder="e"
                aria-label="Lettre cible"
              />
              <button type="submit" className="crypto-btn">
                <CryptoIcon className="crypto-btn-icon">
                  <path d="M4 12.5l5 5L20 6.5" />
                </CryptoIcon>
                Appliquer
              </button>
              <button
                type="button"
                className="crypto-btn"
                style={{ background: "#3a4550" }}
                onClick={reset}
              >
                <CryptoIcon className="crypto-btn-icon">
                  <path d="M4 12a8 8 0 1 0 2.7-6" />
                  <path d="M4 4v5h5" />
                </CryptoIcon>
                Réinitialiser
              </button>
            </form>

            <div className="crypto-texte">
              <h2 style={{ marginTop: 0, fontSize: "1.1rem" }}>Texte courant</h2>
              <p>{texte}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
