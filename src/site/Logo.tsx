import { useId } from 'react';

/*
  The Maetrixs logo: two friends, one arm around the other's shoulder.
  Together they draw the m of maetrixs.
*/

export const Mark = ({ size = 28 }: { size?: number }) => {
  const id = useId().replace(/:/g, '');
  return (
    <svg className="mx-mark" width={size} height={size} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <defs>
        <mask id={`cut-${id}`} maskUnits="userSpaceOnUse" x="-10" y="-10" width="120" height="120">
          <rect x="-10" y="-10" width="120" height="120" fill="#fff" />
          <path
            d="M46 86 V56 A20 20 0 0 1 86 56 V86"
            fill="none"
            stroke="#000"
            strokeWidth="17"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </mask>
      </defs>
      <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="9">
        <path d="M14 86 V56 A20 20 0 0 1 50.4 44.5" stroke="var(--mx-again)" mask={`url(#cut-${id})`} />
        <path d="M46 86 V56 A20 20 0 0 1 86 56 V86" stroke="var(--mx-deep)" />
      </g>
      <circle cx="34" cy="20" r="8" fill="var(--mx-again)" />
      <circle cx="66" cy="20" r="8" fill="var(--mx-deep)" />
    </svg>
  );
};

export const Wordmark = () => (
  <span className="mx-logo" aria-label="Maetrixs" role="img">
    <Mark size={30} />
    <span aria-hidden="true">maetrixs</span>
  </span>
);
