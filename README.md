# CausalFunnel 

A full-stack app to track and visualize user interactions on web pages.

## Tech Stack

- **Tracking**: Vanilla JS
- **Backend**: Node.js + Express + MongoDB (Mongoose)
- **Dashboard**: Next.js + React

## Setup

1. Make sure MongoDB is running locally on port 27017.

2. Start the backend:
   ```bash
   cd backend
   npm install
   npm start
   ```
   Runs on http://localhost:4000.

3. Start the dashboard:
   ```bash
   cd dashboard
   npm install
   npm run dev
   ```
   Runs on http://localhost:3000.

4. Open `tracking/demo.html` in a browser and click around to generate events. The dashboard will display sessions and clicks.

## API

| POST | `/api/events` | Store an event |
| GET | `/api/events/sessions` | List sessions with event counts |
| GET | `/api/events/sessions/:id` | Get events for a session |
| GET | `/api/events/clicks?page_url=` | Get click data for heatmap |
