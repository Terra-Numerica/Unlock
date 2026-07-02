import Chronometre from "../Chronometre";
import logoAbandon from "../../assets/abandonner.png";
import logoAudio from "../../assets/audio.png";

function GameHeader({
  temps,
  isMuted,
  onToggleMute,
  onQuit,
  onToggleHistory,
}) {
  return (
    <>
      <div className="chrono-container">
        <Chronometre time={temps} />
      </div>

      <button
        className="btn-history"
        onClick={onToggleHistory}
        title="Historique des cartes supprimées"
      >
        <span className="history-icon">📜</span>
        <span className="history-text">
          Historique
          <br />
          cartes supprimées
        </span>
      </button>

      <div className="audio-control" onClick={onToggleMute}>
        <img
          src={logoAudio}
          alt="Audio Toggle"
          className={`audio-icon ${isMuted ? "muted" : ""}`}
        />
      </div>

      <img
        src={logoAbandon}
        alt="Quitter la partie"
        className="btn-abandon"
        onClick={onQuit}
      />
    </>
  );
}

export default GameHeader;
