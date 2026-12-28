// The little styling of the texts of the game rules (i18n, rulesContent): **bold** and //italic//, both in amber.
const MARKERS = /(\*\*.+?\*\*|\/\/.+?\/\/)/;

/** Cuts a text into its parts: { text, tag } where tag is "strong", "em" or null. A lone marker stays as text. */
export function richParts(text) {
  return text
    .split(MARKERS)
    .filter(Boolean)
    .map((part) => {
      // the capturing split gives the marked parts whole, markers included
      const marked = part.match(/^(\*\*|\/\/)(.+)\1$/);
      if (!marked) return { text: part, tag: null };
      return { text: marked[2], tag: marked[1] === "**" ? "strong" : "em" };
    });
}
