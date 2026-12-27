import { getHint, hintPenalty } from "../../game/cardsMeta";

function HintModal({
  activeHintCard,
  hintState,
  currentLang,
  onClose,
  onNext,
  onSkip,
}) {
  const hint = getHint(activeHintCard);
  if (!hint) return null;

  const stepCount = hintState[activeHintCard];

  return (
    <div className="hint-modal-overlay" onClick={onClose}>
      <div
        className="hint-modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="hint-title">{hint.title}</h2>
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
              {currentLang === "fr" ? "Indice suivant" : "Next hint"}
            </button>
          ) : (
            <button onClick={onSkip} className="btn-skip-puzzle">
              {currentLang === "fr"
                ? `Révéler la solution (-${hintPenalty()} min)`
                : `Reveal solution (-${hintPenalty()} min)`}
            </button>
          )}
          <button onClick={onClose}>
            {currentLang === "fr" ? "Fermer" : "Close"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default HintModal;
