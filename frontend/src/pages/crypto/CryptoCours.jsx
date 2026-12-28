import { useContext } from "react";
import { Link } from "react-router-dom";
import { TEXTE_ORIGINAL } from "../../crypto/cryptoConstants";
import { CryptoLangContext, useCryptoText } from "./cryptoText";
import FrenchFlag from "../../components/FrenchFlag";

export default function CryptoCours() {
  const t = useCryptoText();
  const lang = useContext(CryptoLangContext);
  return (
    <div className="crypto-panel crypto-panel--narrow">
      <h1>
        {t.items.cours} {lang === "en" && <FrenchFlag />}
      </h1>
      <Link to="/crypto" className="crypto-close" aria-label={t.close} title={t.close}>
        ×
      </Link>
      <div className="crypto-panel-body">
        {/* in the order of the resolution: the secret word tells how to read the content */}
        <div className="crypto-form-row">
          <label>{t.cours.secret}</label>
          <p className="crypto-value">bphsvbpzo</p>
          <p className="crypto-note">{t.cours.clue}</p>
        </div>
        <div className="crypto-form-row">
          <label>{t.cours.content}</label>
          <div className="crypto-texte">
            <p>{TEXTE_ORIGINAL}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
