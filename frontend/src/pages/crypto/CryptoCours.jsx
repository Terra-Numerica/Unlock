import { Link } from "react-router-dom";
import { TEXTE_ORIGINAL } from "../../crypto/cryptoConstants";

export default function CryptoCours() {
  return (
    <div className="crypto-panel crypto-panel--narrow">
      <h1>cours_crypto.txt</h1>
      <Link to="/crypto" className="crypto-close" aria-label="Fermer" title="Fermer">
        ×
      </Link>
      <div className="crypto-panel-body">
        <div className="crypto-form-row">
          <label>Contenu</label>
          <div className="crypto-texte">
            <p>{TEXTE_ORIGINAL}</p>
          </div>
        </div>
        <div className="crypto-form-row">
          <label>Mot secret</label>
          <p className="crypto-value">bphsvbpzo</p>
        </div>
      </div>
    </div>
  );
}
