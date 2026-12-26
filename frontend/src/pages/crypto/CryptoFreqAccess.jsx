import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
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
    <div className="crypto-panel crypto-panel--narrow">
      <Link to="/crypto" className="crypto-close" aria-label="Fermer" title="Fermer">
        ×
      </Link>
      <h1>Analyse fréquentielle</h1>
      <form onSubmit={submit}>
        {/* fixed: the user name is only there for the look, it is not checked */}
        <div className="crypto-form-row">
          <label htmlFor="user">Utilisateur</label>
          <input
            id="user"
            type="text"
            value="lune"
            readOnly
          />
        </div>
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
