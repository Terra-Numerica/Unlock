import { useEffect, useMemo, useState } from "react";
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
    <div className="crypto-panel">
      <Link to="/crypto" className="crypto-close" aria-label="Fermer" title="Fermer">
        ×
      </Link>
      <h1>Outil d’analyse fréquentielle</h1>
      <p className="crypto-muted">
        Échangez des lettres dans le texte courant ; les pourcentages utilisent
        la longueur totale du texte (comme l’ancien Django).
      </p>

      <div className="crypto-freq-layout">
        <form className="crypto-freq-form" onSubmit={applySwap}>
          <h2 style={{ marginTop: 0, fontSize: "1.1rem" }}>Échanger</h2>
          <div className="letter-row">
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
          </div>
          <button type="submit" className="crypto-btn">
            Appliquer
          </button>
          <button
            type="button"
            className="crypto-btn"
            style={{ marginLeft: "0.5rem", background: "#3a4550" }}
            onClick={reset}
          >
            Réinitialiser
          </button>
        </form>

        <div className="crypto-freq-form">
          <h2 style={{ marginTop: 0, fontSize: "1.1rem" }}>
            Fréquences (texte)
          </h2>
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
          <h3
            className="crypto-muted"
            style={{ fontSize: "0.95rem", marginTop: "1rem" }}
          >
            Référence français
          </h3>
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

        <div className="crypto-texte">
          <h2 style={{ marginTop: 0, fontSize: "1.1rem" }}>Texte courant</h2>
          <p>{texte}</p>
          <hr
            style={{
              border: "none",
              borderTop: "1px solid rgba(255,255,255,0.1)",
              margin: "1.25rem 0",
            }}
          />
          <h2 style={{ fontSize: "1.1rem" }}>Texte original (référence)</h2>
          <p className="crypto-muted">{TEXTE_ORIGINAL}</p>
        </div>
      </div>
    </div>
  );
}
