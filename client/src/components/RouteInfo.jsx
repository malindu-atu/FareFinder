export default function RouteInfo({ routeInfo, pickup, dropoff }) {
  if (!routeInfo) return null;

  return (
    <div
      className="flex items-center justify-between px-5 py-3 rounded-xl border border-[var(--border)] animate-fadeIn"
      style={{ background: 'var(--surface)' }}
    >
      {/* Pickup → Dropoff summary */}
      <div className="flex items-center gap-2 min-w-0 flex-1">
        <span className="text-xs shrink-0">📍</span>
        <span className="text-xs text-[var(--muted)] truncate">{pickup?.name}</span>
        <span className="text-xs text-[var(--border)] shrink-0">→</span>
        <span className="text-xs text-[var(--muted)] truncate">{dropoff?.name}</span>
      </div>

      {/* Distance + Duration */}
      <div className="flex items-center gap-4 shrink-0 ml-4">
        <div className="flex items-center gap-1.5">
          <span className="text-xs text-[var(--muted)]">🛣️</span>
          <span className="text-sm font-medium text-[var(--text)]">{routeInfo.distance}</span>
        </div>
        <div className="w-px h-4 bg-[var(--border)]" />
        <div className="flex items-center gap-1.5">
          <span className="text-xs text-[var(--muted)]">⏱️</span>
          <span className="text-sm font-medium text-[var(--text)]">{routeInfo.duration}</span>
        </div>
      </div>
    </div>
  );
}
