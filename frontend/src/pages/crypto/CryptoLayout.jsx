import { useEffect, useRef, useState } from "react";
import { Outlet, NavLink, Link, useNavigate } from "react-router-dom";
import bgImage from "../../assets/background.webp";
import logoTerra from "../../assets/logo-terraNumerica.png";
import keyboardFr from "../../assets/laptop-keyboard.svg";
import keyboardEn from "../../assets/laptop-keyboard-en.svg";
import { readCryptoLanguage } from "../../utils/cryptoLang";
import { CRYPTO_PASSWORD, CRYPTO_UNLOCK_KEY } from "../../crypto/cryptoConstants";
import CryptoLock from "./CryptoLock";
import CryptoIcon from "./CryptoIcon";
import { CRYPTO_ITEMS } from "./cryptoItems";
import { CRYPTO_TEXTS, CryptoLangContext, useCryptoText } from "./cryptoText";
import "../../styles/CryptoShell.css";

const clockText = (locale) =>
  new Date().toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit" });

// Clock of the task bar
function Clock() {
  const { locale } = useCryptoText();
  const [text, setText] = useState(() => clockText(locale));
  useEffect(() => {
    const id = setInterval(() => setText(clockText(locale)), 15000);
    return () => clearInterval(id);
  }, [locale]);
  return <span className="crypto-clock">{text}</span>;
}

const SHUTDOWN_MS = 700; // duration of the screen fading out

// Turns the computer off: the screen fades out, then the tab is closed. A tab can only be closed by a script when
// it was opened by one (it is the case when the game opens it); otherwise the browser refuses, and we go back to
// the home page of the game in this same tab.
function usePowerOff() {
  const navigate = useNavigate();
  const [off, setOff] = useState(false);
  const timers = useRef([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const powerOff = () => {
    if (off) return;
    setOff(true);
    sessionStorage.removeItem(CRYPTO_UNLOCK_KEY); // the next start asks for the password again
    timers.current.push(
      setTimeout(() => {
        window.close();
        timers.current.push(setTimeout(() => navigate("/"), 300)); // still here: the tab was not closed
      }, SHUTDOWN_MS),
    );
  };
  return [off, powerOff];
}

// The professor's computer: the pages of the tools are displayed inside the screen of a laptop.
// The computer is locked at start: a post-it stuck on the frame gives the password of the session.
export default function CryptoLayout() {
  const [off, powerOff] = usePowerOff();
  const [unlocked, setUnlocked] = useState(() => sessionStorage.getItem(CRYPTO_UNLOCK_KEY) === "1");
  // language of the tab (?lang= in the address), kept for the pages through a context
  const [lang] = useState(readCryptoLanguage);
  const t = CRYPTO_TEXTS[lang];
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  // AZERTY keyboard for the French version, QWERTY for the English one
  const keyboardImg = lang === "en" ? keyboardEn : keyboardFr;
  return (
    <CryptoLangContext.Provider value={lang}>
    <div className={`crypto-shell${off ? " is-off" : ""}`} style={{ "--crypto-bg": `url(${bgImage})`, "--crypto-keys": `url(${keyboardImg})` }}>
      <header className="crypto-top-bar">
        <Link to="/" className="crypto-logo-link" aria-label="Terra Numerica">
          <img src={logoTerra} alt="Terra Numerica" className="crypto-logo" />
        </Link>
        <button type="button" className="crypto-exit" onClick={powerOff}>
          {t.shell.powerOff}
        </button>
      </header>
      <div className="laptop">
        <div className="laptop-lid">
          <span className="laptop-camera" aria-hidden="true" />
          <div className="laptop-screen">
            <main className="crypto-main">
              {unlocked ? <Outlet /> : <CryptoLock onUnlock={() => setUnlocked(true)} />}
            </main>
            {unlocked && (
              <nav className="crypto-taskbar" aria-label={t.shell.taskbar}>
                <NavLink to="/crypto" end aria-label={t.shell.desktop} title={t.shell.desktop}>
                  <CryptoIcon className="crypto-task-icon">
                    <path d="M3 11l9-8 9 8" />
                    <path d="M5 10v10h5v-6h4v6h5V10" />
                  </CryptoIcon>
                </NavLink>
                <span className="crypto-task-separator" aria-hidden="true" />
                {CRYPTO_ITEMS.map(({ to, id, icon }) => (
                  <NavLink key={to} to={to} aria-label={t.items[id]} title={t.items[id]}>
                    <CryptoIcon className="crypto-task-icon">{icon}</CryptoIcon>
                  </NavLink>
                ))}
                <Clock />
              </nav>
            )}
          </div>
          <div className="laptop-off" aria-hidden="true" />
          {!unlocked && (
            <div className="crypto-postit" role="note">
              {t.shell.postit}
              <strong>{CRYPTO_PASSWORD}</strong>
            </div>
          )}
        </div>
        <div className="laptop-deck">
          <div className="laptop-keys">
            <button
              type="button"
              className="laptop-power"
              onClick={powerOff}
              aria-label={t.shell.powerOff}
              title={t.shell.powerOff}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 3v8" />
                <path d="M6.3 6.8a8 8 0 1 0 11.4 0" />
              </svg>
              <i className="laptop-led" />
            </button>
          </div>
        </div>
        <div className="laptop-base" aria-hidden="true" />
      </div>
    </div>
    </CryptoLangContext.Provider>
  );
}
