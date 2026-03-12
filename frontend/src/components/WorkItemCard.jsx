import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { StatusBadge, PriorityBadge } from "./StatusBadge";
import ConfirmModal from "./ConfirmModel";
import { updateStatus, deleteWorkItem } from "../api/workItemApi";

export default function WorkItemCard({ item, onRefresh }) {
  const navigate = useNavigate();
  const [showConfirm, setShowConfirm] = useState(false);
  const [statusLoading, setStatusLoading] = useState(false);

  const handleStatusChange = async (e) => {
    e.stopPropagation();
    setStatusLoading(true);
    try {
      await updateStatus(item._id, e.target.value);
      onRefresh();
    } finally {
      setStatusLoading(false);
    }
  };

  const handleDelete = async () => {
    await deleteWorkItem(item._id);
    setShowConfirm(false);
    onRefresh();
  };

  return (
    <>
      {showConfirm && (
        <ConfirmModal
          message={`Are you sure you want to delete "${item.title}"?`}
          onConfirm={handleDelete}
          onCancel={() => setShowConfirm(false)}
        />
      )}

      <div
        onClick={() => navigate(`/items/${item._id}`)}
        className="bg-white border border-slate-200 hover:border-blue-300 rounded-xl p-4 cursor-pointer shadow-sm hover:shadow-md transition-all duration-150"
      >
        {/* Top row */}
        <div className="flex justify-between items-start gap-3 mb-2">
          <h3 className="text-[15px] font-bold text-slate-800 leading-snug">{item.title}</h3>
          <div className="flex gap-2 flex-shrink-0">
            <StatusBadge status={item.status} />
            <PriorityBadge priority={item.priority} />
          </div>
        </div>

        {/* Description */}
        {item.description && (
          <p className="text-sm text-slate-500 leading-relaxed mb-2 line-clamp-2">
            {item.description}
          </p>
        )}

        {/* Tags */}
        {item.tags?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-3">
            {item.tags.map((t) => (
              <span key={t} className="bg-blue-50 text-blue-600 text-[11px] font-medium px-2.5 py-0.5 rounded-full">
                #{t}
              </span>
            ))}
          </div>
        )}

        {/* Meta */}
        <div className="flex justify-between text-xs text-slate-400 mb-3">
          <span>{item.assignedTo ? `👤 ${item.assignedTo}` : "👤 Unassigned"}</span>
          <span>
            {item.dueDate
              ? `📅 ${new Date(item.dueDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}`
              : "📅 No due date"}
          </span>
        </div>

        {/* Actions */}
        <div className="flex gap-2 items-center" onClick={(e) => e.stopPropagation()}>
          <select
            value={item.status}
            onChange={handleStatusChange}
            disabled={statusLoading}
            className="px-2.5 py-1.5 border border-slate-200 rounded-lg text-xs bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-300"
          >
            {["todo", "in-progress", "review", "done"].map((s) => <option key={s}>{s}</option>)}
          </select>
          <button
            onClick={() => navigate(`/items/${item._id}/edit`)}
            className="bg-amber-50 hover:bg-amber-100 text-amber-700 text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors"
          >
            ✏️ Edit
          </button>
          <button
            onClick={() => setShowConfirm(true)}
            className="bg-red-50 hover:bg-red-100 text-red-600 text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors"
          >
            🗑️ Delete
          </button>
        </div>
      </div>
    </>
  );
}
