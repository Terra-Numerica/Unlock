import { useState } from "react";
import "../styles/ClavierMorse.css";
import FrenchFlag from "./FrenchFlag";
import morseSound from "../assets/audio/audio-clavier-morse.mp3";
import { useSoundEffect } from "../hooks/useSoundEffect";
import { texts } from "../i18n";

const MORSE_CODE = {
  A: ".-",
  B: "-...",
  C: "-.-.",
  D: "-..",
  E: ".",
  F: "..-.",
  G: "--.",
  H: "....",
  I: "..",
  J: ".---",
  K: "-.-",
  L: ".-..",
  M: "--",
  N: "-.",
  O: "---",
  P: ".--.",
  Q: "--.-",
  R: ".-.",
  S: "...",
  T: "-",
  U: "..-",
  V: "...-",
  W: ".--",
  X: "-..-",
  Y: "-.--",
  Z: "--..",
  0: "-----",
  1: ".----",
  2: "..---",
  3: "...--",
  4: "....-",
  5: ".....",
  6: "-....",
  7: "--...",
  8: "---..",
  9: "----.",
};

// Rows of the keyboard, like the typewriter of the language (AZERTY in French, QWERTY in English)
const ROWS = {
  fr: ["1234567890", "AZERTYUIOP", "QSDFGHJKLM", "WXCVBN"],
  en: ["1234567890", "QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"],
};

// Morse code drawn with dots and dashes, shown when the key is hovered
const drawCode = (code) => [...code].map((c) => (c === "." ? "•" : "–")).join(" ");

// `code`: the word to type; `unlocks`: the card it brings (both from cards.yml)
const ClavierMorse = ({ code, unlocks, onClose, onSuccess, isMuted, lang = "fr" }) => {
  const [input, setInput] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const t = texts(lang);
  const g = t.game;

  useSoundEffect(morseSound, { muted: isMuted, loop: true, volume: 0.5 });

  const handleKeyPress = (char) => {
    if (isSuccess) return;
    const newInput = (input + char).slice(-12);
    setInput(newInput);
    if (newInput.toUpperCase().includes(code)) {
      setIsSuccess(true);
      onSuccess?.();
    }
  };

  const handleBackspace = () => {
    if (isSuccess) return;
    setInput(input.slice(0, -1));
  };

  return (
    <div className="morse-modal-overlay" onClick={onClose}>
      <div className="morse-modal-content" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" onClick={onClose} aria-label={t.close}></button>

        <h2>{g.morseTitle} {lang === "en" && <FrenchFlag />}</h2>

        <div className={`morse-display ${isSuccess ? "success" : ""}`}>
          {isSuccess ? g.morseValid : input || g.morseInput}
        </div>

        {isSuccess && (
          <div className="success-message fade-in">
            <p>{g.morseDecoded}</p>
            <p>
              <strong>{g.morseTake.replace("{card}", unlocks)}</strong>
            </p>
          </div>
        )}

        <div className="morse-keyboard">
          {(ROWS[lang] ?? ROWS.fr).map((row, r) => (
            <div key={row} className={`morse-row morse-row--${r}`}>
              {[...row].map((char) => (
                <button
                  key={char}
                  className="morse-key"
                  data-code={drawCode(MORSE_CODE[char])}
                  onClick={() => handleKeyPress(char)}
                  disabled={isSuccess}
                >
                  {char}
                </button>
              ))}
              {r === 3 && (
                <button className="morse-key morse-key--wide" onClick={handleBackspace} aria-label={g.erase}>
                  <span aria-hidden="true">⌫</span>
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ClavierMorse;
