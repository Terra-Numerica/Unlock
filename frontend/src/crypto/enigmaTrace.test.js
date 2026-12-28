import { describe, it, expect } from "vitest";
import { traceEnigma } from "./enigmaTrace";
import { DEFAULT_REFLECTOR, DEMO_ROTORS, ROTOR_OPTIONS, CARD_ROTORS } from "../pages/crypto/enigmaOptions";

const reflector = DEFAULT_REFLECTOR.toUpperCase();
const code = (message) => traceEnigma(message, DEMO_ROTORS, reflector).map((letter) => letter.path.at(-1)).join("");

describe("traceEnigma", () => {
  it("gives what the machine of the server gives, and decodes with the same setting", () => {
    expect(code("EEE")).toBe("HTW"); // as computed by backend/cryptoEnigma.js
    expect(code("HTW")).toBe("EEE");
  });

  it("changes the letter at every step of the example of the animation", () => {
    for (const { path } of traceEnigma("EEE", DEMO_ROTORS, reflector)) {
      path.slice(1).forEach((letter, i) => expect(letter).not.toBe(path[i]));
    }
  });

  it("turns the second rotor after a full turn of the first", () => {
    const letters = traceEnigma("A".repeat(27), DEMO_ROTORS, reflector);
    expect(letters[25].rotors[1]).toBe(DEMO_ROTORS[1]);
    expect(letters[26].rotors[1]).not.toBe(DEMO_ROTORS[1]);
  });

  it("uses rotors of the list which are not the ones of the puzzle", () => {
    for (const rotor of DEMO_ROTORS) {
      expect(ROTOR_OPTIONS).toContain(rotor);
      expect(Object.values(CARD_ROTORS)).not.toContain(rotor);
    }
  });
});
