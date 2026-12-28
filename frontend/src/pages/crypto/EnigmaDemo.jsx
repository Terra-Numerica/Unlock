import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { traceEnigma } from "../../crypto/enigmaTrace";
import { DEFAULT_REFLECTOR, DEMO_ROTORS } from "./enigmaOptions";
import { useCryptoText } from "./cryptoText";
import EnigmaMachine from "./EnigmaMachine";
import "../../styles/EnigmaDemo.css";

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const HALVES = [ALPHABET.slice(0, 13), ALPHABET.slice(13)];
const REFLECTOR = DEFAULT_REFLECTOR.toUpperCase();
const MESSAGE = "EEE"; // the same letter three times: it comes out different each time
const LETTERS = traceEnigma(MESSAGE, DEMO_ROTORS, REFLECTOR);
// For each letter: 0 it is typed (after the first one, rotor 1 turns at the same time), 1 to 7 it goes through the
// machine, 8 its lamp lights
const STAGES = 9;
const LAST = LETTERS.length * STAGES - 1;
const PACE_MS = [1600, 700]; // the first letter, to understand, then the others
// What each step of the way goes through: rotor number (null: the reflector), and whether it is the way back
const WAY = [[1], [2], [3], [null], [3, true], [2, true], [1, true]];

/** The Enigma machine of the game on an example, step by step. */
function EnigmaDemo({ onClose }) {
  const text = useCryptoText();
  const t = text.enigma.demo;
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(true); // nothing moves before the player asks
  const done = step === LAST;
  const index = Math.floor(step / STAGES);
  const stage = step % STAGES;
  const { rotors, path } = LETTERS[index];

  useEffect(() => {
    if (paused || done) return undefined;
    const timer = setTimeout(() => setStep((s) => s + 1), PACE_MS[index ? 1 : 0]);
    return () => clearTimeout(timer);
  }, [step, paused, done, index]);

  // The part of the machine shown: the one the letter goes through (rotor 1 when the key is pressed, as it turns)
  const inside = stage >= 1 && stage <= WAY.length;
  const turning = stage === 0 && index > 0;
  const [number, back = false] = inside ? WAY[stage - 1] : [1];
  const wiring = number === null ? REFLECTOR : rotors[number - 1];
  const name = number === null ? t.reflector : t.rotor.replace("{number}", number);
  // the column the letter goes through: by its top letter on the way in, by its bottom one on the way back
  const column = inside ? ALPHABET.indexOf(path[back ? stage : stage - 1]) : -1;

  const sentence = () => {
    if (stage === 0) return (turning ? t.turn : t.typed).replace("{letter}", path[0]);
    if (!inside) return t.lit.replace("{letter}", path.at(-1));
    const key = number === null ? "reflect" : back ? "back" : "through";
    return t[key].replace("{part}", name).replace("{from}", path[stage - 1]).replace("{to}", path[stage]);
  };

  // letters which have come out of the machine
  const output = LETTERS.map((letter, i) => (i < index || (i === index && stage === STAGES - 1) ? letter.path.at(-1) : "·"));
  // on the drawing: the letters on the wires, up to the one coming out of the part at work, and that part
  const reached = Math.min(stage + 1, path.length);
  const part = stage === 0 ? "key" : inside ? number ?? "reflector" : "lamp";
  const toggle = () => {
    if (done) setStep(1);
    else if (paused) setStep((s) => s + 1);
    setPaused(done ? false : !paused);
  };
  const playLabel = done ? t.replay : paused ? t.play : t.pause;

  return createPortal(
    <div className="enigma-demo-overlay">
      <div className="enigma-demo" role="dialog" aria-modal="true" aria-labelledby="enigma-demo-title">
        {/* the buttons of the other animations (components/game/CipherCinematic.jsx), same pictures and places */}
        <button type="button" className="modal-close" onClick={onClose} title={text.close} aria-label={text.close}></button>
        <button
          type="button"
          className={`modal-close cinematic-btn cinematic-btn--${done ? "replay" : paused ? "play" : "pause"}`}
          onClick={toggle}
          title={playLabel}
          aria-label={playLabel}
        ></button>
        {(paused || done) && (
          <button
            type="button"
            className="modal-close cinematic-btn cinematic-btn--back"
            onClick={() => {
              setStep((s) => s - 1);
              setPaused(true); // at the end too: otherwise it would play again at once
            }}
            disabled={step === 0}
            data-end={done || undefined}
            title={t.stepBack}
            aria-label={t.stepBack}
          ></button>
        )}
        {/* at the end, the play button replays already */}
        {paused && !done && step > 0 && (
          <button
            type="button"
            className="modal-close cinematic-btn cinematic-btn--replay enigma-demo-restart"
            onClick={() => setStep(0)}
            title={t.restart}
            aria-label={t.restart}
          ></button>
        )}
        {paused && !done && (
          <button
            type="button"
            className="modal-close cinematic-btn cinematic-btn--step"
            onClick={() => setStep((s) => s + 1)}
            title={t.step}
            aria-label={t.step}
          ></button>
        )}
        <h2 id="enigma-demo-title">{t.title}</h2>
        <p className="enigma-demo-intro">{t.intro}</p>

        <EnigmaMachine path={path} reached={reached} part={part} positions={[index, 0, 0]} turning={turning} labels={t} />

        <p className="enigma-demo-sentence" aria-live="polite">{sentence()}</p>

        <p className="enigma-demo-part">{t.wiring.replace("{part}", name)}</p>
        <div className="enigma-demo-table" aria-hidden="true">
          {HALVES.map((half) => (
            <div key={half} className="enigma-demo-row">
              {[...half].map((letter) => {
                const i = ALPHABET.indexOf(letter);
                return (
                  <span key={letter} className={i === column ? "is-on" : undefined}>
                    <b>{letter}</b>
                    <i>{i === column ? (back ? "↑" : "↓") : "·"}</i>
                    <b className="enigma-demo-wired">{wiring[i]}</b>
                  </span>
                );
              })}
            </div>
          ))}
        </div>

        <p className="enigma-demo-output">
          {t.typedMessage} <code>{MESSAGE}</code> → {t.codedMessage} <code>{output.join("")}</code>
        </p>
        <p className={`enigma-demo-moral${done ? "" : " is-hidden"}`}>{t.moral}</p>
      </div>
    </div>,
    document.body,
  );
}

export default EnigmaDemo;
