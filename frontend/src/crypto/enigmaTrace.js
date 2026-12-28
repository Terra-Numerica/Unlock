// The machine of backend/cryptoEnigma.js, telling everything a letter goes through (for the animation). The rotors
// start at their first position; rotor 1 turns after each letter, the next one after a full turn of the previous.
const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const turn = (rotor) => rotor.slice(1) + rotor[0];
const forward = (wiring, letter) => wiring[ALPHABET.indexOf(letter)];
const backward = (wiring, letter) => ALPHABET[wiring.indexOf(letter)];

/**
 * For each letter of `message` (capitals only): the wirings of the rotors used for it, the wirings after they
 * turned, and `path`: the letter typed, then what it becomes after rotors 1, 2, 3, the reflector and rotors 3, 2, 1.
 */
export function traceEnigma(message, rotors, reflector) {
  let wirings = [...rotors];
  const positions = [0, 0, 0];
  return [...message].map((input) => {
    const [r1, r2, r3] = wirings;
    const path = [input];
    for (const [pass, wiring] of [[forward, r1], [forward, r2], [forward, r3], [forward, reflector], [backward, r3], [backward, r2], [backward, r1]]) {
      path.push(pass(wiring, path.at(-1)));
    }
    const used = wirings;
    wirings = [...wirings];
    for (let i = 0; i < 3; i++) {
      wirings[i] = turn(wirings[i]);
      positions[i] = (positions[i] + 1) % 26;
      if (positions[i] !== 0) break;
    }
    return { rotors: used, turned: wirings, path };
  });
}
