import { useEffect, useState } from "react";

// Typing speed and pauses of the console animation (ms)
const CHAR_DELAY = 55;
const LINE_DELAY = 400;
const HOLD_DELAY = 4000;
const BLANK_DELAY = 900;

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/**
 * Old-style console: the lines are typed one after the other, the complete text stays displayed for a
 * while, then the screen is cleared and the cycle starts again. It is decorative: the page gives the
 * same text to assistive technologies. With reduced motion, all the lines are shown at once.
 */
export default function CrtTerminal({ lines }) {
  const [step, setStep] = useState({ line: 0, chars: 0, phase: "typing" });
  const reduced = prefersReducedMotion();

  useEffect(() => {
    if (reduced) return undefined;
    const { line, chars, phase } = step;
    let delay;
    let next;
    if (phase === "typing") {
      if (chars < lines[line].length) {
        delay = CHAR_DELAY;
        next = { ...step, chars: chars + 1 };
      } else if (line < lines.length - 1) {
        delay = LINE_DELAY;
        next = { ...step, line: line + 1, chars: 0 };
      } else {
        delay = HOLD_DELAY;
        next = { ...step, phase: "blank" };
      }
    } else {
      delay = BLANK_DELAY;
      next = { line: 0, chars: 0, phase: "typing" };
    }
    const timer = setTimeout(() => setStep(next), delay);
    return () => clearTimeout(timer);
  }, [step, lines, reduced]);

  let shown;
  if (reduced) shown = lines;
  else if (step.phase === "blank") shown = [];
  else shown = lines.slice(0, step.line + 1).map((l, i) => (i < step.line ? l : l.slice(0, step.chars)));

  return (
    <div className="crt-screen">
      {shown.map((text, i) => (
        <div className="crt-line" key={i}>
          {text}
          {i === shown.length - 1 && !reduced && <span className="cursor"></span>}
        </div>
      ))}
      {shown.length === 0 && (
        <div className="crt-line">
          <span className="cursor"></span>
        </div>
      )}
    </div>
  );
}
