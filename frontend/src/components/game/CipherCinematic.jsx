import { useEffect, useState } from "react";
import { decipher, demoShifts } from "../../game/cipher";
import { useGame } from "../../game/GameContext";
import { texts } from "../../i18n";

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const HALVES = [ALPHABET.slice(0, 13), ALPHABET.slice(13)]; // like the table of card 71
const START_MS = 1500;
// Time for each letter of the first word, to understand, then for the others. Vigenère is slower: its table moves.
const PACE_MS = { caesar: [1400, 350], vigenere: [1800, 800] };

/** The message of a demo (cards.yml) deciphered letter by letter, above the table of the current shift. */
function CipherCinematic({ demo, onClose }) {
  const { type, key, message } = demo;
  const shifts = demoShifts(demo);
  const [slowMs, fastMs] = PACE_MS[type];
  const { lang } = useGame();
  const t = texts(lang);
  const g = t.game;
  const letters = [...message].flatMap((char, index) => (/[a-z]/i.test(char) ? [index] : []));
  const firstWord = message.split(" ")[0].length;
  const [step, setStep] = useState(0); // number of letters deciphered
  const done = step >= letters.length;

  useEffect(() => {
    if (done) return undefined;
    const delay = step === 0 ? START_MS : step <= firstWord ? slowMs : fastMs;
    const timer = setTimeout(() => setStep((s) => s + 1), delay);
    return () => clearTimeout(timer);
  }, [step, done, firstWord, slowMs, fastMs]);

  const current = step > 0 && !done ? letters[step - 1] : null;
  const ciphered = current === null ? null : message[current].toUpperCase();
  const deciphered = (index) => letters.indexOf(index) < step;
  // The table is the one of the letter being deciphered (of the first one before the start)
  const shift = shifts[Math.max(step - 1, 0) % shifts.length];
  const plainMessage = decipher(message, shifts);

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
        <h2 id="cinematic-title">{g[`${type}Title`]}</h2>
        <p className="cinematic-caption">
          {g[`${type}Caption`].replaceAll("{shift}", shift).split("\n").map((sentence) => (
            <span key={sentence}>{sentence}</span>
          ))}
        </p>

        {key && <p className="cinematic-key">{g.cipherKey.replace("{key}", key)}</p>}

        <div className="cinematic-message" aria-hidden="true">
          {words.map(({ start, chars }) => (
            <span key={start} className="cinematic-word">
              {chars.map((char, i) => {
                const index = start + i;
                const state = index === current ? "current" : deciphered(index) ? "done" : "todo";
                const order = letters.indexOf(index); // rank of the letter, -1 for punctuation
                return (
                  <span key={index} className="cinematic-cell">
                    <span className={`cinematic-letter cinematic-letter--${state}`}>
                      {state === "todo" ? char : plainMessage[index]}
                    </span>
                    {key && order >= 0 && (
                      <span className={`cinematic-keyletter${index === current ? " cinematic-keyletter--on" : ""}`}>
                        {key[order % key.length]}
                      </span>
                    )}
                  </span>
                );
              })}
            </span>
          ))}
        </div>
        <p className="sr-only">{plainMessage}</p>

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

export default CipherCinematic;
