/**
 * Generates the ASCII portrait data used by the site.
 * Source: public/PFP.jpeg (cropped to the face/paw), background flood-filled away,
 * then sampled on a character grid. Run with `npm run generate`.
 */
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';

const SRC = 'public/PFP.jpeg';
const CROP = { left: 20, top: 10, width: 1050, height: 1050 };
const BLUR = 1.6;
const RAMP = ' .:-=+*#%@';
const AMBER = '#e8a13c';
const GRIDS = [
  { key: 'wide', cols: 96 },
  { key: 'compact', cols: 64 },
];

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const hex = (r, g, b) =>
  '#' +
  [r, g, b]
    .map((v) => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, '0'))
    .join('');

function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
  }
  return [h, s, l];
}

function hslToRgb(h, s, l) {
  h = (((h % 360) + 360) % 360) / 360;
  if (s === 0) {
    const v = l * 255;
    return [v, v, v];
  }
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  const f = (t) => {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  };
  return [f(h + 1 / 3) * 255, f(h) * 255, f(h - 1 / 3) * 255];
}

// Colours tuned for a dark "screen": lifted, saturated, never too dark to read.
function vividGlow({ r, g, b }) {
  const [h, s, l] = rgbToHsl(r, g, b);
  return hslToRgb(h, clamp(s * 1.55, 0, 1), clamp(l * 1.05 + 0.1, 0.38, 0.82));
}

function isEyeCell(fx, fy, sat, lum) {
  const inEyes = (fx > 0.3 && fx < 0.5) || (fx > 0.6 && fx < 0.8);
  return inEyes && fy > 0.4 && fy < 0.65 && sat > 0.4 && lum > 0.22;
}

// --- load & crop ---
const source = await sharp(SRC)
  .extract(CROP)
  .blur(BLUR)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });
const { data, info } = source;
const W = info.width;
const H = info.height;

// --- background mask: flood fill from the top and upper sides ---
const pixel = (x, y) => (y * W + x) * 4;
const distance = (i, j) =>
  Math.hypot(data[i] - data[j], data[i + 1] - data[j + 1], data[i + 2] - data[j + 2]);

const seed = [0, 0, 0];
let seedCount = 0;
for (let x = 0; x < W; x += 8) {
  const i = pixel(x, 0);
  seed[0] += data[i];
  seed[1] += data[i + 1];
  seed[2] += data[i + 2];
  seedCount++;
}
seed[0] /= seedCount;
seed[1] /= seedCount;
seed[2] /= seedCount;
const seedDistance = (i) => Math.hypot(data[i] - seed[0], data[i + 1] - seed[1], data[i + 2] - seed[2]);

const bg = new Uint8Array(W * H);
const seen = new Uint8Array(W * H);
const stack = [];
for (let x = 0; x < W; x++) {
  stack.push(x);
  stack.push(W + x);
}
for (let y = 0; y < H * 0.55; y++) {
  stack.push(y * W);
  stack.push(y * W + W - 1);
}
while (stack.length) {
  const p = stack.pop();
  if (seen[p]) continue;
  seen[p] = 1;
  const i = p * 4;
  if (seedDistance(i) > 110) continue;
  bg[p] = 1;
  const x = p % W;
  const y = (p - x) / W;
  if (x + 1 < W && !seen[p + 1] && distance(i, (p + 1) * 4) < 26) stack.push(p + 1);
  if (x > 0 && !seen[p - 1] && distance(i, (p - 1) * 4) < 26) stack.push(p - 1);
  if (y + 1 < H && !seen[p + W] && distance(i, (p + W) * 4) < 26) stack.push(p + W);
  if (y > 0 && !seen[p - W] && distance(i, (p - W) * 4) < 26) stack.push(p - W);
}

// --- sample each grid ---
function sampleGrid(cols) {
  const rows = Math.round(cols * (H / W) * 0.6);
  const cellW = W / cols;
  const cellH = H / rows;
  const cells = [];
  for (let gy = 0; gy < rows; gy++) {
    const row = [];
    for (let gx = 0; gx < cols; gx++) {
      let r = 0;
      let g = 0;
      let b = 0;
      let weighted = 0;
      let bgPixels = 0;
      let total = 0;
      const x0 = Math.floor(gx * cellW);
      const x1 = Math.min(W, Math.ceil((gx + 1) * cellW));
      const y0 = Math.floor(gy * cellH);
      const y1 = Math.min(H, Math.ceil((gy + 1) * cellH));
      for (let y = y0; y < y1; y++) {
        for (let x = x0; x < x1; x++) {
          const p = y * W + x;
          total++;
          if (bg[p]) {
            bgPixels++;
            continue;
          }
          const i = p * 4;
          r += data[i];
          g += data[i + 1];
          b += data[i + 2];
          weighted++;
        }
      }
      if (!weighted || bgPixels / total > 0.5) {
        row.push(null);
        continue;
      }
      r /= weighted;
      g /= weighted;
      b /= weighted;
      const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
      const max = Math.max(r, g, b);
      const min = Math.min(r, g, b);
      const sat = max ? (max - min) / max : 0;
      const contrasted = clamp(0.5 + (lum - 0.5) * 1.25, 0, 1);
      const density = clamp((1 - contrasted) * 0.95 + sat * 0.12, 0, 1);
      let charIndex = Math.round(density * (RAMP.length - 1));
      const fx = (gx + 0.5) / cols;
      const fy = (gy + 0.5) / rows;
      const eye = isEyeCell(fx, fy, sat, lum);
      if (eye) charIndex = Math.max(charIndex, 6);
      row.push({ ch: RAMP[charIndex], charIndex, r, g, b, lum, sat, eye });
    }
    cells.push(row);
  }
  return { cols, rows, cells };
}

const grids = Object.fromEntries(GRIDS.map(({ key, cols }) => [key, sampleGrid(cols)]));
const wide = grids.wide;

// --- build a 15-colour palette from the wide grid ---
const colors = [];
for (const row of wide.cells) {
  for (const cell of row) {
    if (cell) colors.push(vividGlow(cell));
  }
}
const K = 14;
const sorted = colors
  .map((c) => ({ c, l: 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2] }))
  .sort((a, b) => a.l - b.l)
  .map((x) => x.c);
let centroids = Array.from({ length: K }, (_, i) => {
  const c = sorted[Math.min(sorted.length - 1, Math.floor(((i + 0.5) / K) * sorted.length))];
  return [...c];
});
for (let iter = 0; iter < 12; iter++) {
  const sums = Array.from({ length: K }, () => [0, 0, 0, 0]);
  for (const c of colors) {
    let best = 0;
    let bestDist = Infinity;
    for (let j = 0; j < K; j++) {
      const dr = c[0] - centroids[j][0];
      const dg = c[1] - centroids[j][1];
      const db = c[2] - centroids[j][2];
      const d = dr * dr * 0.35 + dg * dg * 0.85 + db * db * 0.3;
      if (d < bestDist) {
        bestDist = d;
        best = j;
      }
    }
    sums[best][0] += c[0];
    sums[best][1] += c[1];
    sums[best][2] += c[2];
    sums[best][3]++;
  }
  centroids = centroids.map((old, j) => {
    const s = sums[j];
    return s[3] ? [s[0] / s[3], s[1] / s[3], s[2] / s[3]] : old;
  });
}
const palette = centroids.map(([r, g, b]) => hex(r, g, b));
const AMBER_INDEX = palette.push(AMBER) - 1;

function paletteIndex(cell) {
  if (cell.eye) return AMBER_INDEX;
  const c = vividGlow(cell);
  let best = 0;
  let bestDist = Infinity;
  for (let j = 0; j < palette.length; j++) {
    if (j === AMBER_INDEX) continue;
    const [r, g, b] = palette[j].slice(1).match(/../g).map((h) => parseInt(h, 16));
    const dr = c[0] - r;
    const dg = c[1] - g;
    const db = c[2] - b;
    const d = dr * dr * 0.35 + dg * dg * 0.85 + db * db * 0.3;
    if (d < bestDist) {
      bestDist = d;
      best = j;
    }
  }
  return best;
}

function encode({ cols, rows, cells }) {
  const lines = [];
  let glyphs = 0;
  for (const row of cells) {
    let line = '';
    for (let x = 0; x < cols; x++) {
      const cell = row[x];
      if (!cell) {
        line += '000';
        continue;
      }
      glyphs++;
      const pi = paletteIndex(cell);
      line += `${cell.charIndex}${pi.toString(16)}${cell.eye ? 1 : 0}`;
    }
    lines.push(line);
  }
  return { cols, rows, glyphs, rowsEncoded: lines };
}

const encoded = Object.fromEntries(Object.entries(grids).map(([key, g]) => [key, encode(g)]));

const output = `// Generated by scripts/generate-ascii.mjs from PFP.jpeg. Do not edit by hand.
export type PortraitData = {
  cols: number;
  rows: string[];
  glyphs: number;
  ramp: string;
  amber: string;
  amberIndex: number;
  palette: string[];
};

export const portraitWide: PortraitData = {
  cols: ${encoded.wide.cols},
  glyphs: ${encoded.wide.glyphs},
  ramp: ${JSON.stringify(RAMP)},
  amber: ${JSON.stringify(AMBER)},
  amberIndex: ${AMBER_INDEX},
  palette: ${JSON.stringify(palette, null, 2)},
  rows: ${JSON.stringify(encoded.wide.rowsEncoded, null, 2)},
};

export const portraitCompact: PortraitData = {
  cols: ${encoded.compact.cols},
  glyphs: ${encoded.compact.glyphs},
  ramp: ${JSON.stringify(RAMP)},
  amber: ${JSON.stringify(AMBER)},
  amberIndex: ${AMBER_INDEX},
  palette: ${JSON.stringify(palette, null, 2)},
  rows: ${JSON.stringify(encoded.compact.rowsEncoded, null, 2)},
};
`;

const outPath = path.join('src', 'data', 'portrait.ts');
await fs.mkdir(path.dirname(outPath), { recursive: true });
await fs.writeFile(outPath, output);
console.log(`wrote ${outPath}`);
console.log(`wide ${encoded.wide.cols}×${encoded.wide.rows} (${encoded.wide.glyphs} glyphs)`);
console.log(`compact ${encoded.compact.cols}×${encoded.compact.rows} (${encoded.compact.glyphs} glyphs)`);
console.log(`palette ${palette.length}: ${palette.join(' ')}`);
