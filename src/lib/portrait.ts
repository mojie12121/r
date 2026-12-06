import type { PortraitData } from '../data/portrait';

/** Decode the compact rows into full-width lines for the visual portrait. */
export function toLines(data: PortraitData): string[] {
  return data.rows.map((row) => {
    let line = '';
    for (let x = 0; x < data.cols; x++) {
      line += data.ramp[row.charCodeAt(x) - 48] ?? ' ';
    }
    return line;
  });
}

/** The portrait as plain, copyable text. */
export function toPlainText(data: PortraitData): string {
  return toLines(data)
    .map((line) => line.replace(/\s+$/, ''))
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
