import React from 'react';

interface LogoProps {
  variant?: 'primary' | 'monogram' | 'wordmark';
  theme?: 'dark' | 'light';
  className?: string;
}

export const DecorByNasirLogo: React.FC<LogoProps> = ({
  variant = 'primary',
  theme = 'dark',
  className = '',
}) => {
  const textColor = theme === 'dark' ? 'text-[#FAF6ED]' : 'text-[#11100E]';
  const subTextColor = theme === 'dark' ? 'text-[#D6B56D]' : 'text-[#766B5E]';
  const monogramStroke = theme === 'dark' ? '#D6B56D' : '#B58A3C';
  const innerFill = theme === 'dark' ? '#FAF6ED' : '#11100E';

  const MonogramMark = (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-10 w-10 shrink-0"
      aria-hidden="true"
    >
      {/* Fine outer architectural frame */}
      <rect
        x="4"
        y="4"
        width="56"
        height="56"
        rx="2"
        stroke={monogramStroke}
        strokeWidth="1"
        strokeOpacity="0.45"
      />
      {/* Luxury arch inspired by wedding stage architecture */}
      <path
        d="M14 48V24C14 16.5 21 12 32 12C43 12 50 16.5 50 24V48"
        stroke={monogramStroke}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Top diamond crest */}
      <path d="M29 10L32 7L35 10L32 13L29 10Z" fill={monogramStroke} />
      {/* DBN refined serif monogram */}
      <text
        x="32"
        y="38"
        textAnchor="middle"
        fill={innerFill}
        fontFamily="Cormorant Garamond, Georgia, serif"
        fontSize="16"
        fontWeight="600"
        letterSpacing="1.6"
      >
        DBN
      </text>
      {/* Subtle ornamental base line */}
      <line x1="20" y1="45" x2="44" y2="45" stroke={monogramStroke} strokeWidth="1" />
    </svg>
  );

  if (variant === 'monogram') {
    return <span className={`inline-flex items-center ${className}`}>{MonogramMark}</span>;
  }

  if (variant === 'wordmark') {
    return (
      <span className={`inline-flex flex-col leading-none ${className}`}>
        <span
          className={`font-display text-lg sm:text-xl font-semibold tracking-[0.18em] uppercase whitespace-nowrap ${textColor}`}
        >
          DECOR BY NASIR
        </span>
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-3 shrink-0 ${className}`}>
      {MonogramMark}
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-base sm:text-lg font-semibold tracking-[0.18em] uppercase whitespace-nowrap ${textColor}`}
        >
          DECOR BY NASIR
        </span>
        <span
          className={`font-sans-body text-[9px] tracking-[0.28em] uppercase mt-1 whitespace-nowrap ${subTextColor}`}
        >
          MULTAN · PAKISTAN
        </span>
      </span>
    </span>
  );
};
