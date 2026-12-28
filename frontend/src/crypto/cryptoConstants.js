/** Texte chiffré initial (ex-analyseFreq Django). */
export const TEXTE_ORIGINAL =
  "\tInymh ! Rz d'zbyfb lya eyrfkz oyfa mhsa ymzj efdykzozdb nzsaaf y pzrhpzn bhsa kza ozaaytza csags'y k'zbylz efdykz. Ezkfrfbybfhda. Mhsa mhsa pzoydpzj lzsb zbnz gsf mhsa y pfb gsz mhsa pzmfzj bnhsmzn kz rhnnftz pz k'zqyozd pz pzoyfd. Zb ifzd r'zbyfb ohf. Zd zeezb, k'zqyozd zbyfb df lksa df ohfda gsz rz gsz mhsa mzdzj pz eyfnz. Afdrznza ezkfrfbybfhda ysq chszsna, mhsa ymzj phdr ybbzfdb ky dhbz oyqfoykz !";

/** Mot de passe de l’ordinateur du professeur (écran verrouillé de /crypto). */
export const CRYPTO_PASSWORD = "lune1969";

/** The password is a riddle: capitals, spaces and hyphens do not matter, nor the language of the moon. */
export function isComputerPassword(input) {
  const typed = input.toLowerCase().replace(/[\s-]/g, "");
  return typed === CRYPTO_PASSWORD || typed === CRYPTO_PASSWORD.replace("lune", "moon");
}

/** Password of the frequency analysis: what Enigma makes of the secret word of the course file. */
export const ANALYSIS_PASSWORD = "frequence";

/** Capitals, spaces and accents do not matter, nor the language. */
export function isAnalysisPassword(input) {
  const typed = input.normalize("NFD").replace(/[^a-z]/gi, "").toLowerCase();
  return typed === ANALYSIS_PASSWORD || typed === "frequency";
}

/** Wrong passwords after which a clue is shown, then after which the password can be had for a penalty. */
export const PASSWORD_CLUE_AFTER = 3;
export const PASSWORD_SALE_AFTER = 5;

/** Clé sessionStorage : l’ordinateur a été déverrouillé dans cet onglet. */
export const CRYPTO_UNLOCK_KEY = "unlock_crypto_ok";

/** Référence français (%) triée par fréquence décroissante — logique Django. */
const ALPHABET_REF = {
  e: 15.87,
  a: 9.42,
  i: 8.41,
  s: 7.9,
  n: 7.15,
  r: 6.46,
  t: 7.26,
  o: 5.14,
  l: 5.34,
  u: 6.24,
  m: 3.24,
  d: 3.39,
  c: 2.64,
  p: 2.86,
  v: 2.15,
  q: 1.06,
  f: 0.95,
  b: 1.02,
  g: 1.04,
  h: 0.77,
  j: 0.89,
  z: 0.32,
  x: 0.3,
  y: 0.24,
  w: 0.0001,
  k: 0.01,
};

export function sortedRefFrequencies() {
  return Object.fromEntries(
    Object.entries(ALPHABET_REF).sort((a, b) => b[1] - a[1]),
  );
}

export function changeLettre(chaine, a, b) {
  let chaineMod = "";
  const aLower = a.toLowerCase();
  const bLower = b.toLowerCase();
  for (const letter of chaine) {
    if (!/[a-zA-Z]/.test(letter)) {
      chaineMod += letter;
    } else if (letter.toLowerCase() === aLower) {
      chaineMod += letter === letter.toLowerCase() ? bLower : b.toUpperCase();
    } else if (letter.toLowerCase() === bLower) {
      chaineMod += letter === letter.toLowerCase() ? aLower : a.toUpperCase();
    } else {
      chaineMod += letter;
    }
  }
  return chaineMod;
}

/**
 * An exchange asked by the player: letter `a` of the current text should be `b`. Returns the new text, the letters
 * now `placed` (the ones the player has decided on) and `moved`: the placed letter this exchange undid, with what
 * it became, or null. Giving the same letter twice marks it as right. Anything but two letters changes nothing.
 */
export function applySwap({ text, placed }, a, b) {
  const source = a.trim().toLowerCase();
  const target = b.trim().toLowerCase();
  if (!/^[a-z]$/.test(source) || !/^[a-z]$/.test(target)) return { text, placed, moved: null };
  // `target` takes the place of `source`, and `source` goes where `target` was
  const moved = source !== target && placed.includes(target) ? { letter: target, to: source } : null;
  return {
    text: changeLettre(text, source, target),
    placed: [...placed.filter((letter) => letter !== source && letter !== target), target],
    moved,
  };
}

/** Share of each letter among the letters of the text (%), like the reference: spaces and punctuation aside. */
export function calculerFrequences(chaine) {
  const frequences = {};
  const n = (chaine.match(/[a-z]/gi) || []).length;
  for (const caractere of chaine.toLowerCase()) {
    if (!/[a-z]/.test(caractere)) continue;
    frequences[caractere] = (frequences[caractere] || 0) + 1;
  }
  for (const c of Object.keys(frequences)) {
    frequences[c] = Math.round((100 * frequences[c]) / n * 100) / 100;
  }
  const dictionnaireTrie = Object.fromEntries(
    Object.entries(frequences).sort((a, b) => b[1] - a[1]),
  );
  return dictionnaireTrie;
}
