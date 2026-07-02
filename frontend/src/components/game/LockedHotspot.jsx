function LockedHotspot({
  className,
  locked,
  tooltip,
  onClick,
  children,
}) {
  return (
    <div
      className={`hotspot ${className} ${locked ? "locked" : ""}`.trim()}
      onClick={(e) => {
        e.stopPropagation();
        if (locked) return;
        onClick?.(e);
      }}
    >
      {locked && tooltip && <span className="tooltip">{tooltip}</span>}
      {children}
    </div>
  );
}

export default LockedHotspot;
