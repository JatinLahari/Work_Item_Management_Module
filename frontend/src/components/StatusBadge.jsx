const STATUS = {
  "todo":        "bg-slate-100 text-slate-600",
  "in-progress": "bg-blue-100 text-blue-700",
  "review":      "bg-amber-100 text-amber-700",
  "done":        "bg-green-100 text-green-700",
};

const PRIORITY = {
  "low":      "bg-green-50 text-green-700",
  "medium":   "bg-yellow-50 text-yellow-700",
  "high":     "bg-orange-50 text-orange-700",
  "critical": "bg-red-50 text-red-700",
};

export function StatusBadge({ status }) {
  return (
    <span className={`text-[11px] font-bold uppercase tracking-wide px-3 py-0.5 rounded-full ${STATUS[status] || STATUS["todo"]}`}>
      {status}
    </span>
  );
}

export function PriorityBadge({ priority }) {
  return (
    <span className={`text-[11px] font-bold uppercase tracking-wide px-3 py-0.5 rounded-full ${PRIORITY[priority] || PRIORITY["medium"]}`}>
      {priority}
    </span>
  );
}
