const axios = require('axios');

const UBER_BASE_URL = 'https://api.uber.com/v1.2';

/**
 * Get Uber fare estimates for given coordinates.
 * Docs: https://developer.uber.com/docs/riders/references/api/v1.2/estimates-price-get
 */
async function getFares({ pickupLat, pickupLng, dropLat, dropLng }) {
  // TODO: Replace with real Uber server token after API approval
  // For now returns mock data so frontend can be built and tested
  if (!process.env.UBER_SERVER_TOKEN || process.env.UBER_SERVER_TOKEN === 'your_uber_server_token') {
    return getMockUberFares();
  }

  const response = await axios.get(`${UBER_BASE_URL}/estimates/price`, {
    params: {
      start_latitude: pickupLat,
      start_longitude: pickupLng,
      end_latitude: dropLat,
      end_longitude: dropLng
    },
    headers: {
      Authorization: `Token ${process.env.UBER_SERVER_TOKEN}`,
      'Accept-Language': 'en_US',
      'Content-Type': 'application/json'
    }
  });

  // Normalize Uber response to our standard format
  return response.data.prices.map(price => ({
    vehicle_type: price.display_name,
    min_fare: price.low_estimate,
    max_fare: price.high_estimate,
    currency: price.currency_code,
    duration_minutes: Math.round(price.duration / 60),
    distance_km: (price.distance * 1.60934).toFixed(1), // miles to km
    surge_multiplier: price.surge_multiplier
  }));
}

function getMockUberFares() {
  return [
    { vehicle_type: 'UberX', min_fare: 520, max_fare: 650, currency: 'LKR', duration_minutes: 18, distance_km: '7.2', surge_multiplier: 1.0 },
    { vehicle_type: 'Uber Comfort', min_fare: 780, max_fare: 950, currency: 'LKR', duration_minutes: 18, distance_km: '7.2', surge_multiplier: 1.0 },
    { vehicle_type: 'Uber XL', min_fare: 1100, max_fare: 1350, currency: 'LKR', duration_minutes: 18, distance_km: '7.2', surge_multiplier: 1.0 }
  ];
}

module.exports = { getFares };
