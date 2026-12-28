import { getProp } from "../../game/props";
import { texts } from "../../i18n";
import { useGame } from "../../game/GameContext";

/** Full-screen post-it: the text is generated, so it always matches what the machine does. */
function PostItZoom({ name, onClose }) {
  const { lang } = useGame();
  const t = texts(lang);
  const postIt = getProp(name);
  if (!postIt) return null;

  return (
    <div className="overlay-postit" onClick={onClose}>
      <div className="postit-zoom" role="dialog" aria-label={postIt.title} onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" onClick={onClose} aria-label={t.close}></button>
        <p className="postit-heading">{postIt.heading}</p>
        <p className="postit-title">{postIt.title}</p>
        {postIt.lines.map((line) => (
          <p key={line} className="postit-line">
            {line}
          </p>
        ))}
      </div>
    </div>
  );
}

export default PostItZoom;
