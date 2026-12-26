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
        <button
          type="button"
          className="phone-tool phone-replay"
          onClick={replaySound}
          aria-label={lang === "en" ? "Replay the sound" : "Réécouter le son"}
          title={lang === "en" ? "Replay the sound" : "Réécouter le son"}
        >
          <SoundIcon muted={false} />
        </button>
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

        <div className="phone-screen">
          <div className="screen-text">
            {inputValue}
            <span className="cursor-letter">{tempLetter}</span>
            <span className="blinking-cursor">_</span>
          </div>
        </div>

        <div className="phone-keypad">
          {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((num) => (
            <button key={num} onClick={() => handleKeyClick(num)}>
              <span className="num">{num}</span>
              <span className="letters">{keys[num]}</span>
            </button>
          ))}
          <button className="btn-clear" onClick={handleClear}>
            C
          </button>
          <button key="0" onClick={() => handleKeyClick("0")}>
            <span className="num">0</span>
            <span className="letters">_</span>
          </button>
          <button className="btn-ok" onClick={checkCode}>
            OK
          </button>
        </div>
      </div>
    </div>
  );
};

export default PhoneModal;