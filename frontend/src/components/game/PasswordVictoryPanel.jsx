function PasswordVictoryPanel({
  passwordInput,
  isGameComplete,
  onPasswordChange,
  onPasswordSubmit,
  onFinish,
}) {
  return (
    <div className="password-victory-panel">
      {!isGameComplete && (
        <div className="password-input-group">
          <input
            type="text"
            value={passwordInput}
            onChange={(e) => onPasswordChange(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === "Enter") onPasswordSubmit();
            }}
            placeholder="Dernier mot du texte décodé"
          />
          <button className="password-submit-btn" onClick={onPasswordSubmit}>
            ✓
          </button>
        </div>
      )}
      <button
        className={`btn-finish-game ${isGameComplete ? "enabled" : "disabled"}`}
        onClick={onFinish}
        disabled={!isGameComplete}
      >
        {isGameComplete ? "🎉 Terminer la partie" : "🔒 Partie non terminée"}
      </button>
    </div>
  );
}

export default PasswordVictoryPanel;
