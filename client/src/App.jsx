import { useState, useCallback } from 'react';
import LocationInput from './components/LocationInput';
import FareCard from './components/FareCard';
import { fetchFares } from './services/api';

export default function App() {
  const [pickup, setPickup] = useState(null);
  const [dropoff, setDropoff] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fares, setFares] = useState(null);
  const [error, setError] = useState(null);

  const handleCompare = async () => {
    if (!pickup || !dropoff) return;
    setLoading(true);
    setError(null);
    setFares(null);

    try {
      const data = await fetchFares({
        pickupLat: pickup.lat,
        pickupLng: pickup.lng,
        dropLat: dropoff.lat,
        dropLng: dropoff.lng
      });
      setFares(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const canCompare = pickup && dropoff && !loading;

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg)' }}>

      {/* Header */}
      <header className="px-6 py-5 border-b border-[var(--border)] flex items-center justify-between">
        <div>
          <h1 className="font-display font-extrabold text-2xl tracking-tight">
            Fare<span style={{ color: 'var(--pickme)' }}>Finder</span>
          </h1>
          <p className="text-xs text-[var(--muted)] mt-0.5">Live fare comparison · Sri Lanka</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-[var(--muted)]">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse inline-block" />
          Live
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 py-10 flex flex-col gap-8">

        {/* Search Box */}
        <div className="rounded-2xl border border-[var(--border)] p-6 flex flex-col gap-4"
          style={{ background: 'var(--surface)' }}>
          <h2 className="font-display font-bold text-lg">Where are you going?</h2>

          <LocationInput
            label="Pickup"
            placeholder="Enter pickup location"
            value={pickup}
            onPlaceSelected={setPickup}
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
            onPlaceSelected={setDropoff}
            icon="🏁"
          />

          <button
            onClick={handleCompare}
            disabled={!canCompare}
            className="w-full py-4 rounded-xl font-display font-bold text-base tracking-wide transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
            style={{
              background: canCompare ? 'var(--pickme)' : 'var(--border)',
              color: canCompare ? '#fff' : 'var(--muted)'
            }}
          >
            {loading ? 'Fetching live fares...' : 'Find Fares →'}
          </button>
        </div>

        {/* Results */}
        {(loading || fares) && (
          <div>
            <h2 className="font-display font-bold text-lg mb-4">
              {loading ? 'Finding best fares...' : 'Live Fare Comparison'}
            </h2>
            <div className="flex flex-col md:flex-row gap-4">
              <FareCard
                provider="Uber"
                fares={fares?.uber?.data}
                loading={loading}
                error={fares?.uber?.error}
                accentColor="#ffffff"
                logo="🚗"
              />
              <FareCard
                provider="PickMe"
                fares={fares?.pickme?.data}
                loading={loading}
                error={fares?.pickme?.error}
                accentColor="#FF6B00"
                logo="🛺"
              />
            </div>
          </div>
        )}

        {error && (
          <div className="text-center text-sm text-red-400 py-4">{error}</div>
        )}

      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--border)] px-6 py-4 text-xs text-[var(--muted)] text-center">
        FareFinder · Prices are live estimates and may vary · Not affiliated with Uber or PickMe
      </footer>
    </div>
  );
}
