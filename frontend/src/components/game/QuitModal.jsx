function QuitModal({ show, onConfirm, onCancel, t }) {
  if (!show) return null;

  return (
    <div className="quit-modal-overlay">
      <div className="quit-modal-content">
        <h2>{t.quitModal.title}</h2>
        <div className="quit-modal-buttons">
          <button className="btn-oui" onClick={onConfirm}>
            {t.quitModal.yes}
          </button>
          <button className="btn-non" onClick={onCancel}>
            {t.quitModal.no}
          </button>
        </div>
      </div>
    </div>
  );
}

export default QuitModal;
