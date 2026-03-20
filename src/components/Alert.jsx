export default function Alert({ type = 'success', message, onClose }) {
  const isError = type === 'error'
  return (
    <div
      role="alert"
      className={`fixed right-4 top-4 z-50 flex items-center gap-3 rounded-lg border px-4 py-3 shadow-lg ${
        isError
          ? 'border-rose-700/50 bg-rose-950/90 text-rose-200'
          : 'border-emerald-700/50 bg-emerald-950/90 text-emerald-200'
      }`}
    >
      <span className="text-sm font-medium">{message}</span>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          className="rounded p-1 hover:bg-white/10"
          aria-label="Cerrar"
        >
          ✕
        </button>
      )}
    </div>
  )
}
