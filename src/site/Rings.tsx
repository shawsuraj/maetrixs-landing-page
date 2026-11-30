import { useEffect, useState } from 'react';
import type { Ring } from './content';

/*
  The signature element: three weekly rings rising over the horizon like a sun.
  They fill once on load. Outer to inner: New, Again, Deep.
*/

const CX = 380;
const CY = 380;

const ARCS: { ring: Ring; r: number; fill: number; label: string }[] = [
  { ring: 'new', r: 340, fill: 0.62, label: 'New' },
  { ring: 'again', r: 268, fill: 0.84, label: 'Again' },
  { ring: 'deep', r: 196, fill: 0.48, label: 'Deep' },
];

export const HorizonRings = () => {
  const [risen, setRisen] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setRisen(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <svg viewBox="0 0 760 380" aria-hidden="true" focusable="false">
      {ARCS.map(({ ring, r, fill, label }, i) => {
        const d = `M ${CX - r} ${CY} A ${r} ${r} 0 0 1 ${CX + r} ${CY}`;
        const length = Math.PI * r;
        return (
          <g key={ring}>
            <path className="mx-ring-track" d={d} strokeWidth={8} />
            <path
              className={`mx-ring mx-ring--${ring}`}
              d={d}
              strokeWidth={8}
              strokeDasharray={length}
              strokeDashoffset={risen ? length * (1 - fill) : length}
              style={{ transitionDelay: `${0.25 + i * 0.18}s` }}
            />
            <text className="mx-ring-label" x={CX - r} y={CY + 26} textAnchor="middle">
              {label}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

export const MiniRing = ({ ring, fill }: { ring: Ring; fill: number }) => {
  const r = 18;
  const c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 44 44" aria-hidden="true" focusable="false">
      <circle className="mx-ring-track" cx="22" cy="22" r={r} strokeWidth={5} />
      <circle
        className={`mx-ring mx-ring--${ring}`}
        cx="22"
        cy="22"
        r={r}
        strokeWidth={5}
        strokeDasharray={c}
        strokeDashoffset={c * (1 - fill)}
        transform="rotate(-90 22 22)"
      />
    </svg>
  );
};

export const ringColor: Record<Ring, string> = {
  new: 'var(--mx-new)',
  again: 'var(--mx-again)',
  deep: 'var(--mx-deep)',
};

/* Static rings that sit behind a glass panel, so the panel reads as glass. */
export const BackdropRings = () => (
  <svg className="mx-join-stage__rings" viewBox="0 0 420 420" aria-hidden="true" focusable="false">
    <circle cx="210" cy="210" r="190" stroke="var(--mx-new)" strokeDasharray="760 1200" transform="rotate(-140 210 210)" />
    <circle cx="210" cy="210" r="145" stroke="var(--mx-again)" strokeDasharray="700 1000" transform="rotate(-120 210 210)" />
    <circle cx="210" cy="210" r="100" stroke="var(--mx-deep)" strokeDasharray="330 700" transform="rotate(-100 210 210)" />
  </svg>
);
