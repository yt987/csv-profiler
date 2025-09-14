# CSV Profiler (Local‑First)

A clean, private CSV profiler you can run in your browser. Drop a CSV and get:
- Schema + types
- Missingness and distinct counts
- Numeric summaries (min/mean/median/max/std)
- Histograms (numeric), top categories (categorical)
- Correlation heatmap (numeric columns)
- Print‑to‑PDF report

**Local-first**: files never leave the browser. No servers, no tracking.

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages
1. Create a new public repo and push this project.
2. Set a repository secret named `VITE_BASE_PATH` to `/<your-repo-name>/` (for project pages).
3. Enable Pages in Settings → Pages (Source: GitHub Actions).
4. Push to `main`; the included workflow deploys automatically.

## Notes
- For large CSVs, profiling runs in the browser; performance depends on your machine.
- Correlations are computed for numeric columns only.
- Print a report via the **Export Report** button (uses print CSS).