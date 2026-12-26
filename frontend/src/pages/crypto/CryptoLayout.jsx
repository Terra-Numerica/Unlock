import { useEffect, useRef, useState } from "react";
import { Outlet, NavLink, Link, useLocation, useNavigate } from "react-router-dom";
import bgImage from "../../assets/background.png";
import logoTerra from "../../assets/logo-terraNumerica.png";
import keyboardFr from "../../assets/laptop-keyboard.svg";
import keyboardEn from "../../assets/laptop-keyboard-en.svg";
import { readCryptoLanguage } from "../../utils/cryptoLang";
import { FREQ_MDP } from "../../crypto/cryptoConstants";
import CryptoIcon from "./CryptoIcon";
import { CRYPTO_ITEMS } from "./cryptoItems";
import "../../styles/CryptoShell.css";

const clockText = () =>
  new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });

// Clock of the task bar
function Clock() {
  const [text, setText] = useState(clockText);
  useEffect(() => {
    const id = setInterval(() => setText(clockText()), 15000);
    return () => clearInterval(id);
  }, []);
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
// A post-it stuck on the frame gives the password of the login screen of the frequency analysis.
export default function CryptoLayout() {
  const { pathname } = useLocation();
  const [off, powerOff] = usePowerOff();
  // AZERTY keyboard for the French version, QWERTY for the English one
  const [keyboardImg] = useState(() => (readCryptoLanguage() === "en" ? keyboardEn : keyboardFr));
  return (
    <div className={`crypto-shell${off ? " is-off" : ""}`} style={{ "--crypto-bg": `url(${bgImage})`, "--crypto-keys": `url(${keyboardImg})` }}>
      <header className="crypto-top-bar">
        <Link to="/" className="crypto-logo-link" aria-label="Terra Numerica">
          <img src={logoTerra} alt="Terra Numerica" className="crypto-logo" />
        </Link>
        <button type="button" className="crypto-exit" onClick={powerOff}>
          Éteindre l’ordinateur
        </button>
      </header>
      <div className="laptop">
        <div className="laptop-lid">
          <span className="laptop-camera" aria-hidden="true" />
          <div className="laptop-screen">
            <div className="crypto-titlebar" aria-hidden="true">
              <span className="crypto-titlebar-dots">
                <i />
                <i />
                <i />
              </span>
              <span className="crypto-titlebar-text">
                prof@bureau: ~{pathname.replace(/\/$/, "")}
                <span className="crypto-cursor" />
              </span>
            </div>
            <main className="crypto-main">
              <Outlet />
            </main>
            <nav className="crypto-taskbar" aria-label="Barre des tâches">
              <NavLink to="/crypto" end aria-label="Bureau" title="Bureau">
                <CryptoIcon className="crypto-task-icon">
                  <path d="M3 11l9-8 9 8" />
                  <path d="M5 10v10h5v-6h4v6h5V10" />
                </CryptoIcon>
              </NavLink>
              <span className="crypto-task-separator" aria-hidden="true" />
              {CRYPTO_ITEMS.map(({ to, label, icon }) => (
                <NavLink key={to} to={to} aria-label={label} title={label}>
                  <CryptoIcon className="crypto-task-icon">{icon}</CryptoIcon>
                </NavLink>
              ))}
              <Clock />
            </nav>
          </div>
          <div className="laptop-off" aria-hidden="true" />
          {pathname === "/crypto/frequences" && (
            <div className="crypto-postit" role="note">
              Mot de passe :
              <strong>{FREQ_MDP}</strong>
            </div>
          )}
        </div>
        <div className="laptop-deck">
          <div className="laptop-keys">
            <button
              type="button"
              className="laptop-power"
              onClick={powerOff}
              aria-label="Éteindre l’ordinateur"
              title="Éteindre l’ordinateur"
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
  );
}
