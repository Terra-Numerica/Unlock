import { Outlet, NavLink, Link, useLocation } from "react-router-dom";
import bgImage from "../../assets/background.png";
import logoTerra from "../../assets/logo-terraNumerica.png";
import keyboardImg from "../../assets/laptop-keyboard.svg";
import { FREQ_MDP } from "../../crypto/cryptoConstants";
import "../../styles/CryptoShell.css";

// The professor's computer: the pages of the tools are displayed inside the screen of a laptop.
// A post-it stuck on the frame gives the password of the login screen of the frequency analysis.
export default function CryptoLayout() {
  const { pathname } = useLocation();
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
            <nav className="crypto-nav" aria-label="Outils de cryptographie">
              <NavLink to="/crypto" end>
                Accueil
              </NavLink>
              <NavLink to="/crypto/enigma">Enigma</NavLink>
              <NavLink to="/crypto/frequences">Analyse fréquentielle</NavLink>
            </nav>
            <main className="crypto-main">
              <Outlet />
            </main>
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
