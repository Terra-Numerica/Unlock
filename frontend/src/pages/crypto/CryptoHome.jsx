import { Link } from "react-router-dom";

export default function CryptoHome() {
  return (
    <div className="crypto-panel">
      <h1>Station de décryptage</h1>
      <p className="crypto-muted">
        Outils intégrés au jeu — même style que l’escape game, sans service
        séparé.
      </p>
      <div className="crypto-grid-icons">
        <Link to="/crypto/corrige" className="crypto-icon-card">
          <span>📄</span>
          <span>corrige_ds.txt</span>
        </Link>
        <Link to="/crypto/frequences" className="crypto-icon-card">
          <span>📊</span>
          <span>Analyse fréquentielle</span>
        </Link>
        <Link to="/crypto/enigma" className="crypto-icon-card">
          <span>🔑</span>
          <span>Enigma</span>
        </Link>
      </div>
    </div>
  );
}
