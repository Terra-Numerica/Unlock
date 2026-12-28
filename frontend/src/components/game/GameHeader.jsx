import Chronometre from "../Chronometre";
import logoAbandon from "../../assets/abandonner.png";
import SoundIcon from "../SoundIcon";
import { texts } from "../../i18n";
import { useGame } from "../../game/GameContext";

// Top HUD of the game page: timer + journal on the left, then the answer panel (children) and the sound / quit controls.
function GameHeader({
  temps,
  isMuted,
  historyCount,
  onToggleMute,
  onQuit,
  onToggleHistory,
  backLabel,
  onBack,
  onComputer, // null until the computer has been found
  children,
}) {
  const { lang } = useGame();
  const t = texts(lang);
  const g = t.game;
  return (
    <header className="game-hud">
      <div className="hud-left">
        <Chronometre time={temps} />

        <button
          className="hud-btn hud-history"
          onClick={onToggleHistory}
          title={g.removedByGame}
          aria-label={g.removedByGame}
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
          <span className="hud-history-label">{g.removedShort}</span>
          {historyCount > 0 && <span className="hud-badge">{historyCount}</span>}
        </button>

        <button
          className="hud-btn hud-back"
          onClick={onBack}
          disabled={backLabel === null}
          title={backLabel === null ? g.noBackTitle : g.backTo.replace("{card}", backLabel)}
          aria-label={backLabel === null ? g.noBackLabel : g.backTo.replace("{card}", backLabel)}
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
          <span className="hud-history-label">{g.back}</span>
        </button>

        {onComputer && (
          <button className="hud-btn hud-computer" onClick={onComputer} title={g.computer} aria-label={g.computer}>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 5h14v11H5zM2 20h20" />
            </svg>
            <span className="hud-history-label">{g.computer}</span>
          </button>
        )}
      </div>

      <div className="hud-answer">{children}</div>

      <div className="hud-tools">
        <button
          className="hud-btn"
          onClick={onToggleMute}
          aria-label={isMuted ? t.soundOn : t.soundOff}
          aria-pressed={isMuted}
          title={isMuted ? t.soundOn : t.soundOff}
        >
          <SoundIcon muted={isMuted} />
        </button>
        <button
          className="hud-btn hud-quit"
          onClick={onQuit}
          aria-label={g.quitGame}
          title={g.quitGame}
        >
          <img src={logoAbandon} alt="" />
        </button>
      </div>
    </header>
  );
}

export default GameHeader;
