import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import WorkItemForm from "../components/WorkItemForm";
import Loader from "../components/Loader";
import { getWorkItem, createWorkItem, updateWorkItem } from "../api/workItemApi";

export default function WorkItemFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [initial, setInitial]         = useState(null);
  const [fetchLoading, setFetchLoading] = useState(isEdit);
  const [saveLoading, setSaveLoading]   = useState(false);
  const [serverError, setServerError]   = useState(null);

  useEffect(() => {
    if (isEdit) {
      getWorkItem(id)
        .then((r) => setInitial(r.data.data))
        .catch(() => navigate("/"))
        .finally(() => setFetchLoading(false));
    }
  }, [id]);

  const handleSubmit = async (data) => {
    setSaveLoading(true); setServerError(null);
    try {
      if (isEdit) await updateWorkItem(id, data);
      else await createWorkItem(data);
      navigate(isEdit ? `/items/${id}` : "/");
    } catch (err) {
      setServerError(err.message);
    } finally {
      setSaveLoading(false);
    }
  };

  if (fetchLoading) return <Loader />;

  return (
    <div className="max-w-xl mx-auto px-5 py-8">
      <button
        onClick={() => navigate(-1)}
        className="text-blue-500 hover:text-blue-700 font-semibold text-sm mb-5 transition-colors"
      >
        ← Back
      </button>

      <h1 className="text-2xl font-extrabold text-slate-900 mb-6">
        {isEdit ? "Edit Work Item" : "Create Work Item"}
      </h1>

      {serverError && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 mb-5 text-sm">
          ⚠️ {serverError}
        </div>
      )}

      <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-7">
        <WorkItemForm
          initial={initial || {}}
          onSubmit={handleSubmit}
          onCancel={() => navigate(-1)}
          loading={saveLoading}
        />
      </div>
    </div>
  );
}
