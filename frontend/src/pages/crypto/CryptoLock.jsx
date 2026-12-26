import { useEffect, useState } from "react";
import { CRYPTO_PASSWORD, CRYPTO_UNLOCK_KEY } from "../../crypto/cryptoConstants";

const time = (d) => d.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
const date = (d) => d.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });

// Locked screen of the professor's computer: the password is on the post-it stuck on the frame.
export default function CryptoLock({ onUnlock }) {
  const [now, setNow] = useState(() => new Date());
  const [pwd, setPwd] = useState("");
  const [err, setErr] = useState("");

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(id);
  }, []);

  const submit = (e) => {
    e.preventDefault();
    if (pwd === CRYPTO_PASSWORD) {
      sessionStorage.setItem(CRYPTO_UNLOCK_KEY, "1");
      onUnlock();
      return;
    }
    setErr("Mot de passe incorrect");
  };

  return (
    <div className="crypto-lock">
      <h1 className="crypto-sr-only">Ordinateur du professeur : session verrouillée</h1>
      <div className="crypto-lock-clock">{time(now)}</div>
      <div className="crypto-lock-date">{date(now)}</div>
      <form className="crypto-lock-form" onSubmit={submit}>
        {/* fixed: the user name is only there for the look, it is not checked */}
        <div className="crypto-form-row">
          <label htmlFor="user">Utilisateur</label>
          <input id="user" type="text" value="lune" readOnly />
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
          Déverrouiller
        </button>
      </form>
    </div>
  );
}
