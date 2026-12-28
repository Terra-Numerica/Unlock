import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/pageaccueil.css";
import bgImage from "../assets/background.webp";
import logoTerra from "../assets/logo-terraNumerica.png";
import MultiplayerRoom from "../components/MultiplayerRoom";
import CrtTerminal from "../components/CrtTerminal";
import SoundIcon from "../components/SoundIcon";
import FrenchNotice from "../components/FrenchNotice";
import CustomAlert from "../components/game/CustomAlert";
import { useCustomAlert } from "../hooks/useCustomAlert";
import { useBackgroundMusic } from "../hooks/useBackgroundMusic";
import { fr } from "../i18n/fr";
import { en } from "../i18n/en";
import { publicUrl } from "../utils/paths";
import { APP_VERSION } from "../utils/version";
import { richParts } from "../utils/richText";
import { clearComputerSession } from "../crypto/computerSession";

const PageAccueil = () => {
  const navigate = useNavigate();
  const [pseudo, setPseudo] = useState("");
  const [pseudoMissing, setPseudoMissing] = useState(false);
  const cleanPseudo = pseudo.trim();
  const pseudoInputRef = useRef(null);
  const [language, setLanguage] = useState(localStorage.getItem("appLanguage") || "fr");
  const [showRules, setShowRules] = useState(false);
  const [showMultiplayerRoom, setShowMultiplayerRoom] = useState(false);
  const { isMuted, setIsMuted, fadeOut, stop } = useBackgroundMusic();
  const t = language === "fr" ? fr : en;
  const [gameMode, setGameMode] = useState("solo");
  const [confirmFrench, setConfirmFrench] = useState(false);
  const { customAlert, triggerAlert } = useCustomAlert();

  useEffect(() => {
    localStorage.setItem("appLanguage", language);
    document.documentElement.lang = language;
  }, [language]);

  // Outside French, the answers stay French: said when the page shows up and when the language changes
  useEffect(() => {
    if (language !== "fr") triggerAlert(<FrenchNotice />, "warning", 12000);
  }, [language, triggerAlert]);

  const handleStartGame = () => {
    if (!cleanPseudo) {
      setPseudoMissing(true);
      pseudoInputRef.current?.focus();
      return;
    }

    // ... and said again, to be acknowledged, before the game (or the room) is entered
    if (language !== "fr") {
      setConfirmFrench(true);
      return;
    }
    enterGame();
  };

  const enterGame = () => {
    setConfirmFrench(false);
    if (gameMode === "multi") {
    setShowMultiplayerRoom(true);
    return;
  }

    clearComputerSession();
    fadeOut().then(() => navigate("/jeu", { state: { pseudo: cleanPseudo, language, gameMode } }));
  };

  const handleMultiplayerStart = (roomData) => {
    stop();
    clearComputerSession();
    navigate(`/jeu/${roomData.roomCode}`, {
      state: {
        pseudo: cleanPseudo,
        language,
        gameMode: "multi",
        ...roomData
      }
    });
  };

  const handleBackFromRoom = () => {
    setShowMultiplayerRoom(false);
  };

  if (showMultiplayerRoom) {
    return (
      <MultiplayerRoom
        pseudo={cleanPseudo}
        language={language}
        onBack={handleBackFromRoom}
        onStartGame={handleMultiplayerStart}
      />
    );
  }

  return (
    <div
      className="home-container"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="overlay"></div>
      <header className="home-top-bar">
        <div className="home-top-bar-left">
          <img src={logoTerra} alt="Terra Numerica" className="terra-logo" />
        </div>

        <div className="home-top-bar-right">
          <button
            type="button"
            className="btn-sound"
            onClick={() => setIsMuted(!isMuted)}
            aria-label={isMuted ? t.soundOn : t.soundOff}
            aria-pressed={isMuted}
            title={isMuted ? t.soundOn : t.soundOff}
          >
            <SoundIcon muted={isMuted} />
          </button>

          <div className="lang-toggle">
            <button
              onClick={() => setLanguage("fr")}
              className={language === "fr" ? "active" : ""}
            >
              FR
            </button>
            <button
              onClick={() => setLanguage("en")}
              className={language === "en" ? "active" : ""}
            >
              EN
            </button>
          </div>

          <button className="btn-rules" onClick={() => setShowRules(true)}>
            {t.rulesBtn}
          </button>

          <span className="home-top-bar-separator" aria-hidden="true" />

          <div className="info-trigger" tabIndex={0} aria-label={t.info.ariaLabel}>
            <span className="info-icon" aria-hidden="true">i</span>
            <div className="info-tooltip" role="tooltip">
              <img
                src={publicUrl("/IUT.png")}
                alt="IUT Nice Côte d'Azur"
                className="info-tooltip-logo"
              />
              <p className="info-tooltip-text info-tooltip-origin">{t.info.origin}</p>
              <p className="info-tooltip-text">{t.info.description}</p>
              <p className="info-tooltip-members-title">{t.info.membersTitle}</p>
              <ul className="info-tooltip-members">
                {t.info.members.map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
              <p className="info-tooltip-members-title">{t.info.revisionTitle}</p>
              <p className="info-tooltip-members">{t.info.revisionAuthor}</p>
              <p className="info-tooltip-version">{t.info.version} {APP_VERSION}</p>
            </div>
          </div>
        </div>
      </header>
      {language !== "fr" && !confirmFrench && (
        <div className="game-toasts">
          <CustomAlert
            show={customAlert.show}
            level={customAlert.level}
            duration={customAlert.duration}
            id={customAlert.key}
            message={customAlert.message}
          />
        </div>
      )}
      <div className="main-content-wrapper">
        <h1 className="home-title">{t.missionTitle}</h1>
        <h2 className="home-subtitle">{t.subtitle}</h2>
        <p className="sr-only">{t.terminalLines.join(" ")}</p>
        <div className="typewriter-box" aria-hidden="true">
          <CrtTerminal key={language} lines={t.terminalLines} />
        </div>
        <p className="home-disclaimer">{t.disclaimer}</p>
        <form
          className="content-box"
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            handleStartGame();
          }}
        >
          <div className="pseudo-field">
            <div className="pseudo-input-wrap">
            <input
              ref={pseudoInputRef}
              type="text"
              className={`input-pseudo ${pseudoMissing ? "input-pseudo--error" : ""}`}
              placeholder={t.placeholder}
              value={pseudo}
              onChange={(e) => {
                // letters (accents included), digits, hyphen and single spaces; no leading space
                const cleanValue = e.target.value
                  .replace(/[^\p{L}\p{N} -]/gu, "")
                  .replace(/^ +/, "")
                  .replace(/ {2,}/g, " ");
                setPseudo(cleanValue);
                setPseudoMissing(false);
              }}
              maxLength={15}
              aria-invalid={pseudoMissing}
              aria-describedby="pseudo-help"
            />
            {pseudoMissing && (
              <div className="pseudo-bubble" role="alert">
                {t.pseudoRequired}
              </div>
            )}
            </div>
            <p
              className={`pseudo-help ${pseudoMissing ? "pseudo-help--hidden" : ""}`}
              id="pseudo-help"
            >
              {t.pseudoHelp}
            </p>
          </div>
          <div className="mode-switch">
            <span
              className={`mode-switch-label ${gameMode === "solo" ? "active" : ""}`}
              onClick={() => setGameMode("solo")}
            >
              {t.modes.solo}
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={gameMode === "multi"}
              aria-label={`${t.modes.solo} / ${t.modes.multi}`}
              className="mode-switch-toggle"
              onClick={() => setGameMode(gameMode === "multi" ? "solo" : "multi")}
            >
              <span className="mode-switch-knob" />
            </button>
            <span
              className={`mode-switch-label ${gameMode === "multi" ? "active" : ""}`}
              onClick={() => setGameMode("multi")}
            >
              {t.modes.multi}
            </span>
          </div>
          <button type="submit" className="btn-play-special">
            {t.startGame}
          </button>
        </form>
      </div>
      <div className="home-version" aria-hidden="true">v{APP_VERSION}</div>
      {confirmFrench && (
        <div className="modal-overlay">
          <div className="modal-content" role="dialog" aria-modal="true" aria-labelledby="french-title">
            <h2 id="french-title">{t.frenchTitle}</h2>
            <p className="rules-text french-confirm">
              <FrenchNotice />
            </p>
            <button type="button" className="btn-play-special" onClick={enterGame} autoFocus>
              {t.frenchConfirm}
            </button>
            <button
              type="button"
              className="modal-close"
              onClick={() => setConfirmFrench(false)}
              aria-label={t.close}
            ></button>
          </div>
        </div>
      )}
      {showRules && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>{t.rulesTitle}</h2>
            <div className="rules-scroll">
              {/* the styling is written in the texts themselves: see utils/richText.js */}
              {t.rulesContent.map((rule, index) => (
                <p key={index} className="rules-text">
                  {richParts(rule.replace("{disclaimer}", t.disclaimer)).map(({ text, tag: Tag }, i) =>
                    Tag ? <Tag key={i}>{text}</Tag> : text,
                  )}
                </p>
              ))}
            </div>
            <button
              type="button"
              className="modal-close"
              onClick={() => setShowRules(false)}
              aria-label={t.close}
            ></button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PageAccueil;
