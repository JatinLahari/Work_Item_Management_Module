import { useState, useEffect } from "react";

export default function FilterBar({ filters, onChange }) {
  const [search, setSearch] = useState(filters.search || "");

  useEffect(() => {
    const timer = setTimeout(() => {
      if (search !== filters.search) onChange({ ...filters, search, page: 1 });
    }, 400);
    return () => clearTimeout(timer);
  }, [search]);

  const hasActiveFilters = filters.status || filters.priority || filters.search;

  return (
    <div className="bg-white border border-slate-200 rounded-xl px-4 py-3 flex flex-wrap gap-2 mb-5 items-center shadow-sm">
      <input
        placeholder="Search title, description, assignee…"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="flex-1 min-w-[200px] px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-blue-400"
      />
      <Select
        value={filters.status || ""}
        onChange={(v) => onChange({ ...filters, status: v, page: 1 })}
        options={[
          { label: "All Status", value: "" },
          { label: "Todo", value: "todo" },
          { label: "In Progress", value: "in-progress" },
          { label: "Review", value: "review" },
          { label: "Done", value: "done" },
        ]}
      />
      <Select
        value={filters.priority || ""}
        onChange={(v) => onChange({ ...filters, priority: v, page: 1 })}
        options={[
          { label: "All Priority", value: "" },
          { label: "Low", value: "low" },
          { label: "Medium", value: "medium" },
          { label: "High", value: "high" },
          { label: "Critical", value: "critical" },
        ]}
      />
      <Select
        value={filters.sortBy || "createdAt"}
        onChange={(v) => onChange({ ...filters, sortBy: v })}
        options={[
          { label: "Sort: Created", value: "createdAt" },
          { label: "Sort: Due Date", value: "dueDate" },
          { label: "Sort: Priority", value: "priority" },
          { label: "Sort: Title", value: "title" },
        ]}
      />
      <Select
        value={filters.order || "desc"}
        onChange={(v) => onChange({ ...filters, order: v })}
        options={[
          { label: "↓ Desc", value: "desc" },
          { label: "↑ Asc", value: "asc" },
        ]}
      />
      {hasActiveFilters && (
        <button
          onClick={() => { setSearch(""); onChange({ ...filters, status: "", priority: "", search: "", page: 1 }); }}
          className="bg-red-50 hover:bg-red-100 text-red-600 font-semibold text-sm px-3 py-2 rounded-lg transition-colors"
        >
          ✕ Clear
        </button>
      )}
    </div>
  );
}

function Select({ value, onChange, options }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="px-3 py-2 border border-slate-200 rounded-lg text-sm bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-blue-400"
    >
      {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
    </select>
  );
}
