import { formatTime } from "../utils/time";

const Chrono = ({ time }) => (
  <div className="chrono-badge">⏱ {formatTime(time).padStart(5, "0")}</div>
);

export default Chrono;
