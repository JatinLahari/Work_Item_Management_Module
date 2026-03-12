import { useState } from "react";

const DEFAULTS = {
  title: "", description: "", status: "todo",
  priority: "medium", dueDate: "", assignedTo: "", tags: ""
};

const inputCls = "w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-blue-400";

export default function WorkItemForm({ initial = {}, onSubmit, onCancel, loading }) {
  const [form, setForm] = useState({
    ...DEFAULTS, ...initial,
    tags: (initial.tags || []).join(", "),
    dueDate: initial.dueDate ? initial.dueDate.substring(0, 10) : ""
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = "Title is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      ...form,
      tags: form.tags ? form.tags.split(",").map((t) => t.trim()).filter(Boolean) : [],
      dueDate: form.dueDate || null,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">

      {/* Title */}
      <Field label="Title *" error={errors.title}>
        <input
          value={form.title} onChange={set("title")}
          placeholder="Enter work item title"
          className={`${inputCls} ${errors.title ? "border-red-400 focus:ring-red-200" : ""}`}
        />
      </Field>

      {/* Description */}
      <Field label="Description">
        <textarea
          value={form.description} onChange={set("description")}
          rows={3} placeholder="Describe the work item…"
          className={`${inputCls} resize-y`}
        />
      </Field>

      {/* Status + Priority */}
      <div className="grid grid-cols-2 gap-4">
        <Field label="Status">
          <select value={form.status} onChange={set("status")} className={inputCls}>
            {["todo", "in-progress", "review", "done"].map((s) => <option key={s}>{s}</option>)}
          </select>
        </Field>
        <Field label="Priority">
          <select value={form.priority} onChange={set("priority")} className={inputCls}>
            {["low", "medium", "high", "critical"].map((p) => <option key={p}>{p}</option>)}
          </select>
        </Field>
      </div>

      {/* Due Date + Assigned To */}
      <div className="grid grid-cols-2 gap-4">
        <Field label="Due Date">
          <input type="date" value={form.dueDate} onChange={set("dueDate")} className={inputCls} />
        </Field>
        <Field label="Assigned To">
          <input value={form.assignedTo} onChange={set("assignedTo")} placeholder="Name or ID" className={inputCls} />
        </Field>
      </div>

      {/* Tags */}
      <Field label="Tags" hint="Comma separated — e.g. bug, frontend, urgent">
        <input value={form.tags} onChange={set("tags")} placeholder="bug, frontend, urgent" className={inputCls} />
      </Field>

      {/* Buttons */}
      <div className="flex gap-3 pt-1">
        <button
          type="submit" disabled={loading}
          className="bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 text-white font-bold px-7 py-2.5 rounded-lg text-sm transition-colors"
        >
          {loading ? "Saving…" : "Save Item"}
        </button>
        <button
          type="button" onClick={onCancel}
          className="bg-slate-100 hover:bg-slate-200 text-slate-600 font-semibold px-6 py-2.5 rounded-lg text-sm transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

function Field({ label, error, hint, children }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-semibold text-slate-700">{label}</label>
      {children}
      {hint && <p className="text-xs text-slate-400">{hint}</p>}
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}
