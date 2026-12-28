export const ROTOR_OPTIONS = [
  "AJDKSIRUXBLHWTMCQGZNPYFVOE",
  "AZERTYUIOPMLKJHGFDSQWXCVBN",
  "BDFHJLCPRTXVZNYEIWGAKMUSQO",
  "MLKJHGFDSQAZERTYUIOPNBVCXW",
  "POIUYTREZAQSDFGVCXWHBNJKLM",
  "EKMFLGDQVZNTOWYHXUSPAIBRCJ",
];

export const DEFAULT_REFLECTOR = "yruhqsldpxngokmiebfzcwvjat";

// Rotors of the machine as the cards show them (Rotor 1, 2, 3 of the post-its)
export const CARD_ROTORS = {
  1: ROTOR_OPTIONS[5],
  2: ROTOR_OPTIONS[0],
  3: ROTOR_OPTIONS[2],
};

// Rotors of the animation of the machine: none of the ones of the cards, not to give the puzzle away
export const DEMO_ROTORS = [ROTOR_OPTIONS[1], ROTOR_OPTIONS[3], ROTOR_OPTIONS[4]];
