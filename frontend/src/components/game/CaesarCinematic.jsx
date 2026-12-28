import { useEffect, useState } from "react";
import { shiftBack } from "../../game/caesar";
import { useGame } from "../../game/GameContext";
import { texts } from "../../i18n";

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const HALVES = [ALPHABET.slice(0, 13), ALPHABET.slice(13)]; // like the table of card 71
const START_MS = 1500;
const SLOW_MS = 1400; // the first word, to understand
const FAST_MS = 350;

/** The message deciphered letter by letter, above the table of the shift. */
function CaesarCinematic({ message, shift, onClose }) {
  const { lang } = useGame();
  const t = texts(lang);
  const g = t.game;
  const letters = [...message].flatMap((char, index) => (/[a-z]/i.test(char) ? [index] : []));
  const firstWord = message.split(" ")[0].length;
  const [step, setStep] = useState(0); // number of letters deciphered
  const done = step >= letters.length;

  useEffect(() => {
    if (done) return undefined;
    const delay = step === 0 ? START_MS : step <= firstWord ? SLOW_MS : FAST_MS;
    const timer = setTimeout(() => setStep((s) => s + 1), delay);
    return () => clearTimeout(timer);
  }, [step, done, firstWord]);

  const current = step > 0 && !done ? letters[step - 1] : null;
  const ciphered = current === null ? null : message[current].toUpperCase();
  const deciphered = (index) => letters.indexOf(index) < step;

  // Each word with the position of its first letter in the message
  const list = message.split(" ");
  const words = list.map((word, n) => ({ start: list.slice(0, n).join(" ").length + (n ? 1 : 0), chars: [...word] }));

  return (
    <div className="cinematic-overlay">
      <div className="cinematic" role="dialog" aria-modal="true" aria-labelledby="cinematic-title">
        <button type="button" className="modal-close" onClick={onClose} title={t.close} aria-label={t.close}></button>
        {done && (
          <button
            type="button"
            className="modal-close cinematic-replay"
            onClick={() => setStep(0)}
            title={g.replay}
            aria-label={g.replay}
          ></button>
        )}
        <h2 id="cinematic-title">{g.caesarTitle}</h2>
        <p className="cinematic-caption">
          {g.caesarCaption.replaceAll("{shift}", shift).split("\n").map((sentence) => (
            <span key={sentence}>{sentence}</span>
          ))}
        </p>

        <div className="cinematic-message" aria-hidden="true">
          {words.map(({ start, chars }) => (
            <span key={start} className="cinematic-word">
              {chars.map((char, i) => {
                const index = start + i;
                const state = index === current ? "current" : deciphered(index) ? "done" : "todo";
                return (
                  <span key={index} className={`cinematic-letter cinematic-letter--${state}`}>
                    {state === "todo" ? char : shiftBack(char, shift)}
                  </span>
                );
              })}
            </span>
          ))}
        </div>
        <p className="sr-only">{[...message].map((c) => shiftBack(c, shift)).join("")}</p>

        <div className="cinematic-table" aria-hidden="true">
          {HALVES.map((half) => (
            <div key={half} className="cinematic-row">
              {[...half].map((plain) => {
                const code = ALPHABET[(ALPHABET.indexOf(plain) + shift) % 26];
                return (
                  <span key={plain} className={`cinematic-column${code === ciphered ? " cinematic-column--on" : ""}`}>
                    <span className="cinematic-plain">{plain}</span>
                    <span className="cinematic-arrow">↓</span>
                    <span className="cinematic-code">{code}</span>
                  </span>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default CaesarCinematic;
