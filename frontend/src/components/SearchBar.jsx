/** Simple search input - value and onChange are controlled by parent (useState). */
export default function SearchBar({ value, onChange, placeholder = 'Search projects...' }) {
  return (
    <input
      type="search"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full max-w-xs px-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none"
    />
  );
}
