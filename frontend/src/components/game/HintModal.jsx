import { getFrenchFlag, getHint, hintPenalty } from "../../game/cardsMeta";
import FrenchFlag from "../FrenchFlag";
import { texts } from "../../i18n";

function HintModal({
  activeHintCard,
  hintState,
  currentLang,
  onClose,
  onNext,
  onSkip,
}) {
  const hint = getHint(activeHintCard, currentLang);
  if (!hint) return null;

  const t = texts(currentLang);
  const stepCount = hintState[activeHintCard];

  return (
    <div className="hint-modal-overlay" onClick={onClose}>
      <div
        className="hint-modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="hint-title">
          {hint.title} {currentLang === "en" && getFrenchFlag(activeHintCard) && <FrenchFlag />}
        </h2>
        <div className="hint-steps">
          {Array.from({ length: stepCount }).map((_, i) => (
            <p key={i} className="hint-text fade-in">
              💡 {hint.steps[i]}
            </p>
          ))}
        </div>
        <div className="hint-actions">
          {stepCount < hint.steps.length ? (
            <button onClick={onNext} className="btn-next-hint">
              {t.game.nextHint}
            </button>
          ) : (
            <button onClick={onSkip} className="btn-skip-puzzle">
              {t.game.revealSolution.replace("{minutes}", hintPenalty())}
            </button>
          )}
          <button onClick={onClose}>
            {t.close}
          </button>
        </div>
      </div>
    </div>
  );
}

export default HintModal;
