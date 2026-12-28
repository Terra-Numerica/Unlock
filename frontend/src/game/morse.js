export const MORSE_CODE = {
  A: ".-", B: "-...", C: "-.-.", D: "-..", E: ".", F: "..-.", G: "--.", H: "....", I: "..",
  J: ".---", K: "-.-", L: ".-..", M: "--", N: "-.", O: "---", P: ".--.", Q: "--.-", R: ".-.",
  S: "...", T: "-", U: "..-", V: "...-", W: ".--", X: "-..-", Y: "-.--", Z: "--..",
  0: "-----", 1: ".----", 2: "..---", 3: "...--", 4: "....-",
  5: ".....", 6: "-....", 7: "--...", 8: "---..", 9: "----.",
};

/** Morse code drawn with dots and dashes. */
export const drawCode = (code) => [...code].map((c) => (c === "." ? "•" : "–")).join(" ");

/**
 * The tones of one character, in units of time: [{ start, length }], and `duration`, after which the next
 * character may start. A dot lasts 1 unit, a dash 3; 1 unit of silence separates them, 3 end the character.
 */
export function morseTones(code) {
  let start = 0;
  const tones = [...code].map((signal) => {
    const tone = { start, length: signal === "." ? 1 : 3 };
    start += tone.length + 1;
    return tone;
  });
  return { tones, duration: start + 2 };
}
