const A = "a".charCodeAt(0);

/** The letter `shift` places before in the alphabet, in the same case; anything else is unchanged. */
export function shiftBack(char, shift) {
  if (!/^[a-z]$/i.test(char)) return char;
  const lower = char.toLowerCase();
  const plain = String.fromCharCode(A + ((lower.charCodeAt(0) - A - shift + 26) % 26));
  return char === lower ? plain : plain.toUpperCase();
}
