import { STATUSES } from "../utils/format.js";

function StatusBadge({ status, onChange }) {
  return (
    <select
      className={`badge badge-${status.toLowerCase()}`}
      value={status}
      onChange={(e) => onChange(e.target.value)}
    >
      {STATUSES.map((s) => (
        <option key={s} value={s}>
          {s}
        </option>
      ))}
    </select>
  );
}

export default StatusBadge;
