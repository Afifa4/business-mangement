/** Small colored badge for project status (Pending, In Progress, Completed). */
const statusStyles = {
  Pending: "bg-amber-100 text-amber-800",
  "In Progress": "bg-teal-100 text-teal-800",
  Completed: "bg-green-100 text-green-800",
};

export default function StatusBadge({ status }) {
  const style = statusStyles[status] || "bg-slate-100 text-slate-800";
  return (
    <span
      className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${style}`}
    >
      {status || "Pending"}
    </span>
  );
}
