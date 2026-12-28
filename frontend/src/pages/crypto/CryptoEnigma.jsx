import { useId, useState } from "react";
import { Link } from "react-router-dom";
import { ROTOR_OPTIONS, DEFAULT_REFLECTOR } from "./enigmaOptions";
import EnigmaDemo from "./EnigmaDemo";
import { apiUrl } from "../../utils/paths";
import { useCryptoText } from "./cryptoText";
import { useComputerState } from "../../crypto/computerSession";

export default function CryptoEnigma() {
  const t = useCryptoText().enigma;
  const { close, instructions } = useCryptoText();
  const [rotor1, setRotor1] = useComputerState("enigma-r1", "");
  const [rotor2, setRotor2] = useComputerState("enigma-r2", "");
  const [rotor3, setRotor3] = useComputerState("enigma-r3", "");
  const [texte, setTexte] = useComputerState("enigma-text", "");
  const [loading, setLoading] = useState(false);
  const [decoded, setDecoded] = useComputerState("enigma-result", null);
  const [invalidRotors, setInvalidRotors] = useState(false);
  const [error, setError] = useState("");
  const [showHelp, setShowHelp] = useState(false);
  const [showDemo, setShowDemo] = useState(false);
  const helpId = useId();

  const selectOptions = (
    <>
      <option value="">{t.choose}</option>
      {ROTOR_OPTIONS.map((v) => (
        <option key={v} value={v}>
          {v}
        </option>
      ))}
    </>
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setDecoded(null);
    setInvalidRotors(false);
    try {
      const res = await fetch(apiUrl("/api/crypto/enigma"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rotor1,
          rotor2,
          rotor3,
          reflector: DEFAULT_REFLECTOR,
          texte,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(t.serverError);
        return;
      }
      setInvalidRotors(Boolean(data.invalidRotors));
      setDecoded(data.decoded_message ?? null);
    } catch {
      setError(t.noServer);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="crypto-panel crypto-panel--narrow">
      <Link to="/crypto" className="crypto-close" aria-label={close} title={close}>
        ×
      </Link>
      <button
        type="button"
        className="crypto-info-btn"
        aria-expanded={showHelp}
        aria-controls={helpId}
        aria-label={instructions}
        title={instructions}
        onClick={() => setShowHelp((v) => !v)}
      >
        i
      </button>
      {/* low screens: the demo goes with the buttons of the window, to leave the room to the machine */}
      <button
        type="button"
        className="crypto-demo-icon-btn"
        aria-label={t.demo.open}
        title={t.demo.open}
        onClick={() => setShowDemo(true)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M8 5v14l11-7z" />
        </svg>
      </button>
      <h1>{t.title}</h1>

      <div className="crypto-panel-body">

        {showHelp ? (
          <div id={helpId} className="crypto-help" role="region" aria-label={instructions}>
            <p>{t.helpIntro}</p>
            <ol>
              {t.helpSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <p>{t.helpOutro}</p>
          </div>
        ) : null}

        <button type="button" className="crypto-btn crypto-enigma-demo-btn" onClick={() => setShowDemo(true)}>
          ▶ {t.demo.open}
        </button>
        {showDemo && <EnigmaDemo onClose={() => setShowDemo(false)} />}

        <form onSubmit={handleSubmit}>
          <div className="crypto-enigma-grid">
            <div className="crypto-form-row">
              <label htmlFor="r1">{t.rotor1}</label>
              <select id="r1" value={rotor1} onChange={(e) => setRotor1(e.target.value)} required>
                {selectOptions}
              </select>
            </div>
            <div className="crypto-form-row">
              <label htmlFor="r2">{t.rotor2}</label>
              <select id="r2" value={rotor2} onChange={(e) => setRotor2(e.target.value)} required>
                {selectOptions}
              </select>
            </div>
            <div className="crypto-form-row">
              <label htmlFor="r3">{t.rotor3}</label>
              <select id="r3" value={rotor3} onChange={(e) => setRotor3(e.target.value)} required>
                {selectOptions}
              </select>
            </div>
            <div className="crypto-form-row">
              <label htmlFor="rf">{t.reflector}</label>
              <input id="rf" type="text" value={DEFAULT_REFLECTOR} readOnly />
            </div>
          </div>
          <div className="crypto-form-row">
            <label htmlFor="tx">{t.text}</label>
            <div className="crypto-inline">
              <input
                id="tx"
                type="text"
                value={texte}
                onChange={(e) => setTexte(e.target.value)}
                placeholder={t.textPlaceholder}
                autoComplete="off"
              />
              <button type="submit" className="crypto-btn" disabled={loading}>
                {loading ? t.computing : t.submit}
              </button>
            </div>
          </div>
          {error ? <div className="crypto-alert">{error}</div> : null}
        </form>

        {invalidRotors ? (
          <div className="crypto-alert">
            {t.invalidRotors}
          </div>
        ) : null}

        {decoded != null && !invalidRotors ? (
          <div className="crypto-result-block">
            <span className="crypto-result-label">{t.result}</span>
            <code>{decoded}</code>
          </div>
        ) : null}
      </div>
    </div>
  );
}
