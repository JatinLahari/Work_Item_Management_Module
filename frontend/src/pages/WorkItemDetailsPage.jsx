import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getWorkItem, deleteWorkItem, updateStatus } from "../api/workItemApi";
import { StatusBadge, PriorityBadge } from "../components/StatusBadge";
import ConfirmModal from "../components/ConfirmModel";
import Loader from "../components/Loader";
import ErrorAlert from "../components/ErrorAlert";

export default function WorkItemDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem]           = useState(null);
  const [loading, setLoading]     = useState(true);
  const [error, setError]         = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);

  const load = () => {
    setLoading(true); setError(null);
    getWorkItem(id)
      .then((r) => setItem(r.data.data))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, [id]);

  const handleStatusChange = async (e) => {
    const res = await updateStatus(id, e.target.value);
    setItem(res.data.data);
  };

  const handleDelete = async () => {
    await deleteWorkItem(id);
    navigate("/");
  };

  if (loading) return <Loader />;
  if (error) return (
    <div className="max-w-2xl mx-auto px-5 py-10">
      <ErrorAlert message={error} onRetry={load} />
    </div>
  );

  return (
    <>
      {showConfirm && (
        <ConfirmModal
          message={`Delete "${item.title}"? This cannot be undone.`}
          onConfirm={handleDelete}
          onCancel={() => setShowConfirm(false)}
        />
      )}

      <div className="max-w-2xl mx-auto px-5 py-8">
        <button
          onClick={() => navigate("/")}
          className="text-blue-500 hover:text-blue-700 font-semibold text-sm mb-5 flex items-center gap-1 transition-colors"
        >
          ← Back to List
        </button>

        <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-7">

          {/* Badges */}
          <div className="flex gap-2 mb-4">
            <StatusBadge status={item.status} />
            <PriorityBadge priority={item.priority} />
          </div>

          {/* Title */}
          <h1 className="text-2xl font-extrabold text-slate-900 mb-3">{item.title}</h1>

          {/* Description */}
          {item.description && (
            <p className="text-slate-500 leading-relaxed text-sm mb-5">{item.description}</p>
          )}

          {/* Tags */}
          {item.tags?.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-5">
              {item.tags.map((t) => (
                <span key={t} className="bg-blue-50 text-blue-600 text-xs font-medium px-3 py-1 rounded-full">
                  #{t}
                </span>
              ))}
            </div>
          )}

          {/* Meta */}
          <div className="border-t border-slate-100 pt-4 flex flex-col divide-y divide-slate-50">
            {[
              ["👤 Assigned To", item.assignedTo || "—"],
              ["📅 Due Date", item.dueDate ? new Date(item.dueDate).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }) : "—"],
              ["🕒 Created", new Date(item.createdAt).toLocaleString()],
              ["✏️ Updated", new Date(item.updatedAt).toLocaleString()],
            ].map(([label, val]) => (
              <div key={label} className="flex py-2.5">
                <span className="w-36 text-xs font-semibold text-slate-400 uppercase tracking-wide">{label}</span>
                <span className="text-sm text-slate-700">{val}</span>
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-3 mt-6 items-center">
            <label className="text-sm font-semibold text-slate-700">Change Status:</label>
            <select
              value={item.status}
              onChange={handleStatusChange}
              className="px-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-300"
            >
              {["todo", "in-progress", "review", "done"].map((s) => <option key={s}>{s}</option>)}
            </select>
            <button
              onClick={() => navigate(`/items/${id}/edit`)}
              className="bg-amber-50 hover:bg-amber-100 text-amber-700 font-bold px-5 py-2 rounded-lg text-sm transition-colors"
            >
              ✏️ Edit
            </button>
            <button
              onClick={() => setShowConfirm(true)}
              className="bg-red-50 hover:bg-red-100 text-red-600 font-bold px-5 py-2 rounded-lg text-sm transition-colors"
            >
              🗑️ Delete
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
