# mojie12121 — personal site

A quiet personal site: the name set large in an Euler-style math serif, a short
introduction, and a couple of links.

**Live:** https://mojie12121.github.io/r/

## What's inside

- React 19, TypeScript and Vite.
- The wordmark and headline use **Neo Euler**, an open-source interpretation of
  the AMS Euler math typeface. The font is subset to the Latin alphabet and
  shipped as a 18 KB WOFF2 in `src/assets/fonts/neo-euler.woff2`.
- Light theme by default, with a dark theme toggle. The theme choice is stored in
  `localStorage`.
- Respects `prefers-reduced-motion`.

## Run locally

```bash
npm install
npm run dev
```

The dev server runs at `http://localhost:5173/r/` because the production site is
served from the `/r/` sub-path (`base` in `vite.config.ts`).

## Build

```bash
npm run build
npm run preview
```

Pushes to `main` are built and deployed to GitHub Pages by
`.github/workflows/deploy.yml`.

## Structure

```text
public/favicon.svg              favicon
public/fonts/OFL.txt            Neo Euler license
public/PFP.jpeg                 portrait source photo
src/assets/fonts/neo-euler.woff2 subsetted wordmark font
src/components/                 portrait renderer and icons
src/data/portrait.ts            portrait character data
src/lib/portrait.ts             portrait decoder
src/App.tsx                     page content and theme
src/index.css                   design system and layout
```

The page copy and links live in `src/App.tsx`.

## Font

Neo Euler is licensed under the SIL Open Font License; the license text is kept
in `public/fonts/OFL.txt`. The bundled file is a subset containing the Latin
letters, digits and punctuation, taken from `euler.otf` at
https://github.com/khaledhosny/euler-otf.
