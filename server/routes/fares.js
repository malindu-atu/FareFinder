const express = require('express');
const router = express.Router();
const uberService = require('../services/uberService');
const pickmeService = require('../services/pickmeService');

// GET /api/fares?pickupLat=&pickupLng=&dropLat=&dropLng=
router.get('/', async (req, res) => {
  const { pickupLat, pickupLng, dropLat, dropLng } = req.query;

  if (!pickupLat || !pickupLng || !dropLat || !dropLng) {
    return res.status(400).json({
      error: 'Missing required query params: pickupLat, pickupLng, dropLat, dropLng'
    });
  }

  const coords = {
    pickupLat: parseFloat(pickupLat),
    pickupLng: parseFloat(pickupLng),
    dropLat: parseFloat(dropLat),
    dropLng: parseFloat(dropLng)
  };

  // Fetch both in parallel
  const [uberResult, pickmeResult] = await Promise.allSettled([
    uberService.getFares(coords),
    pickmeService.getFares(coords)
  ]);

  res.json({
    uber: uberResult.status === 'fulfilled'
      ? { success: true, data: uberResult.value }
      : { success: false, error: uberResult.reason?.message },
    pickme: pickmeResult.status === 'fulfilled'
      ? { success: true, data: pickmeResult.value }
      : { success: false, error: pickmeResult.reason?.message }
  });
});

module.exports = router;
