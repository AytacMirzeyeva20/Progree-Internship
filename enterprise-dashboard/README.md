# Northwind Enterprise Dashboard Portal

React + Vite · React Router · Recharts · Lucide. Frontend-only simulation (no backend).

## Run
    npm install
    npm run dev      # http://localhost:5173
    npm run build

## Demo login
- Email: admin@enterprise.com
- Password: Admin@123

## Notes
- Auth: signed+expiring token (30 min) stored in localStorage, validated on load and every 10 s. Simulation only, not secure.
- Live metrics: src/services/metricsStream.js (timer-based; replace with WebSocket there).
- Multi-sort: click a header to sort, Shift+Click to add more columns.
