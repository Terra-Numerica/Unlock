import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FREQ_MDP, CRYPTO_FREQ_SESSION_KEY } from "../../crypto/cryptoConstants";

export default function CryptoFreqAccess() {
  const [pwd, setPwd] = useState("");
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    if (pwd === FREQ_MDP) {
      sessionStorage.setItem(CRYPTO_FREQ_SESSION_KEY, "1");
      navigate("/crypto/frequences/outil");
      return;
    }
    setErr("Mot de passe incorrect");
  };

  return (
    <div className="crypto-panel" style={{ maxWidth: 480, margin: "0 auto" }}>
      <h1>Analyse fréquentielle</h1>
      <p className="crypto-muted">
        Connexion requise (même mot de passe que dans le scénario d’origine).
      </p>
      <form onSubmit={submit}>
        <div className="crypto-form-row">
          <label htmlFor="mdp">Mot de passe</label>
          <input
            id="mdp"
            type="password"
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
          Connexion
        </button>
      </form>
    </div>
  );
}
