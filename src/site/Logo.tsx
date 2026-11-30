/*
  The Maetrixs logo.
  The x is two arcs that meet in the middle: two people, one tap.
  The same glyph is the app icon and the favicon.
*/

export const XGlyph = ({ a = 'var(--mx-again)', b = 'var(--mx-deep)' }: { a?: string; b?: string }) => (
  <svg className="mx-logo__x" viewBox="0 0 10 10" aria-hidden="true" focusable="false">
    <path d="M1.6 1.2 Q8.4 5 1.6 8.8" stroke={a} />
    <path d="M8.4 1.2 Q1.6 5 8.4 8.8" stroke={b} />
  </svg>
);

export const Wordmark = () => (
  <span className="mx-logo" aria-label="Maetrixs" role="img">
    <span aria-hidden="true">maetri</span>
    <XGlyph />
    <span aria-hidden="true">s</span>
  </span>
);
