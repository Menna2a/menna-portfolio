# Menna Mohamed — Portfolio

UI/UX designer and frontend developer based in Cairo and Sharjah, looking for roles in the UAE.

Built with **Next.js (App Router) and React**, deployed on **Vercel**.

## What's inside
- **Bilingual idea:** an app card that spins from English (LTR) to Arabic (RTL) as you scroll.
- **Scroll scenes:** one `requestAnimationFrame` loop (`components/ScrollScenes.jsx`) drives the pinned scenes by writing CSS variables, so React never re-renders while scrolling.
- **Accessible:** native `<dialog>` case studies, keyboard-reachable skill tooltips, `prefers-reduced-motion` fallbacks, light and dark themes.
- **Content in one place:** every project, skill and certificate lives in `data/content.js`.
- **Arabic version at `/ar`:** a full right-to-left copy of the site, with its words in `data/content.ar.js`. The nav button switches between the two.
- **PAUSE live demo:** `public/pause/` — an interactive investment dashboard.

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.
