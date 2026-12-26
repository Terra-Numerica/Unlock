import React, { useRef, useEffect, useState } from "react";
import SoundIcon from "./SoundIcon";
import "../styles/PhoneModal.css";
import { EMPTY_PHONE } from "../multiplayer/phoneState";
import audioTelephone from "../assets/audio/audio-telephone.mp3"; 
// What is typed on the phone is held by the game page (`value`, changed through `onChange`), so that the
// players of a team see the same screen (see multiplayer/phoneState.js).

const PhoneModal = ({ onClose, onVerify, isMuted, lang = "fr", value = EMPTY_PHONE, onChange }) => {
  const { input: inputValue, temp: tempLetter, lastKey, count: clickCount } = value;
  const [showHelp, setShowHelp] = useState(false);
  const timerRef = useRef(null);
  const valueRef = useRef(value);
  useEffect(() => {
    valueRef.current = value;
  });
  const update = (patch) => onChange({ ...valueRef.current, ...patch });

  const audioRef = useRef(new Audio(audioTelephone));

  useEffect(() => {
    const audio = audioRef.current;
    
    if (!isMuted) {
      audio.play().catch((e) => console.log("Audio playback blocked:", e));
    }

    return () => {
      audio.pause();
      audio.currentTime = 0;
    };
  }, [isMuted]);

  const keys = {
    1: ".,!",
    2: "ABC",
    3: "DEF",
    4: "GHI",
    5: "JKL",
    6: "MNO",
    7: "PQRS",
    8: "TUV",
    9: "WXYZ",
    0: " ",
  };

  const confirmLetter = () => {
    const current = valueRef.current;
    if (current.temp) {
      onChange({ input: current.input + current.temp, temp: "", lastKey: null, count: 0 });
    }
    if (timerRef.current) clearTimeout(timerRef.current);
  };

  const handleKeyClick = (num) => {
    const letters = keys[num];
    if (timerRef.current) clearTimeout(timerRef.current);

    if (lastKey === num) {
      const newCount = clickCount + 1;
      const letterIndex = (newCount - 1) % letters.length;
      update({ temp: letters[letterIndex], count: newCount });
    } else {
      onChange({ input: tempLetter ? inputValue + tempLetter : inputValue, temp: letters[0], lastKey: num, count: 1 });
    }

    timerRef.current = setTimeout(() => {
      confirmLetter();
    }, 40000); 
  };

  const handleClear = () => {
    onChange(EMPTY_PHONE);
    if (timerRef.current) clearTimeout(timerRef.current);
  };

  const checkCode = () => {
    const finalResult = tempLetter ? inputValue + tempLetter : inputValue;
    onVerify(finalResult.trim().toUpperCase());
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);
  const replaySound = () => {
    if (!isMuted) {
      audioRef.current.currentTime = 0;
      audioRef.current.play();
    }
  };

  return (
    <div className="phone-overlay">
      <div className="phone-container">
        <div className="phone-bar">
          <button
            type="button"
            className="phone-tool"
            onClick={replaySound}
            aria-label={lang === "en" ? "Replay the sound" : "Réécouter le son"}
            title={lang === "en" ? "Replay the sound" : "Réécouter le son"}
          >
            <SoundIcon muted={false} />
          </button>
          <span className="phone-bar-gap" />
          <button
            type="button"
            className="phone-tool phone-info"
            aria-expanded={showHelp}
            aria-controls="phone-help"
            aria-label="Instructions"
            title="Instructions"
            onClick={() => setShowHelp((v) => !v)}
          >
            i
          </button>
          <button type="button" className="modal-close" onClick={onClose} aria-label={lang === "en" ? "Close" : "Fermer"}></button>
        </div>

        {showHelp && (
          <div id="phone-help" className="phone-help" role="region" aria-label="Instructions">
            {lang === "en"
              ? "If you don't know how to enter text on this kind of keypad, do some research on first-generation mobile phones."
              : "Si vous ne savez pas comment saisir un texte sur ce type de clavier, faites quelques recherches sur les téléphones mobiles de première génération."}
          </div>
        )}

        {lang === "en" && (
          <p className="phone-note">
            The professor is French: his name is the French word for what you see here. Type it in French.
          </p>
        )}

        {/* The handset: a schematic mobile phone of the first generation (no brand, no model) */}
        <div className="mobile">
          <svg className="mobile-art" viewBox="0 0 260 638" aria-hidden="true">
            <defs>
              <linearGradient id="mobile-body" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#3b4670" />
                <stop offset="0.55" stopColor="#2b3358" />
                <stop offset="1" stopColor="#1f2644" />
              </linearGradient>
              <linearGradient id="mobile-silver" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#aeb6c6" />
                <stop offset="0.45" stopColor="#f6f8fb" />
                <stop offset="1" stopColor="#aab2c3" />
              </linearGradient>
            </defs>
            <path
              d="M64 4 H196 Q250 4 254 62 L250 510 Q246 626 196 634 H64 Q14 626 10 510 L6 62 Q10 4 64 4 Z"
              fill="url(#mobile-body)"
              stroke="#12172b"
              strokeWidth="3"
            />
            <path
              d="M64 9 H196 Q245 9 249 64"
              fill="none"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* earpiece */}
            <g fill="#0f1426">
              {[110, 120, 130, 140, 150].map((x) => (
                <circle key={x} cx={x} cy="40" r="2.6" />
              ))}
            </g>
            {/* silver band around the screen */}
            <path
              d="M21 326 V196 Q21 148 66 148 H194 Q239 148 239 196 V326 Q239 370 130 370 Q21 370 21 326 Z"
              fill="none"
              stroke="url(#mobile-silver)"
              strokeWidth="10"
              strokeLinecap="round"
            />
          </svg>

          <div className="phone-screen">
            <div className="screen-text">
              {inputValue}
              <span className="cursor-letter">{tempLetter}</span>
              <span className="blinking-cursor">_</span>
            </div>
          </div>

          <div className="phone-keypad">
            <button className="btn-clear" onClick={handleClear} aria-label={lang === "en" ? "Clear" : "Effacer"} title={lang === "en" ? "Clear" : "Effacer"}>
              C
            </button>
            <button className="btn-ok" onClick={checkCode} aria-label="OK" title="OK">
              OK
            </button>
            <div className="phone-keys">
              {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((num) => (
                <button key={num} className="key" onClick={() => handleKeyClick(num)}>
                  <span className="num">{num}</span>
                  <span className="letters">{keys[num]}</span>
                </button>
              ))}
              <span className="key key--dummy" aria-hidden="true"><span className="num">*</span></span>
              <button key="0" className="key" onClick={() => handleKeyClick("0")}>
                <span className="num">0</span>
                <span className="letters">_</span>
              </button>
              <span className="key key--dummy" aria-hidden="true"><span className="num">#</span></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhoneModal;