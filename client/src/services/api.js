const BASE = '/api';

export async function fetchFares({ pickupLat, pickupLng, dropLat, dropLng }) {
  const params = new URLSearchParams({ pickupLat, pickupLng, dropLat, dropLng });
  const res = await fetch(`${BASE}/fares?${params}`);
  if (!res.ok) throw new Error('Failed to fetch fares');
  return res.json();
}
