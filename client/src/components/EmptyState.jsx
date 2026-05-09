/**
 * EmptyState
 * Shown on first load before the user searches anything.
 * Gives context about what the app does and popular routes.
 */
export default function EmptyState({ onPopularRoute }) {
  const popularRoutes = [
    { pickup: { name: 'Colombo Fort', lat: 6.9344, lng: 79.8428 }, dropoff: { name: 'Bambalapitiya', lat: 6.8876, lng: 79.8567 } },
    { pickup: { name: 'Nugegoda', lat: 6.8720, lng: 79.8992 }, dropoff: { name: 'Colombo Fort', lat: 6.9344, lng: 79.8428 } },
    { pickup: { name: 'Kandy', lat: 7.2906, lng: 80.6337 }, dropoff: { name: 'Peradeniya', lat: 7.2650, lng: 80.5950 } },
  ];

  return (
    <div className="flex flex-col gap-6 animate-fadeIn">

      {/* Hero message */}
      <div
        className="rounded-2xl border border-[var(--border)] p-6 text-center flex flex-col items-center gap-3"
        style={{ background: 'var(--surface)' }}
      >
        <div className="text-5xl mb-1">🚕</div>
        <h2 className="font-display font-bold text-xl">Compare before you ride</h2>
        <p className="text-sm text-[var(--muted)] max-w-xs leading-relaxed">
          Enter your pickup and dropoff above to see live Uber and PickMe prices side by side — instantly.
        </p>

        {/* Feature pills */}
        <div className="flex flex-wrap gap-2 justify-center mt-2">
          {['Live prices', 'Both apps', 'All vehicle types', 'Sri Lanka'].map(tag => (
            <span
              key={tag}
              className="text-xs px-3 py-1 rounded-full border border-[var(--border)] text-[var(--muted)]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Popular routes */}
      <div className="flex flex-col gap-2">
        <p className="text-xs font-medium tracking-widest uppercase text-[var(--muted)]">
          Popular Routes
        </p>
        {popularRoutes.map((route, i) => (
          <button
            key={i}
            onClick={() => onPopularRoute(route)}
            className="flex items-center gap-3 px-4 py-3 rounded-xl border border-[var(--border)] hover:border-[var(--pickme)] transition-all duration-200 text-left group"
            style={{ background: 'var(--surface)' }}
          >
            <div className="flex flex-col gap-0.5 shrink-0 text-xs text-[var(--muted)]">
              <span>📍</span>
              <span className="ml-0.5">🏁</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-[var(--text)] truncate">{route.pickup.name}</p>
              <p className="text-xs text-[var(--muted)] truncate mt-0.5">{route.dropoff.name}</p>
            </div>
            <span className="text-xs text-[var(--muted)] group-hover:text-[var(--pickme)] transition-colors shrink-0">
              Try →
            </span>
          </button>
        ))}
      </div>

      {/* How it works */}
      <div
        className="rounded-2xl border border-[var(--border)] p-5 flex flex-col gap-4"
        style={{ background: 'var(--surface)' }}
      >
        <p className="text-xs font-medium tracking-widest uppercase text-[var(--muted)]">How it works</p>
        <div className="flex flex-col gap-3">
          {[
            { step: '1', icon: '📍', text: 'Enter your pickup and dropoff location' },
            { step: '2', icon: '⚡', text: 'We fetch live prices from Uber and PickMe simultaneously' },
            { step: '3', icon: '💰', text: 'See all vehicle options side by side and pick the best deal' },
          ].map(({ step, icon, text }) => (
            <div key={step} className="flex items-start gap-3">
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5"
                style={{ background: '#FF6B0020', color: 'var(--pickme)' }}
              >
                {step}
              </div>
              <p className="text-sm text-[var(--muted)] leading-relaxed">{icon} {text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
