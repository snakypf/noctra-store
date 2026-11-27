import React from 'react';

interface VizenLogoProps {
  customLogoUrl?: string;
  showWordmark?: boolean;
  size?: number;
  onClick?: () => void;
}

export const VizenSunEmblem: React.FC<{ size?: number; className?: string }> = ({
  size = 42,
  className = '',
}) => {
  // Generate 12 long sinuous flame rays every 30 deg, and 12 short pointed rays at +15 deg offset
  const angles = Array.from({ length: 12 }, (_, i) => i * 30);

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`vizen-logo-emblem ${className}`}
      aria-label="VIZEN Solar Emblem"
    >
      <defs>
        <radialGradient id="vizenSunCoreGrad" cx="45%" cy="40%" r="65%">
          <stop offset="0%" stopColor="#F23827" />
          <stop offset="55%" stopColor="#DA221E" />
          <stop offset="100%" stopColor="#A91212" />
        </radialGradient>
        <linearGradient id="vizenRayGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F03324" />
          <stop offset="60%" stopColor="#D8201B" />
          <stop offset="100%" stopColor="#B31313" />
        </linearGradient>
        {/* Subtle stone/vintage Distress Texture matching uploaded reference */}
        <filter id="vizenVintageGrain" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves="2"
            result="noise"
          />
          <feColorMatrix
            type="matrix"
            values="1 0 0 0 0  0 0.2 0 0 0  0 0 0.2 0 0  0 0 0 0.14 0"
            in="noise"
            result="coloredNoise"
          />
          <feComposite operator="in" in="coloredNoise" in2="SourceGraphic" result="grain" />
          <feBlend mode="multiply" in="SourceGraphic" in2="grain" />
        </filter>
      </defs>

      <g filter="url(#vizenVintageGrain)">
        {/* Outer Ring Base connecting rays */}
        <circle cx="100" cy="100" r="39.5" fill="url(#vizenRayGrad)" />

        {/* 12 Long Wavy Flame Solar Rays */}
        {angles.map((angle) => (
          <g key={`long-${angle}`} transform={`rotate(${angle} 100 100)`}>
            <path
              d="M 91.5 62 C 90.5 50, 95.5 41, 96.2 29 C 96.8 19, 99.2 12, 100 6 C 101.8 13, 104.5 21, 103.5 31 C 102.5 42, 109.5 50, 108.5 62 Z"
              fill="url(#vizenRayGrad)"
            />
          </g>
        ))}

        {/* 12 Shorter Pointed Alternating Solar Spikes */}
        {angles.map((angle) => (
          <g key={`short-${angle + 15}`} transform={`rotate(${angle + 15} 100 100)`}>
            <path
              d="M 95.2 62.5 C 96.5 54, 98.2 46, 100 39.5 C 101.8 46, 103.5 54, 104.8 62.5 Z"
              fill="url(#vizenRayGrad)"
            />
          </g>
        ))}

        {/* Distinct Black Separation Ring around the central sun disc */}
        <circle cx="100" cy="100" r="37.2" fill="#060606" />

        {/* Central Crimson Solar Core */}
        <circle cx="100" cy="100" r="33.8" fill="url(#vizenSunCoreGrad)" />
      </g>
    </svg>
  );
};

export const VizenLogo: React.FC<VizenLogoProps> = ({
  customLogoUrl,
  showWordmark = true,
  size = 42,
  onClick,
}) => {
  return (
    <div
      onClick={onClick}
      className="vizen-logo-wrapper"
      style={{ maxWidth: '160px' }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' && onClick) onClick();
      }}
    >
      {customLogoUrl ? (
        <img
          src={customLogoUrl}
          alt="VIZEN"
          style={{
            width: `${size}px`,
            height: `${size}px`,
            objectFit: 'contain',
            borderRadius: '8px',
          }}
        />
      ) : (
        <VizenSunEmblem size={size} />
      )}
      {showWordmark && (
        <div className="flex flex-col leading-none select-none">
          <span
            className="vizen-heading font-bold tracking-[0.18em] text-[#F8F8FA]"
            style={{ fontSize: '18px' }}
          >
            VIZEN
          </span>
          <span
            className="vizen-mono text-[#8E8E93] tracking-[0.22em] uppercase mt-0.5"
            style={{ fontSize: '8.5px' }}
          >
            NIGHT OPTICS
          </span>
        </div>
      )}
    </div>
  );
};
