require('dotenv').config();
const express = require('express');
const cors = require('cors');

const faresRouter = require('./routes/fares');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

// Routes
app.use('/api/fares', faresRouter);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`🚀 FareFinder server running on http://localhost:${PORT}`);
});
