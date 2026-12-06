# mojie12121 — personal site

A warm personal site: a large serif name on the left and the raccoon PFP on the right,
rendered entirely in ASCII.

**Live:** https://mojie12121.github.io/r/

![Preview](public/og.jpg)

## What's inside

- React 19, TypeScript and Vite.
- The portrait is generated from `public/PFP.jpeg` at build time by
  `scripts/generate-ascii.mjs` — no image processing happens in the browser.
- A monochrome portrait drawn directly on the page: black ink on paper in light
  mode, paper-coloured ink on the dark page in dark mode. No card or frame.
- Two character grids: 96 × 58 on desktop and 64 × 38 on narrow screens.
- Light theme by default, with a dark theme toggle. The portrait inks itself with
  the theme. The theme choice is stored in `localStorage`.
- Respects `prefers-reduced-motion`.

## Run locally

```bash
npm install
npm run dev
```

The dev server runs at `http://localhost:5173/r/` because the production site is
served from the `/r/` sub-path (`base` in `vite.config.ts`).

## Regenerate the portrait

```bash
npm run generate
```

This reads `public/PFP.jpeg`, crops to the face, removes the background with a
flood fill, samples both character grids and writes the monochrome character data
in `src/data/portrait.ts`. `sharp` is only needed for this step.

## Build

```bash
npm run build
npm run preview
```

Pushes to `main` are built and deployed to GitHub Pages by
`.github/workflows/deploy.yml`.

## Structure

```text
public/PFP.jpeg              source photo (also linked as a download)
public/og.jpg                social preview image
scripts/generate-ascii.mjs   image → ASCII data
src/data/portrait.ts         generated portrait data
src/components/              portrait renderer and icons
src/App.tsx                  page content and theme
src/index.css                design system and layout
```

The page copy and links live in `src/App.tsx`.
