import { Link } from "react-router-dom";

// Monochrome line icons (same style as the sound icon of the home page)
const Icon = ({ children }) => (
  <svg
    className="crypto-icon"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

export default function CryptoHome() {
  return (
    <>
      <h1 className="crypto-title">Station de décryptage</h1>
      <h2 className="crypto-subtitle">Ordinateur du professeur</h2>
      <div className="crypto-desktop">
        <div className="crypto-grid-icons">
          <Link to="/crypto/cours" className="crypto-icon-card">
            <Icon>
              <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
              <polyline points="14 3 14 8 19 8" />
              <line x1="9" y1="13" x2="15" y2="13" />
              <line x1="9" y1="17" x2="15" y2="17" />
            </Icon>
            <span>cours_crypto.txt</span>
          </Link>
          <Link to="/crypto/frequences" className="crypto-icon-card">
            <Icon>
              <line x1="5" y1="20" x2="5" y2="12" />
              <line x1="12" y1="20" x2="12" y2="4" />
              <line x1="19" y1="20" x2="19" y2="9" />
              <line x1="3" y1="20" x2="21" y2="20" />
            </Icon>
            <span>Analyse fréquentielle</span>
          </Link>
          <Link to="/crypto/enigma" className="crypto-icon-card">
            <Icon>
              <circle cx="8" cy="15" r="4" />
              <line x1="11" y1="12" x2="20" y2="3" />
              <line x1="17" y1="6" x2="20" y2="9" />
              <line x1="14" y1="9" x2="16" y2="11" />
            </Icon>
            <span>Enigma</span>
          </Link>
        </div>
      </div>
    </>
  );
}
