import { STATUSES } from "../utils/format.js";

function FilterBar({ filters, onChange }) {
  function handleChange(e) {
    onChange({ ...filters, [e.target.name]: e.target.value });
  }

  return (
    <div className="filter-bar">
      <input
        name="q"
        placeholder="Search company or position"
        value={filters.q}
        onChange={handleChange}
      />

      <select name="status" value={filters.status} onChange={handleChange}>
        <option value="">Status: All</option>
        {STATUSES.map((status) => (
          <option key={status} value={status}>
            {status}
          </option>
        ))}
      </select>

      <select name="sort" value={filters.sort} onChange={handleChange}>
        <option value="deadline">Sort: Deadline, soonest</option>
        <option value="-deadline">Sort: Deadline, latest</option>
        <option value="">Sort: Newest added</option>
      </select>
    </div>
  );
}

export default FilterBar;
