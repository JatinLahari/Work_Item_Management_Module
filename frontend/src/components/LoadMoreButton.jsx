export default function LoadMoreButton({ onClick, loading, remaining }) {
  return (
    <div className="flex flex-col items-center gap-2 mt-6">
      <button
        onClick={onClick}
        disabled={loading}
        className="flex items-center gap-2 bg-white hover:bg-slate-50 disabled:opacity-60 disabled:cursor-not-allowed border border-slate-200 text-slate-700 font-semibold px-8 py-2.5 rounded-xl text-sm shadow-sm hover:shadow transition-all"
      >
        {loading ? (
          <>
            <span className="w-4 h-4 border-2 border-slate-300 border-t-blue-500 rounded-full animate-spin" />
            Loading…
          </>
        ) : (
          <>
            ↓ Show More
            <span className="bg-blue-100 text-blue-600 text-xs font-bold px-2 py-0.5 rounded-full">
              {remaining} left
            </span>
          </>
        )}
      </button>
    </div>
  );
}
