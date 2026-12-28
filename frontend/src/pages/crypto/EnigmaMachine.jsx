// The drawing of the machine in the animation (EnigmaDemo.jsx), laid out as in a real Enigma: the reflector on the
// left, rotor 1 (the one which turns at each letter) on the right, next to the keyboard and the lamps. The current
// goes to the left on the upper wire and comes back on the lower one.
const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const TOP = 74; // upper wire, the way in
const BOTTOM = 166; // lower wire, the way back
const ROTOR_X = { 3: 170, 2: 290, 1: 410 }; // left side of each rotor
const WIDTH = 70; // of a rotor

// The eight pieces of wire, in the order the current goes through them: from x, to x, height
const WIRES = [
  [540, 480, TOP], [410, 360, TOP], [290, 240, TOP], [170, 100, TOP],
  [100, 170, BOTTOM], [240, 290, BOTTOM], [360, 410, BOTTOM], [480, 540, BOTTOM],
];

/**
 * `path`: the letter typed then what it becomes after each part; `reached`: how many of its letters the current has
 * been given so far (0 to 8); `part`: what it is going through ("key", "lamp", 1, 2, 3 or "reflector");
 * `turning`: rotor 1 is moving one notch;
 * `positions`: how many notches each rotor has turned.
 */
function EnigmaMachine({ path, reached, part, positions, turning, labels }) {
  const on = (name) => (part === name ? " is-on" : "");
  const lampLit = part === "lamp";
  return (
    <svg className="enigma-machine" viewBox="0 0 640 214" role="img" aria-label={labels.machine}>
      {WIRES.map(([from, to, y], i) => {
        const lit = i < reached;
        const head = to < from ? 1 : -1; // the arrow points where the current goes
        return (
          <g key={i} className={`enigma-wire${lit ? " is-lit" : ""}`}>
            <line x1={from} y1={y} x2={to} y2={y} />
            <path d={`M${to + 8 * head} ${y - 5}L${to} ${y}L${to + 8 * head} ${y + 5}`} />
            <circle cx={(from + to) / 2} cy={y} r="14" />
            <text x={(from + to) / 2} y={y + 6}>{lit ? path[i] : "·"}</text>
          </g>
        );
      })}

      <g className={`enigma-part${on("reflector")}`}>
        <path d={`M100 44H58Q34 44 34 70V170Q34 196 58 196H100Z`} />
        <path className="enigma-uturn" d={`M100 ${TOP}H74Q56 ${TOP} 56 ${TOP + 22}V${BOTTOM - 22}Q56 ${BOTTOM} 74 ${BOTTOM}H100`} />
        <text x="67" y="26">{labels.mirror}</text>
      </g>

      {[3, 2, 1].map((number) => {
        const x = ROTOR_X[number];
        const notch = positions[number - 1];
        return (
          <g key={number} className={`enigma-part${on(number)}${number === 1 && turning ? " is-turning" : ""}`}>
            <rect x={x} y="44" width={WIDTH} height="152" rx="16" />
            {/* the ridged thumb wheel: its ridges shift when the rotor turns */}
            {Array.from({ length: 12 }, (_, i) => (
              <line key={i} className="enigma-ridge" x1={x + 6} x2={x + 20} y1={52 + i * 12 + (notch % 2) * 6} y2={52 + i * 12 + (notch % 2) * 6} />
            ))}
            <rect className="enigma-window" x={x + 26} y="104" width="34" height="32" rx="5" />
            <text className="enigma-position" x={x + 43} y="127">{ALPHABET[notch]}</text>
            <text x={x + WIDTH / 2} y="26">{`Rotor ${number}`}</text>
            {number === 1 && turning && (
              <text className="enigma-turn-arrow" x={x + 43} y="86">
                ↻
              </text>
            )}
          </g>
        );
      })}

      <g className={`enigma-part${on("key")}${on("lamp")}`}>
        <rect x="540" y="44" width="92" height="152" rx="12" />
        <circle className="enigma-key" cx="586" cy={TOP} r="20" />
        <text className="enigma-position" x="586" y={TOP + 7}>{path[0]}</text>
        <circle className={`enigma-lamp${lampLit ? " is-lit" : ""}`} cx="586" cy={BOTTOM} r="20" />
        <text className={`enigma-position${lampLit ? " enigma-lit-letter" : ""}`} x="586" y={BOTTOM + 7}>{lampLit ? path[7] : ""}</text>
        <text className="enigma-small" x="586" y="116">{labels.keyboard}</text>
        <text className="enigma-small" x="586" y="136">{labels.lamp}</text>
      </g>
    </svg>
  );
}

export default EnigmaMachine;
