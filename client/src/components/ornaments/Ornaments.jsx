// Subtle Sri Lankan visual motifs:
// - Moonstone: concentric half-circle bands generated with a loop (sandakada pahana)
// - ContourLines: low-opacity tea-hill elevation curves
// - BotanicalLeaf: gentle corner foliage for the footer
// - FooterWave: curved top transition into the forest-green footer
// - BrandMark: small header & staff portal monogram
import './Ornaments.css';

const MOONSTONE_RADII = [52, 42, 32, 22, 12];

export function Moonstone({ size = 84, className = '', decorative = true }) {
  return (
    <svg
      className={`moonstone ${className}`.trim()}
      width={size}
      height={Math.round(size * 0.56)}
      viewBox="0 0 120 68"
      fill="none"
      aria-hidden={decorative ? true : undefined}
      focusable="false"
    >
      {MOONSTONE_RADII.map((radius, index) => {
        const x1 = 60 - radius;
        const x2 = 60 + radius;
        const isInner = index === MOONSTONE_RADII.length - 1;
        return (
          <path
            key={radius}
            d={`M ${x1} 62 A ${radius} ${radius} 0 0 1 ${x2} 62`}
            stroke="currentColor"
            strokeWidth={isInner ? 2.4 : 1.5}
            strokeDasharray={index === 1 ? '4 4' : undefined}
            strokeLinecap="round"
            opacity={0.35 + index * 0.14}
          />
        );
      })}
      <line
        x1="6"
        y1="62"
        x2="114"
        y2="62"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.6"
      />
    </svg>
  );
}

export function BrandMark({ size = 32, className = '' }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="18" cy="18" r="16.5" stroke="currentColor" strokeWidth="1.5" opacity="0.35" />
      <path
        d="M7.5 24A10.5 10.5 0 0 1 28.5 24"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M12 24a6 6 0 0 1 12 0"
        stroke="var(--color-saffron)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <line
        x1="7"
        y1="24"
        x2="29"
        y2="24"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

const CONTOUR_OFFSETS = [0, 26, 52, 78, 104, 130];

export function ContourLines({ className = '' }) {
  return (
    <div className={`contour-bg ${className}`.trim()} aria-hidden="true">
      <svg viewBox="0 0 1200 420" preserveAspectRatio="none" focusable="false">
        {CONTOUR_OFFSETS.map((offset, index) => (
          <path
            key={offset}
            d={`M-40 ${240 + offset * 0.45} C 260 ${150 + offset * 0.5}, 480 ${310 + offset * 0.3}, 780 ${200 + offset * 0.45} S 1060 ${140 + offset * 0.35}, 1240 ${230 + offset * 0.4}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            opacity={0.75 - index * 0.08}
          />
        ))}
      </svg>
    </div>
  );
}

export function BotanicalLeaf({ side = 'left', className = '' }) {
  return (
    <svg
      className={`botanical-leaf leaf-sway ${className}`.trim()}
      viewBox="0 0 160 180"
      fill="none"
      aria-hidden="true"
      focusable="false"
      style={side === 'right' ? { '--leaf-flip': -1 } : undefined}
    >
      <g transform={side === 'right' ? 'translate(160 0) scale(-1 1)' : undefined}>
        <path
          d="M14 168C44 126 74 88 122 30"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M44 128c-16-24-12-46 12-56 14 18 10 42-12 56ZM72 92c-16-22-10-44 14-52 14 18 8 40-14 52ZM56 116c24-10 48-2 54 20-20 10-44 2-54-20ZM86 78c24-10 46-2 52 18-20 10-42 2-52-18Z"
          fill="currentColor"
          fillOpacity="0.16"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

export function FooterWave() {
  return (
    <svg
      className="footer-wave"
      viewBox="0 0 1440 72"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M0 72V38C240 4 480 4 720 34C960 64 1200 60 1440 24V72H0Z"
        fill="currentColor"
      />
    </svg>
  );
}
