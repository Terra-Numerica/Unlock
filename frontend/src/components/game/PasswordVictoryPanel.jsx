import FrenchFlag from "../FrenchFlag";
import { useGame } from "../../game/GameContext";
import { texts } from "../../i18n";
function PasswordVictoryPanel({
  passwordInput,
  isGameComplete,
  onPasswordChange,
  onPasswordSubmit,
  onFinish,
}) {
  const { lang } = useGame();
  const g = texts(lang).game;

  return (
    <div className="password-victory-panel">
      {isGameComplete ? (
        <button className="btn-finish-game" onClick={onFinish}>
          <svg
            className="btn-finish-icon"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              d="M5 13l4 4L19 7"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          {g.finishGame}
        </button>
      ) : (
        <div className="password-input-group">
          {lang === "en" && <FrenchFlag className="french-flag--field" />}
          <input
            type="text"
            value={passwordInput}
            onChange={(e) => onPasswordChange(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === "Enter") onPasswordSubmit();
            }}
            placeholder={g.finalPlaceholder}
            aria-label={g.finalPlaceholder}
          />
          <button
            className="password-submit-btn"
            onClick={onPasswordSubmit}
            aria-label={g.validate}
          >
            ✓
          </button>
        </div>
      )}
    </div>
  );
}

export default PasswordVictoryPanel;
