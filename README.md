# Tripora — Travel Booking Landing Page

A premium, animated landing page built with **React + Vite + Tailwind CSS + Framer Motion**, based on the Tripora Figma design.

## What's included

- Sticky navbar with mobile menu
- Animated hero with a live-style flight search widget
- Popular destinations grid
- "Why Travel With Us" feature cards
- How It Works — 3 steps connected by an animated signature flight-path line
- Exclusive deals section
- "Unlock More Benefits" banner + airline trust strip
- Testimonials
- FAQ accordion
- Final call-to-action banner
- Footer

All copy, layout and imagery are unique to Tripora — no filler lorem ipsum.

## Run it locally

```bash
npm install
npm run dev
```

Open the printed local URL (usually http://localhost:5173).

## Build for production

```bash
npm run build
```

This outputs a static site to `dist/`.

## Deploy

The `dist/` folder is a plain static site — drag it into **Netlify Drop**
(https://app.netlify.com/drop), or deploy to Vercel, Cloudflare Pages, or any
static host.

## Customizing

- **Colors / fonts**: `tailwind.config.js` (navy, accent, gold, cloud tokens) and the Google Fonts link in `index.html` (Sora + Inter).
- **Copy & images**: each section lives in its own file under `src/components/`. Destination and deal images are pulled from Unsplash by URL — swap them for your own photos any time.
- **Sections order**: edit `src/App.jsx`.

## Notes

- Images currently link to Unsplash for placeholders. For a live client site, replace with licensed or owned photography.
- Respects `prefers-reduced-motion` for accessibility.
