# CausalFunnel User Analytics Application

A full-stack user analytics app for tracking and visualizing user interactions on web pages.

## Tech Stack

- **Tracking**: Vanilla JS (localStorage for session_id, fetch for API calls)
- **Backend**: Node.js + Express + Mongoose
- **Database**: MongoDB
- **Dashboard**: Next.js (Pages Router) + React

## Setup

### Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)

### 1. Backend

```bash
cd backend
npm install
# Set MONGO_URI if not using default mongodb://localhost:27017/casual-funnel
npm start
```

Backend runs on **http://localhost:4000**.

### 2. Dashboard

```bash
cd dashboard
npm install
npm run dev
```

Dashboard runs on **http://localhost:3000**.

### 3. Tracking

Open `tracking/demo.html` in a browser to generate events. The script auto-sends `page_view` on load and `click` on every click.

To use on your own page, include:
```html
<script src="path/to/tracking/script.js"></script>
```

Set a custom API URL if needed:
```html
<script>window.__TRACKING_API_URL = 'http://your-backend:4000/api/events';</script>
<script src="path/to/tracking/script.js"></script>
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/events` | Receive & store an event |
| GET | `/api/events/sessions` | List all sessions with event counts |
| GET | `/api/events/sessions/:id` | Get all events for a session |
| GET | `/api/events/clicks?page_url=` | Get click data for a page (heatmap) |

## Assumptions & Trade-offs

- **Session identification** uses `localStorage` with a generated UUID. This means the same user on different browsers gets different sessions, and clearing localStorage resets the session.
- **No authentication** — the API and dashboard are open. Add auth for production.
- **No pagination** — the sessions and events endpoints return all data. Add pagination for high-traffic sites.
- **Heatmap** renders dots on a fixed 800x500 canvas mapping from 1920x1080 viewport. For production, send viewport dimensions with events for accurate scaling.
- **Demo page** uses the tracking script directly from the filesystem. In production, serve from a CDN.
