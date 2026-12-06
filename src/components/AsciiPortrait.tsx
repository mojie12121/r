import { useMemo } from 'react';
import type { PortraitData } from '../data/portrait';
import { toLines } from '../lib/portrait';

type AsciiPortraitProps = {
  data: PortraitData;
  className?: string;
};

export function AsciiPortrait({ data, className = '' }: AsciiPortraitProps) {
  const lines = useMemo(() => toLines(data), [data]);

  return (
    <div
      className={`ascii ${className}`.trim()}
      role="img"
      aria-label="ASCII portrait of a raccoon, generated from PFP.jpeg"
    >
      <div className="ascii-pre" aria-hidden="true">
        {lines.map((line, y) => (
          <div
            className="ascii-row"
            key={y}
            style={{ animationDelay: `${300 + y * 6}ms` }}
          >
            {line}
          </div>
        ))}
      </div>
    </div>
  );
}
