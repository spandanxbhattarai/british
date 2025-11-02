# Frontend

Minimal Vite + React app.

Dev server:

1. From repo root run `yarn install`.
2. Start the backend: `node packages/backend/index.js` (listens on :4000).
3. Start the frontend dev server: `node packages/frontend/start.js` (this runs `vite` via npx).

The Vite config proxies `/api` requests to `http://localhost:4000`, so the React app can call `/api/message`.
