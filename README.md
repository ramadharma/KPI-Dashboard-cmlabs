# KPI Dashboard UI Prototype

Frontend-only KPI dashboard prototype built with `React`, `TypeScript`, and `Vite`.

The project recreates the provided dashboard screenshots as a static, shareable demo for team UI review.

## Routes

- `/` dashboard overview
- `/members` members table
- `/communication` communication matrix
- `/story-points` story points metrics
- `/workload` team workload metrics

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

## Deploy on Vercel

This repo already includes a `vercel.json` rewrite so the React Router pages work on refresh.

1. Push the project to GitHub.
2. Import the repository into Vercel.
3. Deploy with the default Vite build settings.

## Notes

- The UI is intentionally frontend-only and uses local mock data.
- Header buttons and month chips are presentational for demo purposes.
- Sidebar navigation between the five pages is functional.
