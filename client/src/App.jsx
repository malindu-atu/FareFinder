import { useState, useCallback, useRef } from 'react';
import LocationInput from './components/LocationInput';
import FareCard from './components/FareCard';
import RouteMap from './components/RouteMap';
import RouteInfo from './components/RouteInfo';
import RecentSearches from './components/RecentSearches';
import EmptyState from './components/EmptyState';
import ErrorState from './components/ErrorState';
import { useRecentSearches } from './hooks/useRecentSearches';
import { fetchFares } from './services/api';

export default function App() {
  const [pickup, setPickup] = useState(null);
  const [dropoff, setDropoff] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fares, setFares] = useState(null);
  const [error, setError] = useState(null);
  const [routeInfo, setRouteInfo] = useState(null);
  const [showMap, setShowMap] = useState(false);

  const { searches, saveSearch } = useRecentSearches();

  // Refs to imperatively set input values when loading a recent search
  const pickupInputRef = useRef(null);
  const dropoffInputRef = useRef(null);

  const handlePickupSelected = useCallback((place) => {
    setPickup(place);
    setFares(null);
    setError(null);
    setRouteInfo(null);
  }, []);

  const handleDropoffSelected = useCallback((place) => {
    setDropoff(place);
    setFares(null);
    setError(null);
    setRouteInfo(null);
    setShowMap(true);
  }, []);

  const handleCompare = async (pickupOverride, dropoffOverride) => {
    const p = pickupOverride || pickup;
    const d = dropoffOverride || dropoff;
    if (!p || !d) return;

    setLoading(true);
    setError(null);
    setFares(null);

    try {
      const data = await fetchFares({
        pickupLat: p.lat,
        pickupLng: p.lng,
        dropLat: d.lat,
        dropLng: d.lng
      });
      setFares(data);
      saveSearch(p, d);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Load a recent or popular route instantly
  const handleLoadRoute = useCallback((route) => {
    setPickup(route.pickup);
    setDropoff(route.dropoff);
    setFares(null);
    setError(null);
    setRouteInfo(null);
    setShowMap(true);
    // Auto-trigger compare after a tick so state has updated
    setTimeout(() => handleCompare(route.pickup, route.dropoff), 50);
  }, []);

  const canCompare = pickup && dropoff && !loading;
  const hasSearched = fares || loading || error;

  // Determine cheaper provider
  const uberMin = fares?.uber?.data?.[0]?.min_fare ?? Infinity;
  const pickmeMin = fares?.pickme?.data?.[0]?.min_fare ?? Infinity;
  const uberIsCheaper = uberMin !== Infinity && uberMin < pickmeMin;
  const pickmeIsCheaper = pickmeMin !== Infinity && pickmeMin < uberMin;

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg)' }}>

      {/* ── Header ── */}
      <header
        className="px-6 py-4 border-b border-[var(--border)] flex items-center justify-between sticky top-0 z-20 backdrop-blur-sm"
        style={{ background: 'rgba(10,10,10,0.9)' }}
      >
        <div>
          <h1 className="font-display font-extrabold text-2xl tracking-tight">
            Fare<span style={{ color: 'var(--pickme)' }}>Finder</span>
          </h1>
          <p className="text-xs text-[var(--muted)]">Live fare comparison · Sri Lanka</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-[var(--muted)]">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse inline-block" />
          Live
        </div>
      </header>

      {/* ── Main ── */}
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 py-8 flex flex-col gap-6">

        {/* Search Card */}
        <div
          className="rounded-2xl border border-[var(--border)] p-5 flex flex-col gap-4"
          style={{ background: 'var(--surface)' }}
        >
          <h2 className="font-display font-bold text-lg">Where are you going?</h2>

          <LocationInput
            label="Pickup"
            placeholder="Enter pickup location"
            value={pickup}
            onPlaceSelected={handlePickupSelected}
            icon="📍"
          />

          <div className="flex items-center gap-3">
            <div className="flex-1 h-px bg-[var(--border)]" />
            <div className="w-7 h-7 rounded-full border border-[var(--border)] flex items-center justify-center text-xs text-[var(--muted)]">
              ↕
            </div>
            <div className="flex-1 h-px bg-[var(--border)]" />
          </div>

          <LocationInput
            label="Dropoff"
            placeholder="Enter dropoff location"
            value={dropoff}
            onPlaceSelected={handleDropoffSelected}
            icon="🏁"
          />

          <button
            onClick={() => handleCompare()}
            disabled={!canCompare}
            className="w-full py-4 rounded-xl font-display font-bold text-base tracking-wide transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed active:scale-[0.98]"
            style={{
              background: canCompare ? 'var(--pickme)' : 'var(--border)',
              color: canCompare ? '#fff' : 'var(--muted)'
            }}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Finding best fares...
              </span>
            ) : 'Find Fares →'}
          </button>
        </div>

        {/* Recent Searches — only show when no active search */}
        {!hasSearched && searches.length > 0 && (
          <RecentSearches onSelect={handleLoadRoute} searches={searches} />
        )}

        {/* Route Map */}
        {showMap && pickup && dropoff && (
          <div className="flex flex-col gap-3 animate-fadeIn">
            <RouteMap
              pickup={pickup}
              dropoff={dropoff}
              onRouteInfo={setRouteInfo}
            />
            <RouteInfo routeInfo={routeInfo} pickup={pickup} dropoff={dropoff} />
          </div>
        )}

        {/* Error state */}
        {error && !loading && (
          <ErrorState error={error} onRetry={() => handleCompare()} />
        )}

        {/* Fare Results */}
        {(loading || fares) && !error && (
          <div className="flex flex-col gap-4 animate-fadeIn">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-bold text-lg">
                {loading ? 'Finding best fares...' : 'Live Fare Comparison'}
              </h2>
              {!loading && fares && (
                <span className="text-xs text-[var(--muted)]">
                  {new Date().toLocaleTimeString('en-LK', { hour: '2-digit', minute: '2-digit' })}
                </span>
              )}
            </div>

            {/* Summary banner */}
            {!loading && (uberIsCheaper || pickmeIsCheaper) && (
              <div
                className="px-4 py-3 rounded-xl text-sm animate-fadeIn"
                style={{
                  background: uberIsCheaper ? '#ffffff0d' : '#FF6B0015',
                  border: `1px solid ${uberIsCheaper ? '#ffffff18' : '#FF6B0030'}`
                }}
              >
                <span className="font-medium" style={{ color: uberIsCheaper ? '#fff' : 'var(--pickme)' }}>
                  {uberIsCheaper ? '🚗 Uber' : '🛺 PickMe'}
                </span>
                <span className="text-[var(--muted)]"> is cheaper by </span>
                <span className="font-medium text-[var(--text)]">
                  Rs. {Math.abs(uberMin - pickmeMin).toLocaleString()}
                </span>
                <span className="text-[var(--muted)]"> on the base fare</span>
              </div>
            )}

            <div className="flex flex-col md:flex-row gap-4">
              <FareCard
                provider="Uber"
                fares={fares?.uber?.data}
                loading={loading}
                error={fares?.uber?.error}
                accentColor="#ffffff"
                logo="🚗"
                isCheaper={uberIsCheaper}
              />
              <FareCard
                provider="PickMe"
                fares={fares?.pickme?.data}
                loading={loading}
                error={fares?.pickme?.error}
                accentColor="#FF6B00"
                logo="🛺"
                isCheaper={pickmeIsCheaper}
              />
            </div>
          </div>
        )}

        {/* Empty state — only on first load with no searches */}
        {!hasSearched && searches.length === 0 && (
          <EmptyState onPopularRoute={handleLoadRoute} />
        )}

      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-[var(--border)] px-6 py-4 text-xs text-[var(--muted)] text-center">
        FareFinder · Prices are live estimates and may vary · Not affiliated with Uber or PickMe
      </footer>
    </div>
  );
}
