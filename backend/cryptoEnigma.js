/**
 * Port fidèle de decryptage/enigma/views.py (Enigma + vérification rotors).
 */

function verifAlphabet(chaine) {
  if (!chaine || typeof chaine !== "string") return false;
  const lower = chaine.toLowerCase();
  const caracteres = new Set([...lower].filter((c) => /[a-z]/.test(c)));
  return caracteres.size === 26;
}

function avanceRotor(rotor) {
  return rotor.slice(1) + rotor[0];
}

function enigma(message, rotor1, rotor2, rotor3, reflector, rotorPositions) {
  const alphabet = "abcdefghijklmnopqrstuvwxyz";
  let r1 = rotor1.toLowerCase();
  let r2 = rotor2.toLowerCase();
  let r3 = rotor3.toLowerCase();
  const ref = reflector.toLowerCase();

  const findIndex = (letter) => alphabet.indexOf(letter);

  const codeLettreRotor = (index, rotor) => rotor[index];

  const reflectLettre = (letter) => {
    const index = alphabet.indexOf(letter.toLowerCase());
    return ref[index];
  };

  let rotor1Pos = rotorPositions[0];
  let rotor2Pos = rotorPositions[1];
  let rotor3Pos = rotorPositions[2];

  r1 = r1.slice(26 - rotor1Pos) + r1.slice(0, 26 - rotor1Pos);
  r2 = r2.slice(26 - rotor2Pos) + r2.slice(0, 26 - rotor2Pos);
  r3 = r3.slice(26 - rotor3Pos) + r3.slice(0, 26 - rotor3Pos);

  let codedMessage = "";

  for (const char of message) {
    if (!/[a-zA-Z]/.test(char)) {
      codedMessage += char;
      continue;
    }

    let letter = char.toLowerCase();

    let index = findIndex(letter);
    letter = codeLettreRotor(index, r1);
    index = findIndex(letter);
    letter = codeLettreRotor(index, r2);
    index = findIndex(letter);
    letter = codeLettreRotor(index, r3);

    letter = reflectLettre(letter);

    index = r3.indexOf(letter);
    letter = alphabet[index];
    index = r2.indexOf(letter);
    letter = alphabet[index];
    index = r1.indexOf(letter);
    letter = alphabet[index];

    codedMessage += letter;

    r1 = avanceRotor(r1);
    rotor1Pos = (rotor1Pos + 1) % 26;

    if (rotor1Pos === 0) {
      r2 = avanceRotor(r2);
      rotor2Pos = (rotor2Pos + 1) % 26;
      if (rotor2Pos === 0) {
        r3 = avanceRotor(r3);
        rotor3Pos = (rotor3Pos + 1) % 26;
      }
    }
  }

  return codedMessage;
}

module.exports = { enigma, verifAlphabet };
