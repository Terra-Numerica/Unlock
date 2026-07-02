function GameOverModal({ show, t }) {
  if (!show) return null;

  return (
    <div className="game-over-overlay">
      <div className="game-over-content">
        <p>
          {t.gameOver.line1} <br />
          {t.gameOver.line2}
        </p>
      </div>
    </div>
  );
}

export default GameOverModal;
