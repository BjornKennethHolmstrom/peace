// The heart from the site's symbol, inside four rings. Each ring is one of the
// barriers to peace, and each has an opening.
const rings = [
  { barrier: 'sovereignty', radius: 90, from: '140deg', color: 'stroke-sovereignty' },
  { barrier: 'resources', radius: 72, from: '-105deg', color: 'stroke-resources' },
  { barrier: 'competition', radius: 54, from: '190deg', color: 'stroke-competition' },
  { barrier: 'freerider', radius: 36, from: '-75deg', color: 'stroke-freerider' },
] as const;

export type Barrier = (typeof rings)[number]['barrier'];

// Where the openings meet, and half their width
const direction = (155 * Math.PI) / 180;
const halfWidth = 11;

function ringPath(radius: number) {
  const gap = Math.asin(halfWidth / radius);
  const point = (angle: number) =>
    `${(radius * Math.cos(angle)).toFixed(2)} ${(radius * Math.sin(angle)).toFixed(2)}`;
  return `M ${point(direction + gap)} A ${radius} ${radius} 0 1 1 ${point(direction - gap)}`;
}

type Props = { only?: Barrier; animated?: boolean; className?: string };

export default function Rings({ only, animated, className = '' }: Props) {
  return (
    <svg viewBox="-97 -97 194 194" aria-hidden="true" className={`rtl:-scale-x-100 ${className}`}>
      {rings.map(({ barrier, radius, from, color }) => (
        <path
          key={barrier}
          d={ringPath(radius)}
          fill="none"
          strokeWidth="11"
          className={`${only && only !== barrier ? 'stroke-sea/20' : color} ${animated ? 'ring-opening' : ''}`}
          style={animated ? ({ '--from': from } as React.CSSProperties) : undefined}
        />
      ))}
      <circle r="21" className={only ? 'fill-sea/20' : 'fill-sea'} />
      <path
        transform="translate(-23 -22) scale(0.46)"
        d="M50 75C50 75 25 55 25 40C25 32 31 25 40 25C45 25 48 28 50 32C52 28 55 25 60 25C69 25 75 32 75 40C75 55 50 75 50 75Z"
        className="fill-white"
      />
    </svg>
  );
}
