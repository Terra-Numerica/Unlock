function PasswordVictoryPanel({
  passwordInput,
  isGameComplete,
  onPasswordChange,
  onPasswordSubmit,
  onFinish,
}) {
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
          Terminer la partie
        </button>
      ) : (
        <div className="password-input-group">
          <input
            type="text"
            value={passwordInput}
            onChange={(e) => onPasswordChange(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === "Enter") onPasswordSubmit();
            }}
            placeholder="Dernier mot du texte décodé"
            aria-label="Dernier mot du texte décodé"
          />
          <button
            className="password-submit-btn"
            onClick={onPasswordSubmit}
            aria-label="Valider"
          >
            ✓
          </button>
        </div>
      )}
    </div>
  );
}

export default PasswordVictoryPanel;
