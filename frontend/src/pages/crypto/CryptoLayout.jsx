import { useEffect, useState } from "react";
import { Outlet, NavLink, Link, useLocation } from "react-router-dom";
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

// The professor's computer: the pages of the tools are displayed inside the screen of a laptop.
// A post-it stuck on the frame gives the password of the login screen of the frequency analysis.
export default function CryptoLayout() {
  const { pathname } = useLocation();
  // AZERTY keyboard for the French version, QWERTY for the English one
  const [keyboardImg] = useState(() => (readCryptoLanguage() === "en" ? keyboardEn : keyboardFr));
  return (
    <div className="crypto-shell" style={{ "--crypto-bg": `url(${bgImage})`, "--crypto-keys": `url(${keyboardImg})` }}>
      <header className="crypto-top-bar">
        <Link to="/" className="crypto-logo-link" aria-label="Terra Numerica">
          <img src={logoTerra} alt="Terra Numerica" className="crypto-logo" />
        </Link>
        <Link to="/" className="crypto-exit">
          Retour au jeu
        </Link>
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
          {pathname === "/crypto/frequences" && (
            <div className="crypto-postit" role="note">
              Mot de passe :
              <strong>{FREQ_MDP}</strong>
            </div>
          )}
        </div>
        <div className="laptop-deck" aria-hidden="true">
          <div className="laptop-keys" />
        </div>
        <div className="laptop-base" aria-hidden="true" />
      </div>
    </div>
  );
}
