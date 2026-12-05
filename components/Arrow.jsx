// Brand action icon: a plain line arrow (same style as Mountain Drop).
// Colour follows the text colour of the button or link it sits in.
export function Arrow({ size = 16 }) {
  return (
    <svg className="arrow" width={size} height={size} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 10h13M11 5l5 5-5 5" />
    </svg>
  );
}

export function LongArrow() {
  return (
    <svg className="arrow-line" width="26" height="12" viewBox="0 0 26 12" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
      <path d="M1 6h23M19 1l5 5-5 5" />
    </svg>
  );
}
