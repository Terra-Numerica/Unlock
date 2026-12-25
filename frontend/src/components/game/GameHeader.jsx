import Chronometre from "../Chronometre";
import CustomAlert from "./CustomAlert";
import logoAbandon from "../../assets/abandonner.png";
import logoAudio from "../../assets/audio.png";

// Top HUD of the game page: timer + journal on the left, feedback message in the
// middle, then the answer panel (children) and the sound / quit controls.
function GameHeader({
  temps,
  isMuted,
  historyCount,
  customAlert,
  onToggleMute,
  onQuit,
  onToggleHistory,
  backLabel,
  onBack,
  children,
}) {
  return (
    <header className="game-hud">
      <div className="hud-left">
        <Chronometre time={temps} />

        <button
          className="hud-btn hud-history"
          onClick={onToggleHistory}
          title="Cartes retirées par le jeu"
          aria-label="Cartes retirées par le jeu"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M4 5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2V5z" />
            <path d="M4 20a2 2 0 0 0 2 2h13v-4" />
            <path d="M9 8h6M9 12h6" />
          </svg>
          <span className="hud-history-label">Cartes retirées</span>
          {historyCount > 0 && <span className="hud-badge">{historyCount}</span>}
        </button>

        <button
          className="hud-btn hud-back"
          onClick={onBack}
          disabled={backLabel === null}
          title={backLabel === null ? "Retour (aucune carte précédente)" : `Revenir à la carte ${backLabel}`}
          aria-label={backLabel === null ? "Retour : aucune carte précédente" : `Revenir à la carte ${backLabel}`}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M19 12H5M11 6l-6 6 6 6" />
          </svg>
          <span className="hud-history-label">Retour</span>
        </button>
      </div>

      <div className="hud-feedback" aria-live="polite">
        <CustomAlert show={customAlert.show} message={customAlert.message} />
      </div>

      <div className="hud-answer">{children}</div>

      <div className="hud-tools">
        <button
          className="hud-btn"
          onClick={onToggleMute}
          aria-label={isMuted ? "Activer le son" : "Couper le son"}
          aria-pressed={isMuted}
          title={isMuted ? "Activer le son" : "Couper le son"}
        >
          <img
            src={logoAudio}
            alt=""
            className={`audio-icon ${isMuted ? "muted" : ""}`}
          />
        </button>
        <button
          className="hud-btn hud-quit"
          onClick={onQuit}
          aria-label="Quitter la partie"
          title="Quitter la partie"
        >
          <img src={logoAbandon} alt="" />
        </button>
      </div>
    </header>
  );
}

export default GameHeader;
