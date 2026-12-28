const A = "a".charCodeAt(0);

/** The letter `shift` places further in the alphabet, in the same case; anything else is unchanged. */
export function shiftLetter(char, shift) {
  if (!/^[a-z]$/i.test(char)) return char;
  const lower = char.toLowerCase();
  const moved = String.fromCharCode(A + ((lower.charCodeAt(0) - A + shift) % 26));
  return char === lower ? moved : moved.toUpperCase();
}

/**
 * The shifts of a demo of cards.yml, applied in turn to the letters of its message: the same for all of them
 * (Caesar), or one by letter of the key (Vigenère: A = 0, B = 1…).
 */
export function demoShifts({ type, shift, key }) {
  return type === "vigenere" ? [...key.toLowerCase()].map((letter) => letter.charCodeAt(0) - A) : [shift];
}

/** The message with each of its letters shifted; spaces and punctuation do not use a shift. */
export function encipher(message, shifts) {
  let n = 0;
  return [...message].map((char) => (/[a-z]/i.test(char) ? shiftLetter(char, shifts[n++ % shifts.length]) : char)).join("");
}

/**
 * What each character of the message of a demo becomes: its ASCII number ("ascii"), or the letter shifted
 * ("caesar", "vigenere"). Spaces and punctuation are kept.
 */
export function encodeDemo(demo) {
  const { type, message } = demo;
  if (type !== "ascii") return [...encipher(message, demoShifts(demo))];
  return [...message].map((char) => (/[a-z]/i.test(char) ? String(char.charCodeAt(0)) : char));
}
