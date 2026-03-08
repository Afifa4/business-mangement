/** Dropdown to filter by status. Parent holds value in useState and passes onChange. */
const STATUS_OPTIONS = ['', 'Pending', 'In Progress', 'Completed'];

export default function FilterDropdown({ value, onChange, label = 'Status' }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="px-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none"
    >
      <option value="">All {label}s</option>
      {STATUS_OPTIONS.filter(Boolean).map((s) => (
        <option key={s} value={s}>{s}</option>
      ))}
    </select>
  );
}
