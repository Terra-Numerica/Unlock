import { Outlet, NavLink } from "react-router-dom";
import "../../styles/CryptoShell.css";

export default function CryptoLayout() {
  return (
    <div className="crypto-shell">
      <nav className="crypto-nav">
        <NavLink to="/crypto" end>
          Accueil
        </NavLink>
        <NavLink to="/crypto/enigma">Enigma</NavLink>
        <NavLink to="/crypto/frequences">Analyse fréquentielle</NavLink>
        <NavLink to="/">Retour au jeu</NavLink>
      </nav>
      <main className="crypto-main">
        <Outlet />
      </main>
    </div>
  );
}
