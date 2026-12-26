import { useEffect, useState } from "react";
import { CRYPTO_PASSWORD, CRYPTO_UNLOCK_KEY } from "../../crypto/cryptoConstants";
import { useCryptoText } from "./cryptoText";

const time = (d, locale) => d.toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit" });
const date = (d, locale) => d.toLocaleDateString(locale, { weekday: "long", day: "numeric", month: "long" });

// Locked screen of the professor's computer: the password is on the post-it stuck on the frame.
export default function CryptoLock({ onUnlock }) {
  const t = useCryptoText();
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
    setErr(t.lock.wrongPassword);
  };

  return (
    <div className="crypto-lock">
      <h1 className="crypto-sr-only">{t.lock.heading}</h1>
      <div className="crypto-lock-clock">{time(now, t.locale)}</div>
      <div className="crypto-lock-date">{date(now, t.locale)}</div>
      <form className="crypto-lock-form" onSubmit={submit}>
        {/* fixed: the user name is only there for the look, it is not checked */}
        <div className="crypto-form-row">
          <label htmlFor="user">{t.lock.user}</label>
          <input id="user" type="text" value="lune" readOnly />
        </div>
        <div className="crypto-form-row">
          <label htmlFor="mdp">{t.lock.password}</label>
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
          {t.lock.unlock}
        </button>
      </form>
    </div>
  );
}
