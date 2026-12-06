import type { PortraitData } from '../data/portrait';

export type AsciiMode = 'ink' | 'color';

export type AsciiRun = {
  text: string;
  color: string;
  eye: boolean;
};

const INHERIT = 'currentColor';

/** Decode the compact row strings into runs that can be painted by the DOM. */
export function buildRuns(data: PortraitData, mode: AsciiMode): AsciiRun[][] {
  return data.rows.map((row) => {
    const runs: AsciiRun[] = [];
    let current: AsciiRun | undefined;

    for (let x = 0; x < data.cols; x++) {
      const base = x * 3;
      const charIndex = row.charCodeAt(base) - 48;
      const paletteIndex = parseInt(row[base + 1], 16);
      const eye = row[base + 2] === '1';
      const ch = data.ramp[charIndex] ?? ' ';
      const color =
        ch === ' '
          ? INHERIT
          : eye
            ? data.amber
            : mode === 'ink'
              ? INHERIT
              : (data.palette[paletteIndex] ?? data.amber);

      if (current && current.color === color && current.eye === eye) {
        current.text += ch;
      } else {
        current = { text: ch, color, eye };
        runs.push(current);
      }
    }

    return runs;
  });
}

/** The portrait as plain, copyable text. */
export function toPlainText(data: PortraitData): string {
  return data.rows
    .map((row) => {
      let line = '';
      for (let x = 0; x < data.cols; x++) {
        line += data.ramp[row.charCodeAt(x * 3) - 48] ?? ' ';
      }
      return line.replace(/\s+$/, '');
    })
    .join('\n');
}

/** Clipboard with a small legacy fallback for older browsers. */
export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fall through to execCommand
  }

  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '0';
    area.style.left = '-9999px';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  } catch {
    return false;
  }
}
