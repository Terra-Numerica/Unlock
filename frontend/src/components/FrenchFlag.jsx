import { en } from "../i18n/en";

/**
 * Small French flag: "the answer is in French". Only the English version shows it (the caller decides).
 * Drawn in SVG because the flag emoji does not render on every system.
 */
export default function FrenchFlag({ className = "", style }) {
  return (
    <span
      className={`french-flag ${className}`}
      style={style}
      role="img"
      aria-label={en.frenchAnswer}
      title={en.frenchAnswer}
    >
      <svg viewBox="0 0 3 2" aria-hidden="true">
        <rect width="1" height="2" fill="#002654" />
        <rect x="1" width="1" height="2" fill="#fff" />
        <rect x="2" width="1" height="2" fill="#ce1126" />
      </svg>
    </span>
  );
}
