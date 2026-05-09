/**
 * RecentSearches
 * Shows last 3 saved searches from localStorage.
 * Clicking one re-runs that search instantly.
 */
export default function RecentSearches({ searches, onSelect }) {
  if (!searches || searches.length === 0) return null;

  return (
    <div className="flex flex-col gap-2 animate-fadeIn">
      <p className="text-xs font-medium tracking-widest uppercase text-[var(--muted)]">
        Recent
      </p>
      {searches.map((search, i) => (
        <button
          key={i}
          onClick={() => onSelect(search)}
          className="flex items-center gap-3 px-4 py-3 rounded-xl border border-[var(--border)] hover:border-[var(--pickme)] transition-all duration-200 text-left group"
          style={{ background: 'var(--surface)' }}
        >
          <span className="text-sm shrink-0">🕐</span>
          <div className="flex-1 min-w-0">
            <p className="text-xs text-[var(--text)] truncate">{search.pickup.name}</p>
            <p className="text-xs text-[var(--muted)] truncate mt-0.5">→ {search.dropoff.name}</p>
          </div>
          <span className="text-xs text-[var(--muted)] group-hover:text-[var(--pickme)] transition-colors shrink-0">
            Use →
          </span>
        </button>
      ))}
    </div>
  );
}
