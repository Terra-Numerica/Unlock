import { useId, useState } from "react";
import { Link } from "react-router-dom";
import { ROTOR_OPTIONS, DEFAULT_REFLECTOR } from "./enigmaOptions";
import { apiUrl } from "../../utils/paths";

export default function CryptoEnigma() {
  const [rotor1, setRotor1] = useState("");
  const [rotor2, setRotor2] = useState("");
  const [rotor3, setRotor3] = useState("");
  const [texte, setTexte] = useState("");
  const [loading, setLoading] = useState(false);
  const [decoded, setDecoded] = useState(null);
  const [invalidRotors, setInvalidRotors] = useState(false);
  const [error, setError] = useState("");
  const [showHelp, setShowHelp] = useState(false);
  const helpId = useId();

  const selectOptions = (
    <>
      <option value="">-- Choisissez une valeur --</option>
      {ROTOR_OPTIONS.map((v) => (
        <option key={v} value={v}>
          {v}
        </option>
      ))}
    </>
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setDecoded(null);
    setInvalidRotors(false);
    try {
      const res = await fetch(apiUrl("/api/crypto/enigma"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rotor1,
          rotor2,
          rotor3,
          reflector: DEFAULT_REFLECTOR,
          texte,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Erreur serveur");
        return;
      }
      setInvalidRotors(Boolean(data.invalidRotors));
      setDecoded(data.decoded_message ?? null);
    } catch {
      setError("Impossible de contacter le serveur.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="crypto-panel crypto-panel--narrow">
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
      <h1>Machine Enigma</h1>

      <div className="crypto-panel-body">

        {showHelp ? (
          <div id={helpId} className="crypto-help" role="region" aria-label="Instructions">
            <p>
              Enigma est une machine à chiffrer utilisée pendant la Seconde Guerre mondiale. Chaque
              lettre traverse trois rotors, un réflecteur, puis de nouveau les trois rotors. Les
              rotors sont réglés sur leur position de départ.
            </p>
            <ol>
              <li>
                Choisissez le câblage de chacun des trois rotors dans les listes : un câblage est un
                alphabet mélangé de 26 lettres, sans doublon.
              </li>
              <li>Le réflecteur est fixe, vous n'avez rien à régler.</li>
              <li>
                Saisissez le texte à traiter puis validez : la machine affiche le message obtenu.
              </li>
            </ol>
            <p>
              Si le résultat n'a pas de sens, vérifiez le choix et l'ordre des rotors : le moindre
              échange donne un message illisible.
            </p>
          </div>
        ) : null}

        <form onSubmit={handleSubmit}>
          <div className="crypto-enigma-grid">
            <div className="crypto-form-row">
              <label htmlFor="r1">1er rotor</label>
              <select id="r1" value={rotor1} onChange={(e) => setRotor1(e.target.value)} required>
                {selectOptions}
              </select>
            </div>
            <div className="crypto-form-row">
              <label htmlFor="r2">2e rotor</label>
              <select id="r2" value={rotor2} onChange={(e) => setRotor2(e.target.value)} required>
                {selectOptions}
              </select>
            </div>
            <div className="crypto-form-row">
              <label htmlFor="r3">3e rotor</label>
              <select id="r3" value={rotor3} onChange={(e) => setRotor3(e.target.value)} required>
                {selectOptions}
              </select>
            </div>
            <div className="crypto-form-row">
              <label htmlFor="rf">Réflecteur</label>
              <input id="rf" type="text" value={DEFAULT_REFLECTOR} readOnly />
            </div>
          </div>
          <div className="crypto-form-row">
            <label htmlFor="tx">Texte</label>
            <div className="crypto-inline">
              <input
                id="tx"
                type="text"
                value={texte}
                onChange={(e) => setTexte(e.target.value)}
                placeholder="Texte à déchiffrer"
                autoComplete="off"
              />
              <button type="submit" className="crypto-btn" disabled={loading}>
                {loading ? "Calcul…" : "Soumettre"}
              </button>
            </div>
          </div>
          {error ? <div className="crypto-alert">{error}</div> : null}
        </form>

        {invalidRotors ? (
          <div className="crypto-alert">
            Chaque rotor doit contenir exactement les 26 lettres de l’alphabet, sans doublon.
            Corrigez votre sélection.
          </div>
        ) : null}

        {decoded != null && !invalidRotors ? (
          <div className="crypto-result-block">
            <span className="crypto-result-label">Message traité</span>
            <code>{decoded}</code>
          </div>
        ) : null}
      </div>
    </div>
  );
}
