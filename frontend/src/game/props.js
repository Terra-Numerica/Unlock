import { CARD_ROTORS } from "../pages/crypto/enigmaOptions";

// Lengths of the lines of each rotor on its post-it
const ROTOR_LINES = { 1: [19, 7], 2: [11, 10, 5], 3: [10, 9, 7] };

/** Text of a post-it: its title and its lines, built from the wiring the Enigma really uses. */
export function rotorPostIt(n) {
  const wiring = CARD_ROTORS[n];
  let from = 0;
  return {
    heading: "Enigma", // the machine the rotor belongs to
    title: `Rotor ${n} :`,
    lines: ROTOR_LINES[n].map((length) => {
      const line = wiring.slice(from, from + length);
      from += length;
      return line;
    }),
  };
}

/** Zoomable props: name used by `prop:` markers in cards.yml -> post-it to display. */
export function getProp(name) {
  const match = /^rotor-(\d)$/.exec(name);
  return match && CARD_ROTORS[match[1]] ? rotorPostIt(Number(match[1])) : null;
}
