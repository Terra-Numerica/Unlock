import { useState } from "react";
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

  const selectOptions = (
    <>
      <option value="">-- Choisissez une option --</option>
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
      <h1>Machine Enigma</h1>
      <p className="crypto-muted">
        Trois rotors de 26 lettres distinctes chacun, réflecteur fixe, puis
        texte à traiter.
      </p>

      <form onSubmit={handleSubmit}>
        <div className="crypto-form-row">
          <label htmlFor="r1">1er rotor</label>
          <select
            id="r1"
            value={rotor1}
            onChange={(e) => setRotor1(e.target.value)}
            required
          >
            {selectOptions}
          </select>
        </div>
        <div className="crypto-form-row">
          <label htmlFor="r2">2e rotor</label>
          <select
            id="r2"
            value={rotor2}
            onChange={(e) => setRotor2(e.target.value)}
            required
          >
            {selectOptions}
          </select>
        </div>
        <div className="crypto-form-row">
          <label htmlFor="r3">3e rotor</label>
          <select
            id="r3"
            value={rotor3}
            onChange={(e) => setRotor3(e.target.value)}
            required
          >
            {selectOptions}
          </select>
        </div>
        <div className="crypto-form-row">
          <label>Réflecteur</label>
          <input type="text" value={DEFAULT_REFLECTOR} readOnly />
        </div>
        <div className="crypto-form-row">
          <label htmlFor="tx">Texte</label>
          <input
            id="tx"
            type="text"
            value={texte}
            onChange={(e) => setTexte(e.target.value)}
            placeholder="Texte à déchiffrer"
            autoComplete="off"
          />
        </div>
        {error ? <div className="crypto-alert">{error}</div> : null}
        <button type="submit" className="crypto-btn" disabled={loading}>
          {loading ? "Calcul…" : "Soumettre"}
        </button>
      </form>

      {invalidRotors ? (
        <div className="crypto-alert" style={{ marginTop: "1rem" }}>
          Chaque rotor doit contenir exactement les 26 lettres de l’alphabet,
          sans doublon. Corrigez votre sélection.
        </div>
      ) : null}

      {decoded != null && !invalidRotors ? (
        <div className="crypto-result-block">
          <h2>Résultat</h2>
          <p className="crypto-muted">Message traité :</p>
          <code>{decoded}</code>
        </div>
      ) : null}
    </div>
  );
}
