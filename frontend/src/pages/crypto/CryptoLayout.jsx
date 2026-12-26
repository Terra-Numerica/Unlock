import { Outlet, NavLink, Link } from "react-router-dom";
import bgImage from "../../assets/background.png";
import logoTerra from "../../assets/logo-terraNumerica.png";
import "../../styles/CryptoShell.css";

export default function CryptoLayout() {
  return (
    <div className="crypto-shell" style={{ "--crypto-bg": `url(${bgImage})` }}>
      <header className="crypto-top-bar">
        <Link to="/" className="crypto-logo-link" aria-label="Terra Numerica">
          <img src={logoTerra} alt="Terra Numerica" className="crypto-logo" />
        </Link>
        <nav className="crypto-nav" aria-label="Outils de cryptographie">
          <NavLink to="/crypto" end>
            Accueil
          </NavLink>
          <NavLink to="/crypto/enigma">Enigma</NavLink>
          <NavLink to="/crypto/frequences">Analyse fréquentielle</NavLink>
          <span className="crypto-nav-separator" aria-hidden="true" />
          <NavLink to="/">Retour au jeu</NavLink>
        </nav>
      </header>
      <main className="crypto-main">
        <Outlet />
      </main>
    </div>
  );
}
