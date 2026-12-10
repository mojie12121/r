# mojie12121 — personal site

A quiet personal site: the name set large in an Euler-style math serif, a short
introduction, and a directory of links worth keeping close.

**Live:** https://mojie12121.github.io/r/
**Directory:** https://mojie12121.github.io/r/links/

## What's inside

- React 19, TypeScript and Vite.
- Two static pages built by Vite: the home page and `links/` (the directory).
- The wordmark and page titles use **Neo Euler**, an open-source interpretation
  of the AMS Euler math typeface. The font is subset to the Latin alphabet and
  shipped as a 18 KB WOFF2 in `src/assets/fonts/neo-euler.woff2`.
- Site names inside the directory (GitHub, MDN, …) use **Gelasio** (a
  metric-compatible take on Georgia) at weight 500. Gelasio, JetBrains Mono and
  Neo Euler are self-hosted as WOFF2 files in `src/assets/fonts/` and preloaded
  per page at build time.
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
links/index.html                directory page entry
404.html                        GitHub Pages not-found page
public/favicon.svg              favicon
public/fonts/OFL*.txt           font licenses (Neo Euler, Gelasio, JetBrains Mono)
public/og.png                   1200×630 link-preview card
public/robots.txt               crawler policy + sitemap
public/sitemap.xml              the two page URLs
assets-source/PFP.jpeg          portrait source photo (not deployed)
src/assets/fonts/               self-hosted WOFF2 fonts
src/components/                 portrait renderer, icons, shared header/footer
src/data/links.ts               directory contents (edit this to add sites)
src/data/portrait.ts            portrait character data
src/lib/portrait.ts             portrait decoder
src/lib/theme.ts                light/dark theme state
src/App.tsx                     home page
src/LinksPage.tsx               directory page
src/index.css                   design system and layout
```

The home page copy and links live in `src/App.tsx`.

## Directory

The directory is a second static page at `/r/links/`, linked from the home page.
It has 29 entries in four groups (Websites, Tools, Books, Collections), one
entry per row, with a live filter (press `/` to focus, `Esc` to clear) and
stable catalogue numbers. The list mirrors the notes in
`F:\document\Markdown笔记\网络资源`; add a group when you start a new category.

To add a site, append an object to a group in `src/data/links.ts`:

```ts
{
  label: 'StyleKit',
  href: 'https://www.stylekit.top/zh',
  domain: 'stylekit.top',
  note: 'design styles and UI prompts',
}
```

`note` is optional. Order inside a group is curated — the site does not sort
alphabetically. Bump `linksUpdated` when the list changes; it is shown in the
page eyebrow. The filter matches label, domain, note, and group name.

## Build output

`npm run build` emits `dist/index.html`, `dist/links/index.html` and
`dist/404.html` (see `build.rollupOptions.input` in `vite.config.ts`). All three
are served as plain files by GitHub Pages, so there is no SPA router; the 404
page is what Pages shows for unknown paths under `/r/`.

## Font

The wordmark, page titles and the small brand lockup use Neo Euler, licensed
under the SIL Open Font License; the license text is kept in
`public/fonts/OFL.txt`. The bundled file is a subset containing the Latin
letters, digits and punctuation, taken from `euler.otf` at
https://github.com/khaledhosny/euler-otf.

Directory entry names use Gelasio, and labels use JetBrains Mono. Both are
subset to Latin, self-hosted as WOFF2 in `src/assets/fonts/`, and licensed under
the SIL Open Font License (see `public/fonts/`).
