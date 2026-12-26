// Generates the SVG pictures of the laptop keyboard of the professor's computer (/crypto).
//
//   node assets-src/keyboard/make-keyboard.mjs          (from frontend/)
//
// Writes src/assets/laptop-keyboard.svg (AZERTY, the one used by the page) and
// src/assets/laptop-keyboard-en.svg (QWERTY, used by the English version). To change a layout, edit the tables below:
// a key is [legend, width in key units], every row must add up to 15 units.
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const out = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "src", "assets");

const WIDTH = 1000;
const UNIT = WIDTH / 15; // width of a standard key, gap included
const GAP = 5;

const chars = (text, width = 1) => [...text].map((c) => [c, width]);
const fnRow = [["Esc", 1], ...Array.from({ length: 12 }, (_, i) => [`F${i + 1}`, 1]), ["", 2]]; // 2 = power key
const bottomRow = (altLabel) => [
  ["Ctrl", 1.5], ["", 1.25], ["Alt", 1.5], ["", 6.5], [altLabel, 1.5], ["", 1.25], ["Ctrl", 1.5],
];

const LAYOUTS = {
  // [height, keys]: the function row is lower than the others
  azerty: [
    [34, fnRow],
    [56, [...["²", "&", "é", '"', "'", "(", "-", "è", "_", "ç", "à", ")", "="].map((c) => [c, 1]), ["⌫", 2]]],
    [56, [["Tab", 1.5], ...chars("AZERTYUIOP^$"), ["", 1.5]]],
    [56, [["Maj", 1.75], ...chars("QSDFGHJKLM"), ["ù", 1], ["*", 1], ["Entrée", 1.25]]],
    [56, [["Shift", 1.25], ["<", 1], ...chars("WXCVBN,;:!"), ["Shift", 2.75]]],
    [56, bottomRow("Alt Gr")],
  ],
  qwerty: [
    [34, fnRow],
    [56, [...chars("`1234567890-="), ["⌫", 2]]],
    [56, [["Tab", 1.5], ...chars("QWERTYUIOP[]"), ["\\", 1.5]]],
    [56, [["Caps", 1.75], ...chars("ASDFGHJKL;'"), ["Enter", 2.25]]],
    [56, [["Shift", 2.25], ...chars("ZXCVBNM,./"), ["Shift", 2.75]]],
    [56, bottomRow("Alt")],
  ],
};

const escapeXml = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function keyboardSvg(rows) {
  for (const [, keys] of rows) {
    const total = keys.reduce((sum, [, w]) => sum + w, 0);
    if (Math.abs(total - 15) > 1e-6) throw new Error(`A row adds up to ${total} units instead of 15`);
  }
  const height = rows.reduce((sum, [h]) => sum + h, 0) + GAP * (rows.length + 1);
  const svg = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${height}" width="${WIDTH}" height="${height}">`,
    '<defs><linearGradient id="k" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4b4f59"/><stop offset="1" stop-color="#30333b"/></linearGradient></defs>',
    `<rect width="${WIDTH}" height="${height}" rx="10" fill="#14151a"/>`,
  ];
  let y = GAP;
  for (const [h, keys] of rows) {
    let x = GAP / 2;
    for (const [label, w] of keys) {
      const kw = w * UNIT - GAP;
      const left = x + GAP / 2;
      svg.push(`<rect x="${left.toFixed(1)}" y="${y}" width="${kw.toFixed(1)}" height="${h}" rx="6" fill="url(#k)" stroke="#1b1c21" stroke-width="1"/>`);
      svg.push(`<rect x="${(left + 2).toFixed(1)}" y="${y + 1.5}" width="${(kw - 4).toFixed(1)}" height="2" rx="1" fill="#ffffff" opacity=".12"/>`);
      if (label) {
        const size = h < 40 ? 12 : label.length === 1 ? 17 : 13;
        svg.push(`<text x="${(left + kw / 2).toFixed(1)}" y="${(y + h / 2 + size * 0.35).toFixed(1)}" text-anchor="middle" font-family="Arial,sans-serif" font-size="${size}" font-weight="bold" fill="#aab4c0">${escapeXml(label)}</text>`);
      }
      x += w * UNIT;
    }
    y += h + GAP;
  }
  svg.push("</svg>");
  return svg.join("\n");
}

writeFileSync(join(out, "laptop-keyboard.svg"), keyboardSvg(LAYOUTS.azerty));
writeFileSync(join(out, "laptop-keyboard-en.svg"), keyboardSvg(LAYOUTS.qwerty));
console.log("laptop-keyboard.svg (AZERTY) and laptop-keyboard-en.svg (QWERTY) written in src/assets");
