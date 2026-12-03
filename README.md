# WorldWise

A React travel journal for recording cities on an interactive Leaflet map. React
Context manages city data and React Router handles the public pages and journal.

## Run locally

```sh
npm ci
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173). The development command
also starts a JSON Server API at http://localhost:9000 using the fictional
`db.json` data. To run just that API, use `npm start`.

Use the prefilled fictional credentials on the Login screen. This app's demo
login is client-side only. Hosted changes to demo cities may disappear when the
serverless instance restarts; don't use the app to store personal travel data.

`npm run build` writes the frontend to `dist/`. On Vercel the SPA rewrites cover
the journal and public routes, and the same-origin `/api/cities` routes go to the
demo function instead of the frontend.
