import { useState } from "react";
import { useNavigate } from "react-router-dom";
import FilterBar from "../components/FilterBar";
import WorkItemCard from "../components/WorkItemCard";
import Loader from "../components/Loader";
import EmptyState from "../components/EmptyState";
import ErrorAlert from "../components/ErrorAlert";
import LoadMoreButton from "../components/LoadMoreButton";
import { useWorkItems } from "../hooks/useWorkItems";

export default function WorkItemListPage() {
  const navigate = useNavigate();
  const [filters, setFilters] = useState({
    status: "", priority: "", search: "",
    sortBy: "createdAt", order: "desc",
  });

  const { items, total, loading, loadingMore, error, hasMore, refetch, loadMore } = useWorkItems(filters);

  return (
    <div className="max-w-4xl mx-auto px-5 py-8">

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Work Items</h1>
          <p className="text-sm text-slate-400 mt-0.5">
            {items.length} of {total} {total === 1 ? "item" : "items"}
          </p>
        </div>
        <button
          onClick={() => navigate("/items/new")}
          className="bg-blue-500 hover:bg-blue-600 text-white font-bold px-5 py-2.5 rounded-xl text-sm shadow-md shadow-blue-200 transition-colors"
        >
          + New Item
        </button>
      </div>

      <FilterBar filters={filters} onChange={setFilters} />

      {error && <ErrorAlert message={error} onRetry={refetch} />}

      {loading ? (
        <Loader />
      ) : items.length === 0 ? (
        <EmptyState
          message={
            filters.search || filters.status || filters.priority
              ? "No items match your filters."
              : "No work items yet. Create your first one!"
          }
          action={{ label: "+ New Item", onClick: () => navigate("/items/new") }}
        />
      ) : (
        <>
          <div className="flex flex-col gap-3">
            {items.map((item) => (
              <WorkItemCard key={item._id} item={item} onRefresh={refetch} />
            ))}
          </div>

          {/* Load More */}
          {hasMore && (
            <LoadMoreButton
              onClick={loadMore}
              loading={loadingMore}
              remaining={total - items.length}
            />
          )}

          {/* All loaded message */}
          {!hasMore && total > 10 && (
            <p className="text-center text-slate-400 text-sm mt-6">
              ✅ All {total} items loaded
            </p>
          )}
        </>
      )}
    </div>
  );
}
