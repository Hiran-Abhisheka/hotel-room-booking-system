// Inline SVG artwork fallback used by <Photo> whenever a local .webp photo
// is missing or fails to load. Colours come directly from CSS tokens so both
// light and dark themes stay harmonious with zero external requests.
import { useId } from 'react';

export default function ArtFallback({ variant = 'sunset-coast', className = '' }) {
  const uid = useId().replace(/:/g, '');

  if (variant === 'tea-hills') {
    return (
      <svg
        className={`photo__fallback ${className}`.trim()}
        viewBox="0 0 800 560"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-sand)" />
            <stop offset="100%" stopColor="var(--color-bg)" />
          </linearGradient>
        </defs>
        <rect width="800" height="560" fill={`url(#${uid}-sky)`} />
        <circle cx="620" cy="128" r="46" fill="var(--color-saffron)" opacity="0.45" />
        <path
          d="M0 320Q180 230 390 295T800 260V560H0Z"
          fill="var(--color-primary)"
          opacity="0.28"
        />
        <path
          d="M0 375Q220 295 450 365T800 330V560H0Z"
          fill="var(--color-primary)"
          opacity="0.52"
        />
        <path
          d="M0 440Q240 375 510 435T800 400V560H0Z"
          fill="var(--color-primary)"
          opacity="0.82"
        />
      </svg>
    );
  }

  if (variant === 'room') {
    return (
      <svg
        className={`photo__fallback ${className}`.trim()}
        viewBox="0 0 800 600"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        focusable="false"
      >
        <rect width="800" height="600" fill="var(--color-sand)" />
        {/* Sunlight glow and arched verandah window */}
        <circle cx="560" cy="170" r="140" fill="var(--color-saffron)" opacity="0.22" />
        <path
          d="M140 430V210a130 130 0 0 1 260 0v220Z"
          fill="var(--color-primary)"
          opacity="0.18"
        />
        <path
          d="M170 430V220a100 100 0 0 1 200 0v210Z"
          fill="var(--color-bg)"
          stroke="var(--color-accent)"
          strokeOpacity="0.45"
          strokeWidth="3"
        />
        {/* Horizon through window */}
        <path d="M170 340h200" stroke="var(--color-primary)" strokeOpacity="0.3" strokeWidth="2" />
        {/* Timber bed silhouette */}
        <rect x="420" y="348" width="240" height="72" rx="18" fill="var(--color-primary)" opacity="0.72" />
        <rect x="448" y="324" width="184" height="32" rx="12" fill="var(--color-accent)" opacity="0.6" />
        <line x1="70" y1="430" x2="730" y2="430" stroke="var(--color-accent)" strokeOpacity="0.4" strokeWidth="3" />
      </svg>
    );
  }

  if (variant === 'food') {
    return (
      <svg
        className={`photo__fallback ${className}`.trim()}
        viewBox="0 0 800 540"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        focusable="false"
      >
        <rect width="800" height="540" fill="var(--color-sand)" />
        <circle cx="400" cy="270" r="164" fill="var(--color-bg)" stroke="var(--color-accent)" strokeOpacity="0.35" strokeWidth="3" />
        <circle cx="400" cy="270" r="118" fill="var(--color-saffron)" opacity="0.26" />
        <circle cx="345" cy="255" r="38" fill="var(--color-accent)" opacity="0.55" />
        <circle cx="450" cy="245" r="30" fill="var(--color-primary)" opacity="0.58" />
        <circle cx="410" cy="325" r="34" fill="var(--color-saffron)" opacity="0.65" />
        <path d="M150 440c60-20 130-16 190 8" stroke="var(--color-primary)" strokeOpacity="0.35" strokeWidth="3" fill="none" strokeLinecap="round" />
      </svg>
    );
  }

  // Default: sunset-coast
  return (
    <svg
      className={`photo__fallback ${className}`.trim()}
      viewBox="0 0 1200 720"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${uid}-horizon`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--color-primary)" />
          <stop offset="55%" stopColor="var(--color-accent)" stopOpacity="0.7" />
          <stop offset="100%" stopColor="var(--color-sand)" />
        </linearGradient>
      </defs>
      <rect width="1200" height="720" fill={`url(#${uid}-horizon)`} />
      <circle cx="880" cy="220" r="96" fill="var(--color-saffron)" opacity="0.65" />
      <path
        d="M0 440C240 410 480 470 760 435C980 408 1100 430 1200 420V720H0Z"
        fill="var(--color-primary)"
        opacity="0.7"
      />
      <path
        d="M0 530C280 495 580 565 880 520C1040 498 1140 520 1200 515V720H0Z"
        fill="var(--color-primary)"
        opacity="0.92"
      />
      {/* Gentle palm silhouette */}
      <path
        d="M170 640C178 490 198 370 232 270"
        stroke="var(--color-ink)"
        strokeWidth="12"
        strokeLinecap="round"
        opacity="0.35"
      />
      <path
        d="M232 270c-44-24-96-14-128 22M232 270c-22-46-66-64-112-46M232 270c42-34 98-28 134 10M232 270c48 4 86 34 104 72"
        stroke="var(--color-ink)"
        strokeWidth="7"
        strokeLinecap="round"
        opacity="0.32"
        fill="none"
      />
    </svg>
  );
}
