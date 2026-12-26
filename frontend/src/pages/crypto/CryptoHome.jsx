import { Link } from "react-router-dom";
import logoTerra from "../../assets/logo-terraNumerica.png";
import CryptoIcon from "./CryptoIcon";
import { CRYPTO_ITEMS } from "./cryptoItems";

// The desktop of the professor's computer: the programs are icons in columns from the top left.
export default function CryptoHome() {
  return (
    <div className="crypto-desktop">
      <h1 className="crypto-sr-only">Station de décryptage : ordinateur du professeur</h1>
      <img src={logoTerra} alt="" className="crypto-desktop-logo" />
      <ul className="crypto-desktop-icons">
        {CRYPTO_ITEMS.map(({ to, label, icon }) => (
          <li key={to}>
            <Link to={to} className="crypto-desktop-icon">
              <CryptoIcon>{icon}</CryptoIcon>
              <span>{label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
