const A = "a".charCodeAt(0);

/** The letter `shift` places before in the alphabet, in the same case; anything else is unchanged. */
export function shiftBack(char, shift) {
  if (!/^[a-z]$/i.test(char)) return char;
  const lower = char.toLowerCase();
  const plain = String.fromCharCode(A + ((lower.charCodeAt(0) - A - shift + 26) % 26));
  return char === lower ? plain : plain.toUpperCase();
}

/**
 * The shifts of a demo of cards.yml, applied in turn to the letters of its message: the same for all of them
 * (Caesar), or one by letter of the key (Vigenère: A = 0, B = 1…).
 */
export function demoShifts({ type, shift, key }) {
  return type === "vigenere" ? [...key.toLowerCase()].map((letter) => letter.charCodeAt(0) - A) : [shift];
}

/** The message with each of its letters shifted back; spaces and punctuation do not use a shift. */
export function decipher(message, shifts) {
  let n = 0;
  return [...message].map((char) => (/[a-z]/i.test(char) ? shiftBack(char, shifts[n++ % shifts.length]) : char)).join("");
}
