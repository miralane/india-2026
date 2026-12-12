# India '26 — Interactive Trip Guide

An editorial, zero-dependency static website for Aidan and Mira's December 19, 2026 – January 1, 2027 journey across New Delhi, Jaipur, Gunasvel & Surat, and Mumbai.

## Files

- `index.html` — Page structure and dossier modal
- `styles.css` — Alabaster editorial gallery styling with 1px hairline grids
- `data.js` — Itinerary stops, facts, food stories, and Hindi/Gujarati phrases
- `app.js` — Interactive dossier reader, Mumbai shortlist, route map animation, currency converter, and audio phrasebook
- `.nojekyll` — Disables Jekyll preprocessing on GitHub Pages

## Publishing to GitHub Pages

1. Create an empty repository on GitHub (e.g., `india-2026`).
2. From this directory, push the `main` branch:

```bash
git remote add origin https://github.com/<your-username>/india-2026.git
git push -u origin main
```

3. In your GitHub repository, open **Settings → Pages**, set **Source** to **Deploy from a branch**, pick `main` and `/ (root)`, and click **Save**. Your site will go live at `https://<your-username>.github.io/india-2026/` within ~1 minute.

## Local Preview

```bash
python3 -m http.server 8000
```
Then open `http://localhost:8000`.
