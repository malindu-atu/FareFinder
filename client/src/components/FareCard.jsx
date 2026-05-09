export default function FareCard({ provider, fares, loading, error, accentColor, logo, isCheaper }) {
  return (
    <div
      className="flex-1 rounded-2xl border overflow-hidden transition-all duration-300"
      style={{
        background: 'var(--surface)',
        borderColor: isCheaper ? accentColor : 'var(--border)',
        boxShadow: isCheaper ? `0 0 24px ${accentColor}18` : 'none'
      }}
    >
      {/* Header */}
      <div
        className="px-5 py-4 flex items-center justify-between border-b border-[var(--border)]"
        style={{ borderLeft: `3px solid ${accentColor}` }}
      >
        <div className="flex items-center gap-2.5">
          <span className="text-xl">{logo}</span>
          <span className="font-display font-bold text-lg" style={{ color: accentColor }}>
            {provider}
          </span>
        </div>
        {isCheaper && !loading && fares?.length > 0 && (
          <span
            className="text-xs font-bold px-2.5 py-1 rounded-full animate-fadeIn"
            style={{ background: `${accentColor}22`, color: accentColor }}
          >
            CHEAPER
          </span>
        )}
      </div>

      {/* Body */}
      <div className="p-3 flex flex-col gap-2">
        {loading && (
          <>
            {[1, 2, 3].map(i => (
              <div
                key={i}
                className="animate-pulse h-16 rounded-xl"
                style={{ background: 'var(--border)', animationDelay: `${i * 100}ms` }}
              />
            ))}
          </>
        )}

        {error && !loading && (
          <div className="text-center py-8 text-[var(--muted)] text-sm">
            <div className="text-3xl mb-2">⚠️</div>
            <p>Could not load {provider} fares</p>
            <p className="text-xs mt-1 opacity-50">{error}</p>
          </div>
        )}

        {!loading && !error && fares?.map((fare, i) => (
          <div
            key={i}
            className="flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 hover:scale-[1.01] animate-fadeIn"
            style={{
              background: `${accentColor}08`,
              border: `1px solid ${accentColor}18`,
              animationDelay: `${i * 80}ms`
            }}
          >
            <div>
              <p className="text-sm font-medium text-[var(--text)]">{fare.vehicle_type}</p>
              {fare.duration_minutes && (
                <p className="text-xs text-[var(--muted)] mt-0.5">~{fare.duration_minutes} min away</p>
              )}
            </div>
            <div className="text-right">
              <p className="font-display font-bold text-lg" style={{ color: accentColor }}>
                {fare.min_fare === fare.max_fare
                  ? `Rs. ${fare.min_fare.toLocaleString()}`
                  : `Rs. ${fare.min_fare.toLocaleString()} – ${fare.max_fare.toLocaleString()}`}
              </p>
              {fare.surge_multiplier > 1 && (
                <p className="text-xs text-amber-400 mt-0.5">🔥 {fare.surge_multiplier}x surge</p>
              )}
            </div>
          </div>
        ))}

        {!loading && !error && (!fares || fares.length === 0) && (
          <div className="text-center py-8 text-[var(--muted)] text-sm">
            No fares available for this route
          </div>
        )}
      </div>
    </div>
  );
}
