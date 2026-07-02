import { Link } from "react-router-dom";
import { TEXTE_ORIGINAL } from "../../crypto/cryptoConstants";

export default function CryptoCorrige() {
  return (
    <div className="crypto-panel">
      <h1>corrige_ds.txt</h1>
      <Link to="/crypto" className="crypto-btn" style={{ textDecoration: "none", display: "inline-block", marginBottom: "1rem" }}>
        ← Retour
      </Link>
      <div className="crypto-form-row">
        <label>Contenu</label>
        <div className="crypto-texte">
          <p>{TEXTE_ORIGINAL}</p>
        </div>
      </div>
      <div className="crypto-form-row">
        <label>Mot secret</label>
        <p style={{ fontFamily: "ui-monospace, monospace", fontSize: "1.1rem" }}>
          bphsvbpzo
        </p>
      </div>
    </div>
  );
}
