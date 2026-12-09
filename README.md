# Falcon Incentives: design exercise

React + Tailwind v4 + Vite. Pages: `/` (Home), `/ascent`, `/get-started`.

```
npm install
npm run dev      # local preview
npm run build    # production build in dist/
```

Deploy: `npx vercel` from this folder (`vercel.json` routes every path to the app).

- Founder name and photo: `src/content.js`. Put the photo in `public/brand/`.
- Brand tokens: `src/index.css` (`@theme`).
- Product screens (all dummy data): `src/visuals/`.
- Screenshots: `screenshots/`. Design note: `docs/Design-note.txt`.
