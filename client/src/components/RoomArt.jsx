// Deterministic generated artwork for a room. No photographs are used: the
// slug picks a gradient and a few architectural shapes, so the same room always
// looks the same.
import './RoomArt.css';

function hashSlug(slug) {
  let hash = 0;

  for (let index = 0; index < slug.length; index += 1) {
    hash = (hash * 31 + slug.charCodeAt(index)) % 100000;
  }

  return hash;
}

export default function RoomArt({ slug, category, className = '' }) {
  const hash = hashSlug(slug || 'room');
  const hue = 196 + (hash % 74);
  const accent = 36 + (hash % 18);
  const id = `room-art-${slug || 'room'}`;

  return (
    <div className={`room-art ${className}`.trim()} aria-hidden="true">
      <svg viewBox="0 0 600 360" preserveAspectRatio="xMidYMid slice" role="presentation">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={`hsl(${hue} 34% 26%)`} />
            <stop offset="60%" stopColor={`hsl(${hue} 42% 15%)`} />
            <stop offset="100%" stopColor={`hsl(${hue + 12} 48% 9%)`} />
          </linearGradient>
          <radialGradient id={`${id}-light`} cx="76%" cy="12%" r="70%">
            <stop offset="0%" stopColor={`hsl(${accent} 78% 78%)`} stopOpacity="0.7" />
            <stop offset="100%" stopColor={`hsl(${accent} 60% 40%)`} stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="600" height="360" fill={`url(#${id})`} />
        <rect width="600" height="360" fill={`url(#${id}-light)`} />

        {/* Window arch */}
        <path
          d={`M${70 + (hash % 40)} 300V${120 + (hash % 40)}a${70 + (hash % 30)} ${70 + (hash % 30)} 0 0 1 ${140 + (hash % 60)} 0v${180 - (hash % 40)}`}
          fill={`hsl(${hue + 8} 30% 34%)`}
          opacity="0.55"
        />
        <path
          d={`M${70 + (hash % 40)} 300V${120 + (hash % 40)}a${70 + (hash % 30)} ${70 + (hash % 30)} 0 0 1 ${140 + (hash % 60)} 0v${180 - (hash % 40)}`}
          fill="none"
          stroke={`hsl(${accent} 52% 72%)`}
          strokeOpacity="0.5"
          strokeWidth="3"
        />

        {/* Horizon and reflection lines */}
        <path
          d="M0 300h600"
          stroke={`hsl(${accent} 50% 70%)`}
          strokeOpacity="0.35"
          strokeWidth="2"
        />
        <path
          d="M340 96h200M340 118h150M340 140h180"
          stroke={`hsl(${accent} 40% 70%)`}
          strokeOpacity="0.25"
          strokeWidth="8"
          strokeLinecap="round"
        />

        {/* Foreground furniture silhouette */}
        <rect
          x="392"
          y="246"
          width="150"
          height="10"
          rx="5"
          fill={`hsl(${hue} 30% 10%)`}
          opacity="0.6"
        />
        <rect
          x="410"
          y="212"
          width="110"
          height="36"
          rx="10"
          fill={`hsl(${hue} 28% 12%)`}
          opacity="0.7"
        />
        <path
          d="M420 300v-30M510 300v-30"
          stroke={`hsl(${hue} 30% 10%)`}
          strokeWidth="6"
          opacity="0.6"
        />
      </svg>

      {category ? <span className="room-art__label">{category}</span> : null}
    </div>
  );
}
