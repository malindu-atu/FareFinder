# 🔍 FareFinder

> **Real-time fare comparison between Uber and PickMe in Sri Lanka.**
> Enter a pickup and dropoff — see live prices from both apps side by side in seconds.

<div align="center">

![Status](https://img.shields.io/badge/status-in--development-orange?style=for-the-badge)
![Node](https://img.shields.io/badge/Node.js-18+-339933?style=for-the-badge&logo=node.js&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Express](https://img.shields.io/badge/Express-4-000000?style=for-the-badge&logo=express&logoColor=white)

**[Live Demo →](https://fare-finder-lk.vercel.app)** &nbsp;·&nbsp; **[Report Bug](https://github.com/yourusername/fare-finder-lk/issues)**

</div>

---

## The Problem

If you're in Colombo and need a ride, you have to open two separate apps — Uber and PickMe — check prices in each, then decide. That's slow and annoying. FareFinder does it in one place, instantly.

---

## How It Works

```
You enter pickup + dropoff
         ↓
Google Maps finds the exact coordinates
         ↓
Our backend calls Uber and PickMe simultaneously
         ↓
Both prices appear side by side in ~1 second
```

### The Interesting Part — PickMe

PickMe has no public API. To get real live prices, FareFinder uses **mitmproxy** to intercept the PickMe mobile app's internal API calls on an Android emulator — capturing the exact endpoint, headers, and authentication tokens the app uses. The backend then calls that endpoint directly, returning the same prices you'd see in the app.

See [`docs/pickme-interception.md`](docs/pickme-interception.md) for the full technical breakdown.

---

## Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| Frontend | React 18 + Vite | UI framework |
| Styling | Tailwind CSS | Utility-first CSS |
| Maps | Google Maps API | Location search + autocomplete |
| Backend | Node.js + Express | API server |
| Uber Pricing | Uber Price Estimates API | Official Uber fares |
| PickMe Pricing | Intercepted mobile API | Real PickMe fares via mitmproxy |
| Hosting (FE) | Vercel | Frontend deployment |
| Hosting (BE) | Railway | Backend deployment |

---

## Project Structure

```
fare-finder-lk/
├── client/                        # React frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── FareCard.jsx       # Price display card per provider
│   │   │   └── LocationInput.jsx  # Google Maps autocomplete input
│   │   ├── hooks/
│   │   │   └── usePlacesAutocomplete.js  # Maps autocomplete hook
│   │   ├── services/
│   │   │   └── api.js             # Backend API calls
│   │   ├── App.jsx                # Root component
│   │   └── index.css              # Global styles
│   ├── index.html
│   └── vite.config.js             # Proxy /api → backend
│
├── server/                        # Node.js backend
│   ├── routes/
│   │   └── fares.js               # GET /api/fares endpoint
│   ├── services/
│   │   ├── uberService.js         # Uber API integration
│   │   └── pickmeService.js       # PickMe API integration + token refresh
│   └── index.js                   # Express server entry
│
├── docs/
│   ├── day1-setup-guide.md        # Step-by-step Day 1 instructions
│   └── pickme-interception.md     # How to intercept PickMe's mobile API
│
├── .env.example                   # Environment variable template
└── README.md
```

---

## Local Setup

### Prerequisites

- Node.js 18+
- A Google Maps API key ([get one here](https://console.cloud.google.com))
- These Google APIs enabled in your project:
  - Maps JavaScript API
  - Places API
  - Directions API
  - Geocoding API

### 1. Clone the repo

```bash
git clone https://github.com/yourusername/fare-finder-lk.git
cd fare-finder-lk
```

### 2. Set up environment variables

```bash
cp .env.example .env
```

Open `.env` and fill in your keys:

```env
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_key
UBER_SERVER_TOKEN=your_uber_token        # Added on Day 3
PICKME_AUTH_TOKEN=your_pickme_token      # Added on Day 4 after interception
```

### 3. Run the backend

```bash
cd server
npm install
npm run dev
# → 🚀 FareFinder server running on http://localhost:3001
```

### 4. Run the frontend

```bash
cd client
npm install
npm run dev
# → Local: http://localhost:5173
```

### 5. Open the app

```
http://localhost:5173
```

---

## API Reference

### `GET /api/fares`

Returns live fare estimates from both providers.

**Query Parameters**

| Param | Type | Description |
|---|---|---|
| `pickupLat` | float | Pickup latitude |
| `pickupLng` | float | Pickup longitude |
| `dropLat` | float | Dropoff latitude |
| `dropLng` | float | Dropoff longitude |

**Example Request**

```
GET /api/fares?pickupLat=6.9344&pickupLng=79.8428&dropLat=6.8731&dropLng=79.8553
```

**Example Response**

```json
{
  "uber": {
    "success": true,
    "data": [
      {
        "vehicle_type": "UberX",
        "min_fare": 520,
        "max_fare": 650,
        "currency": "LKR",
        "duration_minutes": 18,
        "surge_multiplier": 1.0
      }
    ]
  },
  "pickme": {
    "success": true,
    "data": [
      {
        "vehicle_type": "Mini",
        "min_fare": 450,
        "max_fare": 450,
        "currency": "LKR",
        "duration_minutes": 15
      }
    ]
  }
}
```

### `GET /api/health`

```json
{ "status": "ok", "timestamp": "2026-05-05T10:00:00.000Z" }
```

---

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `PORT` | No | Server port (default: 3001) |
| `VITE_GOOGLE_MAPS_API_KEY` | Yes | Google Maps API key |
| `UBER_SERVER_TOKEN` | Day 3 | Uber developer server token |
| `UBER_CLIENT_ID` | Day 3 | Uber OAuth client ID |
| `UBER_CLIENT_SECRET` | Day 3 | Uber OAuth client secret |
| `PICKME_API_BASE` | Day 4 | PickMe API base URL (from interception) |
| `PICKME_AUTH_TOKEN` | Day 4 | PickMe auth token (from interception) |
| `PICKME_DEVICE_ID` | Day 4 | PickMe device ID (from interception) |
| `PICKME_PHONE` | Day 4 | Your PickMe account phone number |
| `PICKME_PASSWORD` | Day 4 | Your PickMe account password |

---

## Development Roadmap

- [x] **Day 1** — Project scaffold, Express server, React frontend, GitHub setup
- [ ] **Day 2** — Google Maps integration, route preview, mobile UI
- [ ] **Day 3** — Uber API live integration
- [ ] **Day 4** — PickMe API interception + live integration
- [ ] **Day 5** — Price comparison logic, cheapest option highlighting
- [ ] **Day 6** — Error handling, loading states, edge cases
- [ ] **Day 7** — Production deployment, final README polish

---

## Deployment

### Frontend → Vercel

```bash
cd client
npx vercel
# Add VITE_GOOGLE_MAPS_API_KEY in Vercel dashboard → Settings → Environment Variables
```

### Backend → Railway

1. Push your repo to GitHub
2. Go to [railway.app](https://railway.app) → New Project → Deploy from GitHub
3. Select `fare-finder-lk` repo
4. Set root directory to `server/`
5. Add all environment variables in Railway dashboard

---

## Disclaimer

This project is built for educational and portfolio purposes. It is not affiliated with, endorsed by, or connected to Uber or PickMe in any way. Fare estimates may differ from final charged amounts.

---

## License

MIT © 2026
