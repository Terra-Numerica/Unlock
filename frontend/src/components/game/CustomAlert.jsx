// Pictogram of a level of message (same line style as the other icons of the game)
const ICONS = {
  info: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 11v6M12 7.5v.01" />
    </>
  ),
  success: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M7.5 12.5l3 3 6-6.5" />
    </>
  ),
  warning: (
    <>
      <path d="M12 3.5l9.5 16.5h-19z" />
      <path d="M12 10v4.5M12 17.5v.01" />
    </>
  ),
  error: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M8.5 8.5l7 7M15.5 8.5l-7 7" />
    </>
  ),
};

export function LevelIcon({ level }) {
  return (
    <svg
      className="toast-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICONS[level] ?? ICONS.info}
    </svg>
  );
}

// Panel of information of the game: a pictogram for the level, then the message. With `duration`, a bar
// shows the time left; without, the panel stays as long as it is rendered (`Toast` alone).
export function Toast({ level = "info", duration, children }) {
  return (
    <div className={`game-toast game-toast--${level}`} style={duration ? { "--toast-ms": `${duration}ms` } : undefined}>
      <LevelIcon level={level} />
      <span className="toast-text">{children}</span>
      {duration ? <span className="toast-timer" /> : null}
    </div>
  );
}

function CustomAlert({ show, message, level, duration, id }) {
  return (
    <div className="game-toast-slot" aria-live="polite">
      {show && (
        <Toast key={id} level={level} duration={duration}>
          {message}
        </Toast>
      )}
    </div>
  );
}

export default CustomAlert;
