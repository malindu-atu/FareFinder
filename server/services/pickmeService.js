const axios = require('axios');

/**
 * PickMe does not have a public API.
 * Endpoints below are discovered via mitmproxy interception of the PickMe mobile app.
 * See docs/pickme-interception.md for the full interception process.
 *
 * Steps to populate real values:
 * 1. Run mitmproxy on your machine
 * 2. Configure Android emulator to route through mitmproxy
 * 3. Open PickMe app and request a fare estimate
 * 4. Copy the real API URL, headers, and token into .env
 */

let authToken = process.env.PICKME_AUTH_TOKEN;

async function getFares({ pickupLat, pickupLng, dropLat, dropLng }) {
  // Return mock data until real API is intercepted
  if (!authToken || authToken === 'your_intercepted_token') {
    return getMockPickMeFares();
  }

  try {
    const response = await axios.post(
      `${process.env.PICKME_API_BASE}/v2/fare/estimate`, // Update URL after interception
      {
        pickup_lat: pickupLat,
        pickup_lng: pickupLng,
        dropoff_lat: dropLat,
        dropoff_lng: dropLng
      },
      {
        headers: {
          Authorization: `Bearer ${authToken}`,
          'x-device-id': process.env.PICKME_DEVICE_ID,
          'Content-Type': 'application/json'
        }
      }
    );

    return normalizePickMeResponse(response.data);
  } catch (err) {
    // If 401, token expired — try refreshing
    if (err.response?.status === 401) {
      await refreshToken();
      return getFares({ pickupLat, pickupLng, dropLat, dropLng });
    }
    throw err;
  }
}

async function refreshToken() {
  const response = await axios.post(
    `${process.env.PICKME_API_BASE}/auth/login`, // Update URL after interception
    {
      phone: process.env.PICKME_PHONE,
      password: process.env.PICKME_PASSWORD
    }
  );
  authToken = response.data.token; // Update field after interception
  console.log('PickMe token refreshed');
}

function normalizePickMeResponse(data) {
  // Update this mapping after seeing real response structure from mitmproxy
  return Object.entries(data).map(([key, value]) => ({
    vehicle_type: key,
    min_fare: value.fare,
    max_fare: value.fare,
    currency: 'LKR',
    duration_minutes: value.eta,
    distance_km: null
  }));
}

function getMockPickMeFares() {
  return [
    { vehicle_type: 'Tuk', min_fare: 280, max_fare: 280, currency: 'LKR', duration_minutes: 12, distance_km: '7.2' },
    { vehicle_type: 'Nano / Mini', min_fare: 450, max_fare: 450, currency: 'LKR', duration_minutes: 15, distance_km: '7.2' },
    { vehicle_type: 'Sedan', min_fare: 680, max_fare: 680, currency: 'LKR', duration_minutes: 15, distance_km: '7.2' },
    { vehicle_type: 'Van', min_fare: 950, max_fare: 950, currency: 'LKR', duration_minutes: 18, distance_km: '7.2' }
  ];
}

module.exports = { getFares };
