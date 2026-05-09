/**
 * ErrorState
 * Shown when the fare fetch fails completely.
 * Provides a retry button and helpful error message.
 */
export default function ErrorState({ error, onRetry }) {
  const isNetworkError = error?.toLowerCase().includes('network') ||
                         error?.toLowerCase().includes('fetch') ||
                         error?.toLowerCase().includes('timeout');

  return (
    <div
      className="rounded-2xl border border-red-900/40 p-6 flex flex-col items-center gap-4 text-center animate-fadeIn"
      style={{ background: '#1a0a0a' }}
    >
      <div className="text-4xl">⚠️</div>
      <div>
        <h3 className="font-display font-bold text-base text-red-400 mb-1">
          Could not fetch fares
        </h3>
        <p className="text-sm text-[var(--muted)]">
          {isNetworkError
            ? 'Check your internet connection and try again.'
            : error || 'Something went wrong. Please try again.'}
        </p>
      </div>
      <button
        onClick={onRetry}
        className="px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 active:scale-95"
        style={{ background: '#FF6B0020', color: 'var(--pickme)', border: '1px solid #FF6B0040' }}
      >
        Try Again
      </button>
    </div>
  );
}
