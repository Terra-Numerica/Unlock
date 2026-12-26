import { Link } from "react-router-dom";
import logoTerra from "../../assets/logo-terraNumerica.png";
import CryptoIcon from "./CryptoIcon";
import { CRYPTO_ITEMS } from "./cryptoItems";
import { useCryptoText } from "./cryptoText";

// The desktop of the professor's computer: the programs are icons in columns from the top left.
export default function CryptoHome() {
  const t = useCryptoText();
  return (
    <div className="crypto-desktop">
      <h1 className="crypto-sr-only">{t.desktop.heading}</h1>
      <img src={logoTerra} alt="" className="crypto-desktop-logo" />
      <ul className="crypto-desktop-icons">
        {CRYPTO_ITEMS.map(({ to, id, icon }) => (
          <li key={to}>
            <Link to={to} className="crypto-desktop-icon">
              <CryptoIcon>{icon}</CryptoIcon>
              <span>{t.items[id]}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
