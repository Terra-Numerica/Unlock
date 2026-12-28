import { useState } from "react";
import "../styles/ClavierMorse.css";
import FrenchFlag from "./FrenchFlag";
import { MORSE_CODE, drawCode } from "../game/morse";
import { useMorsePlayer } from "../hooks/useMorsePlayer";
import { texts } from "../i18n";

// Rows of the keyboard, like the typewriter of the language (AZERTY in French, QWERTY in English)
const ROWS = {
  fr: ["1234567890", "AZERTYUIOP", "QSDFGHJKLM", "WXCVBN"],
  en: ["1234567890", "QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"],
};

// `code`: the word to type (cards.yml); `card`: the card of the puzzle. The word brings no card: the keypad says
// what to do with its Morse code to find the username.
const ClavierMorse = ({ code, card, onClose, isMuted, lang = "fr" }) => {
  const [input, setInput] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const t = texts(lang);
  const g = t.game;

  const playMorse = useMorsePlayer({ muted: isMuted });

  const handleKeyPress = (char) => {
    if (isSuccess) return;
    playMorse(MORSE_CODE[char]);
    const newInput = (input + char).slice(-12);
    setInput(newInput);
    if (newInput.toUpperCase().includes(code)) {
      setIsSuccess(true);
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
          {/* what is typed is shown in Morse code, not in letters; once right, the word alone, to count its dots */}
          {[...(isSuccess ? code : input)].map((char, i) => (
            <span key={i} className="morse-letter">
              {drawCode(MORSE_CODE[char])}
            </span>
          ))}
          {!input && g.morseInput}
        </div>

        {isSuccess && (
          <div className="success-message fade-in">
            <p>
              <strong>{g.morseValid}</strong> {g.morseNext}
            </p>
            <p>{g.morseMethod.replace("{card}", card)}</p>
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
