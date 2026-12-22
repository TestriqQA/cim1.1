/**
 * The mark of the Cinute InfoMedia logo as sharp vector artwork. Shapes and
 * colours are taken from public/images/CIM-LOGO-White.png. Always show it whole
 * and in these colours: the blends belong to the logo itself, and are the only
 * gradients in this design.
 */
const BLENDS = {
  // [from x, to x, colour stops]
  top: [163, 379, ["#d359ff", "#bb3dea", "#a323d5", "#8a00bd"]],
  left: [0, 215.5, ["#fdc500", "#f7a200", "#f18000", "#ed5f00"]],
  low: [107, 322.5, ["#01fcdb", "#00cdd0", "#00a0c6", "#0772bc"]],
  overlap: [158.5, 215.5, ["#222074", "#1c1c63"]],
  dot: [70, 137, ["#00a98a", "#00af90"]],
} as const;

export function LogoMark({ id, className = "" }: { id: string; className?: string }) {
  const paint = (name: keyof typeof BLENDS) => `url(#${id}-${name})`;
  return (
    <svg viewBox="-1 85 381 348" aria-hidden="true" className={`rd-arrows ${className}`} fill="none" strokeWidth="57" strokeLinecap="round">
      <defs>
        {Object.entries(BLENDS).map(([name, [x1, x2, stops]]) => (
          <linearGradient key={name} id={`${id}-${name}`} gradientUnits="userSpaceOnUse" x1={x1} x2={x2} y1="0" y2="0">
            {stops.map((color, i) => (
              <stop key={color} offset={i / (stops.length - 1)} stopColor={color} />
            ))}
          </linearGradient>
        ))}
      </defs>
      <path pathLength="1" d="M28.5 171H187V328.5" stroke={paint("left")} />
      <path pathLength="1" d="M135.5 245.5H293.5V403.5" stroke={paint("low")} />
      <path pathLength="1" d="M192.5 114.5H350.5V272.5" stroke={paint("top")} />
      <rect x="158.5" y="217" width="57" height="57" fill={paint("overlap")} />
      <circle cx="103.5" cy="331.5" r="32.5" fill={paint("dot")} />
    </svg>
  );
}
