import { Link } from "react-router-dom";
import { TEXTE_ORIGINAL } from "../../crypto/cryptoConstants";
import { useCryptoText } from "./cryptoText";

export default function CryptoCours() {
  const t = useCryptoText();
  return (
    <div className="crypto-panel crypto-panel--narrow">
      <h1>{t.items.cours}</h1>
      <Link to="/crypto" className="crypto-close" aria-label={t.close} title={t.close}>
        ×
      </Link>
      <div className="crypto-panel-body">
        <div className="crypto-form-row">
          <label>{t.cours.content}</label>
          <div className="crypto-texte">
            <p>{TEXTE_ORIGINAL}</p>
          </div>
        </div>
        <div className="crypto-form-row">
          <label>{t.cours.secret}</label>
          <p className="crypto-value">bphsvbpzo</p>
        </div>
      </div>
    </div>
  );
}
