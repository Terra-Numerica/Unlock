import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "../styles/pageaccueil.css";
import bgImage from "../assets/background.png";
import logoTerra from "../assets/logo-terraNumerica.png";
import MultiplayerRoom from "../components/MultiplayerRoom";
import logoAudio from "../assets/audio.png";
import musicFile from "../assets/audio/audioJeu.mp3";
import { fr } from "../i18n/fr";
import { en } from "../i18n/en";
import { publicUrl } from "../utils/paths";

const globalAudio = new Audio(musicFile);
globalAudio.loop = true;

const PageAccueil = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [pseudo, setPseudo] = useState("");
  const [pseudoMissing, setPseudoMissing] = useState(false);
  const cleanPseudo = pseudo.trim();
  const pseudoInputRef = useRef(null);
  const [language, setLanguage] = useState(localStorage.getItem("appLanguage") || "fr");
  const [showRules, setShowRules] = useState(false);
  const [showMultiplayerRoom, setShowMultiplayerRoom] = useState(false);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [isMuted, setIsMuted] = useState(localStorage.getItem("isMuted") === "true");
  const audioRef = useRef(globalAudio);
  const t = language === "fr" ? fr : en;
  const [typingSpeed, setTypingSpeed] = useState(150);
  const [gameMode, setGameMode] = useState("solo");
  // The multiplayer mode is still under development: its switch is only enabled with ?multi in the URL
  const multiplayerEnabled = new URLSearchParams(location.search).has("multi");

  useEffect(() => {
    localStorage.setItem("appLanguage", language);
  }, [language]);

  useEffect(() => {
    const audio = audioRef.current;
    const savedTime = localStorage.getItem("lastAudioTime");
    const startTime = location.state?.initialAudioTime || parseFloat(savedTime) || 0;

    if (audio.paused) {
      audio.currentTime = startTime;
    }
    audio.volume = 0;

    const playAudio = () => {
      if (localStorage.getItem("isMuted") !== "true") {
        audio.play().then(() => {
          let v = 0;
          const fadeIn = setInterval(() => {
            if (v < 0.45) {
              v += 0.05;
              audio.volume = Math.min(v, 0.45);
            } else { clearInterval(fadeIn); }
          }, 30);
        }).catch(() => {});
      }
    };

    const saveInterval = setInterval(() => {
      if (!audio.paused) localStorage.setItem("lastAudioTime", audio.currentTime);
    }, 1000);

    window.addEventListener('click', playAudio, { once: true });
    if (localStorage.getItem("isMuted") !== "true") playAudio();

    return () => {
      window.removeEventListener('click', playAudio);
      clearInterval(saveInterval);
    };
  }, [location.state]);

  useEffect(() => {
    localStorage.setItem("isMuted", isMuted);
    if (isMuted) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(() => {});
    }
  }, [isMuted]);

  useEffect(() => {
    const handleType = () => {
      const i = loopNum % t.phrases.length;
      const fullText = t.phrases[i];
      setText(
        isDeleting
          ? fullText.substring(0, text.length - 1)
          : fullText.substring(0, text.length + 1),
      );
      setTypingSpeed(isDeleting ? 50 : 150);
      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 1000);
      } else if (isDeleting && text === "") {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed, t]);

  const handleStartGame = () => {
    if (!cleanPseudo) {
      setPseudoMissing(true);
      pseudoInputRef.current?.focus();
      return;
    }

    if (gameMode === "multi") {
    setShowMultiplayerRoom(true);
    return;
  }

    const audio = audioRef.current;
    const quitTime = audio.currentTime;
    localStorage.setItem("lastAudioTime", quitTime);

    let vol = audio.volume;
    const fadeOut = setInterval(() => {
      if (vol > 0.05) {
        vol -= 1;
        audio.volume = Math.max(vol, 0);
      } else {
        clearInterval(fadeOut);
        audio.pause();
        navigate("/jeu", { state: { pseudo: cleanPseudo, language, gameMode, initialAudioTime: quitTime } });
      }
    }, 15);
  };

  const handleMultiplayerStart = (roomData) => {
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
          <div className="audio-control" onClick={() => setIsMuted(!isMuted)}>
            <img
              src={logoAudio}
              alt="Audio Toggle"
              className={`audio-icon ${isMuted ? "muted" : ""}`}
            />
          </div>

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
            </div>
          </div>
        </div>
      </header>
      <div className="main-content-wrapper">
        <h1 className="home-title">{t.missionTitle}</h1>
        <h2 className="home-subtitle">{t.subtitle}</h2>
        <p className="home-lead">{t.lead}</p>
        <div className="typewriter-box" aria-hidden="true">
          <div className="crt-screen">
            <span className="typewriter-text">{text}</span>
            <span className="cursor"></span>
          </div>
        </div>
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
          <div
            className={`mode-switch ${multiplayerEnabled ? "" : "mode-switch--locked"}`}
            title={multiplayerEnabled ? undefined : t.modes.soon}
          >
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
              disabled={!multiplayerEnabled}
              className="mode-switch-toggle"
              onClick={() => setGameMode(gameMode === "multi" ? "solo" : "multi")}
            >
              <span className="mode-switch-knob" />
            </button>
            <span
              className={`mode-switch-label ${gameMode === "multi" ? "active" : ""}`}
              onClick={() => multiplayerEnabled && setGameMode("multi")}
            >
              {t.modes.multi}
            </span>
          </div>
          <button type="submit" className="btn-play-special">
            {t.startGame}
          </button>
        </form>
      </div>
      {showRules && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>{t.rulesTitle}</h2>
            <div className="rules-scroll">
              <p className="rules-warning" role="note">
                {t.rulesWarning}
              </p>
              {t.rulesContent.map((rule, index) => (
                <p key={index} className="rules-text">
                  {rule}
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
