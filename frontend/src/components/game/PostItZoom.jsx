import { getProp } from "../../game/props";

/** Full-screen post-it: the text is generated, so it always matches what the machine does. */
function PostItZoom({ name, onClose }) {
  const postIt = getProp(name);
  if (!postIt) return null;

  return (
    <div className="overlay-postit" onClick={onClose}>
      <div className="postit-zoom" role="dialog" aria-label={postIt.title} onClick={(e) => e.stopPropagation()}>
        <button type="button" className="close-btn" onClick={onClose} aria-label="Fermer">
          ×
        </button>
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
