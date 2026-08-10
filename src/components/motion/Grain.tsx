'use client';

/**
 * Fine film grain over the whole page. Static rather than animated —
 * an animated grain layer repaints the full viewport every frame for a
 * texture nobody consciously notices.
 */
export default function Grain({ opacity = 0.035 }: { opacity?: number }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[55] mix-blend-multiply"
      style={{
        opacity,
        backgroundImage:
          "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='g'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23g)'/></svg>\")",
        backgroundSize: '180px 180px',
      }}
    />
  );
}
