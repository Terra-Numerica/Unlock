import { useEffect, useState } from "react";
import { demoShifts, encodeDemo } from "../../game/cipher";
import { useGame } from "../../game/GameContext";
import { texts } from "../../i18n";

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const HALVES = [ALPHABET.slice(0, 13), ALPHABET.slice(13)]; // like the table of card 71
// Time for each letter of the first word, to understand, then for the others. Vigenère is slower: its table moves.
const PACE_MS = { caesar: [1400, 350], vigenere: [1800, 800], ascii: [1400, 500] };

const NBSP = "\u00a0"; // keeps the height of an empty line: a plain space takes no room

/** A text of the i18n with a key or one of its letters in place of `{name}`, in fixed width: an I stays readable. */
function withKey(text, name, value) {
  const [before, after] = text.split(`{${name}}`);
  return (
    <>
      {before}
      <span className="cinematic-keyvalue">{value}</span>
      {after}
    </>
  );
}

/** The message of a demo (cards.yml) encoded letter by letter, above the table of the current shift. */
function CipherCinematic({ demo, onClose }) {
  const { type, key, message } = demo;
  const shifts = demoShifts(demo);
  const [slowMs, fastMs] = PACE_MS[type];
  const { lang } = useGame();
  const t = texts(lang);
  const g = t.game;
  const letters = [...message].flatMap((char, index) => (/[a-z]/i.test(char) ? [index] : []));
  const firstWord = message.split(" ")[0].length;
  const [step, setStep] = useState(0); // number of the letter being encoded
  const [paused, setPaused] = useState(true); // nothing moves before the player asks
  // One step more than letters: the last one stays shown before the end (needed to read it step by step)
  const done = step > letters.length;
  const position = Math.max(Math.min(step, letters.length) - 1, 0); // rank of the letter the table is about

  useEffect(() => {
    if (done || paused) return undefined;
    const delay = step <= firstWord ? slowMs : fastMs;
    const timer = setTimeout(() => setStep((s) => s + 1), delay);
    return () => clearTimeout(timer);
  }, [step, done, paused, firstWord, slowMs, fastMs]);

  const current = step > 0 && !done ? letters[step - 1] : null;
  const plain = current === null ? null : message[current].toUpperCase();
  const encoded = (index) => letters.indexOf(index) < step;
  // The table is the one of the letter being encoded (of the first one before the start)
  const shift = shifts[position % shifts.length];
  const coded = encodeDemo(demo); // what each character becomes
  const ascii = type === "ascii";

  // Each word with the position of its first letter in the message
  const list = message.split(" ");
  const words = list.map((word, n) => ({ start: list.slice(0, n).join(" ").length + (n ? 1 : 0), chars: [...word] }));

  // A line of the message, of its key or of the result: one cell by character, so that the columns are aligned
  const lit = (index) => (index === current ? " cinematic-on" : "");
  const line = (cell) => (
    <div className="cinematic-message" aria-hidden="true">
      {words.map(({ start, chars }) => (
        <span key={start} className="cinematic-word">
          {chars.map((char, i) => (
            <span key={start + i} className="cinematic-cell">
              {cell(start + i)}
            </span>
          ))}
        </span>
      ))}
    </div>
  );

  const sum = (code) => (ascii ? `${plain} → ${code}` : `${plain} + ${shift} → ${code.toUpperCase()}`);

  // Play and replay show the next letter at once: waiting first, the click would seem to do nothing
  const toggle = () => {
    if (done) setStep(1);
    else if (paused) setStep((n) => n + 1);
    setPaused(done ? false : !paused);
  };
  const stepBack = () => {
    setStep((n) => n - 1);
    setPaused(true); // at the end too: otherwise it would play again at once
  };

  return (
    <div className="cinematic-overlay">
      <div className={`cinematic cinematic--${type}`} role="dialog" aria-modal="true" aria-labelledby="cinematic-title">
        <button type="button" className="modal-close" onClick={onClose} title={t.close} aria-label={t.close}></button>
        <button
          type="button"
          className={`modal-close cinematic-btn cinematic-btn--${done ? "replay" : paused ? "play" : "pause"}`}
          onClick={toggle}
          title={done ? g.replay : paused ? g.resume : g.pause}
          aria-label={done ? g.replay : paused ? g.resume : g.pause}
        ></button>
        {(paused || done) && (
          <button
            type="button"
            className="modal-close cinematic-btn cinematic-btn--back"
            onClick={stepBack}
            disabled={step === 0}
            data-end={done || undefined}
            title={g.stepBack}
            aria-label={g.stepBack}
          ></button>
        )}
        {/* at the end, the play button replays already */}
        {paused && !done && step > 0 && (
          <button
            type="button"
            className="modal-close cinematic-btn cinematic-btn--replay cinematic-restart"
            onClick={() => setStep(0)}
            title={g.restart}
            aria-label={g.restart}
          ></button>
        )}
        {paused && !done && (
          <button
            type="button"
            className="modal-close cinematic-btn cinematic-btn--step"
            onClick={() => setStep((n) => n + 1)}
            title={g.step}
            aria-label={g.step}
          ></button>
        )}
        <h2 id="cinematic-title">{g[`${type}Title`]}</h2>
        <p className="cinematic-caption">
          {g[`${type}Caption`].replaceAll("{shift}", shift).split("\n").map((sentence) => (
            <span key={sentence}>{sentence}</span>
          ))}
        </p>

        <p className="cinematic-section">{g.cipherClear}</p>
        {line((index) => (
          <span className={`cinematic-letter${lit(index)}`}>{message[index]}</span>
        ))}

        {key && (
          <>
            <p className="cinematic-key">{withKey(g.cipherKey, "key", key)}</p>
            {line((index) => {
              const order = letters.indexOf(index); // rank of the letter, -1 for punctuation
              return <span className={`cinematic-keyletter${lit(index)}`}>{order >= 0 ? key[order % key.length] : NBSP}</span>;
            })}
          </>
        )}
        <p className="sr-only">{`${message} → ${coded.join(ascii ? " " : "")}`}</p>

        {key && (
          <p className="cinematic-tablename" aria-hidden="true">
            {withKey(g.cipherTable.replace("{shift}", shift), "letter", key[position % key.length])}
          </p>
        )}

        {ascii && (
          <p className="cinematic-tablename" aria-hidden="true">
            {g.asciiTable}
          </p>
        )}

        <div className="cinematic-table" aria-hidden="true">
          {HALVES.map((half) => (
            <div key={half} className="cinematic-row">
              {[...half].map((letter) => {
                const rank = ALPHABET.indexOf(letter);
                const code = ascii ? letter.charCodeAt(0) : ALPHABET[(rank + shift) % 26];
                return (
                  <span key={letter} className={`cinematic-column${letter === plain ? " cinematic-column--on" : ""}`}>
                    <span className="cinematic-plain">{letter}</span>
                    <span className="cinematic-arrow">↓</span>
                    <span className="cinematic-code">{code}</span>
                  </span>
                );
              })}
            </div>
          ))}
        </div>

        <p className="cinematic-sum" aria-hidden="true">
          {current === null ? NBSP : g.cipherResult.replace("{sum}", sum(coded[current]))}
        </p>

        <p className="cinematic-section cinematic-section--output">{g.cipherCoded}</p>
        {line((index) => (
          <span className={`cinematic-coded${lit(index)}`}>
            {!letters.includes(index) || encoded(index) ? coded[index] : "·"}
          </span>
        ))}
      </div>
    </div>
  );
}

export default CipherCinematic;
