import type { PortraitData } from '../data/portrait';

/** Decode the compact row strings into full-width ASCII lines. */
export function toLines(data: PortraitData): string[] {
  return data.rows.map((row) => {
    let line = '';
    for (let x = 0; x < data.cols; x++) {
      line += data.ramp[row.charCodeAt(x) - 48] ?? ' ';
    }
    return line;
  });
}
