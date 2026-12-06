import { useMemo } from 'react';
import type { PortraitData } from '../data/portrait';
import { buildRuns, type AsciiMode } from '../lib/portrait';

type AsciiPortraitProps = {
  data: PortraitData;
  mode: AsciiMode;
  className?: string;
};

export function AsciiPortrait({ data, mode, className = '' }: AsciiPortraitProps) {
  const rows = useMemo(() => buildRuns(data, mode), [data, mode]);

  return (
    <div
      className={`ascii ${className}`.trim()}
      role="img"
      aria-label="ASCII portrait of a raccoon, generated from PFP.jpeg"
    >
      <div className="ascii-pre" aria-hidden="true">
        {rows.map((runs, y) => (
          <div
            className="ascii-row"
            key={y}
            style={{ animationDelay: `${300 + y * 6}ms` }}
          >
            {runs.map((run, i) => (
              <span
                key={i}
                className={run.eye ? 'ascii-eye' : undefined}
                style={{ color: run.color }}
              >
                {run.text}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
