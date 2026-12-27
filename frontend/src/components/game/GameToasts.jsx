import CustomAlert, { Toast } from "./CustomAlert";

/** Messages of the game, and which teammates are busy on a puzzle window. */
function GameToasts({ teammates, alert, t }) {
  return (
    <div className="game-toasts">
      {teammates.map((p) => (
        <Toast key={p.pseudo}>
          {p.pseudo} {t.team.tools[p.tool]}
        </Toast>
      ))}
      <CustomAlert
        show={alert.show}
        message={alert.message}
        level={alert.level}
        duration={alert.duration}
        id={alert.key}
      />
    </div>
  );
}

export default GameToasts;
