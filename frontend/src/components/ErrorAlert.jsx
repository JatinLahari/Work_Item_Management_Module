export default function ErrorAlert({ message, onRetry }) {
  return (
    <div className="flex items-center justify-between bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 mb-5">
      <span className="text-sm">⚠️ {message}</span>
      {onRetry && (
        <button
          onClick={onRetry}
          className="bg-red-600 hover:bg-red-700 text-white text-xs font-semibold px-3 py-1.5 rounded-md transition-colors"
        >
          Retry
        </button>
      )}
    </div>
  );
}
