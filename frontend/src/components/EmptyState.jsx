export default function EmptyState({ message = "No items found.", action }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="text-5xl mb-3">📭</div>
      <p className="text-slate-400 text-base mb-5">{message}</p>
      {action && (
        <button
          onClick={action.onClick}
          className="bg-blue-500 hover:bg-blue-600 text-white font-bold px-6 py-2.5 rounded-lg text-sm transition-colors"
        >
          {action.label}
        </button>
      )}
    </div>
  );
}
