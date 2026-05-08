export default function FareCard({ provider, fares, loading, error, accentColor, logo }) {
  return (
    <div
      className="flex-1 rounded-2xl border border-[var(--border)] overflow-hidden"
      style={{ background: 'var(--surface)' }}
    >
      {/* Header */}
      <div
        className="px-6 py-4 flex items-center gap-3 border-b border-[var(--border)]"
        style={{ borderLeft: `4px solid ${accentColor}` }}
      >
        <span className="text-2xl">{logo}</span>
        <span
          className="font-display font-bold text-xl tracking-tight"
          style={{ color: accentColor }}
        >
          {provider}
        </span>
      </div>

      {/* Body */}
      <div className="p-4 flex flex-col gap-3">
        {loading && (
          <div className="flex flex-col gap-3">
            {[1, 2, 3].map(i => (
              <div key={i} className="animate-pulse h-16 rounded-xl bg-[var(--border)]" />
            ))}
          </div>
        )}

        {error && !loading && (
          <div className="text-center py-8 text-[var(--muted)] text-sm">
            <div className="text-3xl mb-2">⚠️</div>
            <p>Could not load {provider} fares</p>
            <p className="text-xs mt-1 opacity-60">{error}</p>
          </div>
        )}

        {!loading && !error && fares?.map((fare, i) => (
          <div
            key={i}
            className="flex items-center justify-between px-4 py-3 rounded-xl border border-[var(--border)] hover:border-opacity-60 transition-all"
            style={{ borderColor: `${accentColor}22` }}
          >
            <div>
              <p className="text-sm font-medium text-[var(--text)]">{fare.vehicle_type}</p>
              {fare.duration_minutes && (
                <p className="text-xs text-[var(--muted)] mt-0.5">~{fare.duration_minutes} min</p>
              )}
            </div>
            <div className="text-right">
              <p className="font-display font-bold text-lg" style={{ color: accentColor }}>
                {fare.min_fare === fare.max_fare
                  ? `Rs. ${fare.min_fare}`
                  : `Rs. ${fare.min_fare} – ${fare.max_fare}`}
              </p>
              {fare.surge_multiplier > 1 && (
                <p className="text-xs text-amber-400">🔥 {fare.surge_multiplier}x surge</p>
              )}
            </div>
          </div>
        ))}

        {!loading && !error && (!fares || fares.length === 0) && (
          <div className="text-center py-8 text-[var(--muted)] text-sm">
            No fares available
          </div>
        )}
      </div>
    </div>
  );
}
