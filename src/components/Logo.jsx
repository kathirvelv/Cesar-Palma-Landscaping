import React from 'react';

/**
 * Custom architectural logo emblem + wordmark for Cesar Palma Landscaping.
 * Supports light (dark-on-stone) and dark (white-on-pine) navbar/footer contexts.
 */
export function Logo({ variant = 'light', compact = false, className = '' }) {
  const isDarkBg = variant === 'dark';
  const titleColor = isDarkBg ? 'text-white' : 'text-[#143326]';
  const subColor = isDarkBg ? 'text-[#D4A253]' : 'text-[#2F7A4D]';

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 64 64"
        fill="none"
        className={`${compact ? 'h-9 w-9' : 'h-11 w-11'} shrink-0 drop-shadow-sm`}
        aria-hidden="true"
      >
        <rect
          width="64"
          height="64"
          rx="16"
          fill={isDarkBg ? '#0C2118' : '#143326'}
        />
        <rect
          x="3"
          y="3"
          width="58"
          height="58"
          rx="13.5"
          stroke="#D4A253"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
        {/* Irrigation droplet */}
        <path
          d="M32 13C32 13 24 22.5 24 27.5C24 31.9183 27.5817 35.5 32 35.5C36.4183 35.5 40 31.9183 40 27.5C40 22.5 32 13 32 13Z"
          fill="#D4A253"
        />
        <path
          d="M32 17.8C32 17.8 27.8 23.4 27.8 26.8C27.8 29.1196 29.6804 31 32 31C34.3196 31 36.2 29.1196 36.2 26.8C36.2 23.4 32 17.8 32 17.8Z"
          fill={isDarkBg ? '#0C2118' : '#143326'}
        />
        {/* Hand-laid terraced turf waves */}
        <path
          d="M11 40.5C18.5 35.5 26.5 35.5 34.5 39.5C41.5 43 47.5 42.5 53 38.5V46C53 49.866 49.866 53 46 53H18C14.134 53 11 49.866 11 46V40.5Z"
          fill="#2F7A4D"
        />
        <path
          d="M11 45.2C18 41.2 27 41.8 35.5 45.5C42.5 48.5 48 47.8 53 44.8V47.5C53 50.5376 50.5376 53 47.5 53H16.5C13.4624 53 11 50.5376 11 47.5V45.2Z"
          fill="#58B378"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`font-display font-bold tracking-tight whitespace-nowrap ${
            compact ? 'text-base sm:text-lg' : 'text-lg sm:text-xl'
          } ${titleColor}`}
        >
          Cesar Palma
        </span>
        <span
          className={`text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.18em] mt-1 whitespace-nowrap ${subColor}`}
        >
          Landscaping • NC
        </span>
      </div>
    </div>
  );
}
