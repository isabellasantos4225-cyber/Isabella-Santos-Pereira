import React from 'react';

interface JMWLogoProps {
  logoUrl?: string | null;
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
  className?: string;
}

/**
 * Official JMW PLACE Identity Component.
 * Preserves 100% original aspect ratio (object-contain) whenever an image logo is provided,
 * without stretching, cropping, or altering colors.
 */
export const JMWLogo: React.FC<JMWLogoProps> = ({
  logoUrl,
  size = 'md',
  showSubtitle = false,
  className = '',
}) => {
  const imageDimensions = {
    sm: 'h-9 max-w-[160px]',
    md: 'h-14 max-w-[220px]',
    lg: 'h-24 sm:h-28 max-w-[300px]',
  }[size];

  if (logoUrl) {
    return (
      <div className={`inline-flex flex-col items-center justify-center ${className}`}>
        <img
          src={logoUrl}
          alt="JMW PLACE"
          referrerPolicy="no-referrer"
          className={`${imageDimensions} w-auto object-contain select-none`}
        />
      </div>
    );
  }

  // Faithful vector crest + wordmark when no external PNG has been uploaded yet
  if (size === 'sm') {
    return (
      <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none ${className}`}>
        <svg
          viewBox="0 0 44 44"
          className="w-8 h-8 shrink-0"
          aria-hidden="true"
          fill="none"
        >
          <defs>
            <linearGradient id="jmwGoldSm" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F5E19C" />
              <stop offset="50%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="#9A7617" />
            </linearGradient>
          </defs>
          <rect
            x="1.5"
            y="1.5"
            width="41"
            height="41"
            rx="10"
            fill="#07070A"
            stroke="url(#jmwGoldSm)"
            strokeWidth="1.5"
          />
          <path
            d="M25.8 13.5c.7-.9 1.2-2.1 1.1-3.3-1 .1-2.3.7-3 1.6-.6.7-1.2 2-1 3.1 1.1.1 2.2-.5 2.9-1.4ZM28.8 24c0-3 2.4-4.4 2.5-4.5-1.4-2-3.5-2.3-4.3-2.3-1.8-.2-3.6 1.1-4.5 1.1-.9 0-2.4-1.1-3.9-1-2 0-3.9 1.2-4.9 3-2.1 3.6-.5 9 1.5 11.9 1 1.4 2.2 3 3.8 2.9 1.5-.1 2.1-1 3.9-1 1.8 0 2.3 1 3.9.9 1.6 0 2.7-1.4 3.7-2.9 1.1-1.7 1.6-3.3 1.6-3.4-.1-.1-3.3-1.3-3.3-4.7Z"
            fill="url(#jmwGoldSm)"
          />
        </svg>
        <span className="font-display font-bold tracking-wider text-base text-white">
          JMW <span className="text-[#D4AF37]">PLACE</span>
        </span>
      </span>
    );
  }

  const crestSize = size === 'lg' ? 'w-20 h-20 sm:w-24 sm:h-24' : 'w-14 h-14';
  const wordmarkSize = size === 'lg' ? 'text-2xl sm:text-3xl' : 'text-xl';

  return (
    <div className={`inline-flex flex-col items-center select-none ${className}`}>
      <svg
        viewBox="0 0 96 96"
        className={`${crestSize} shrink-0`}
        role="img"
        aria-label="Logo Oficial JMW PLACE"
        fill="none"
      >
        <defs>
          <linearGradient id="jmwGoldLg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F9E8A8" />
            <stop offset="45%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#8E6B12" />
          </linearGradient>
          <linearGradient id="jmwSurface" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#12131A" />
            <stop offset="100%" stopColor="#050507" />
          </linearGradient>
        </defs>
        <rect
          x="3"
          y="3"
          width="90"
          height="90"
          rx="22"
          fill="url(#jmwSurface)"
          stroke="url(#jmwGoldLg)"
          strokeWidth="2"
        />
        <rect
          x="9"
          y="9"
          width="78"
          height="78"
          rx="17"
          stroke="#D4AF37"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
        {/* Minimalist premium emblem */}
        <path
          d="M54.8 25.2c1.5-1.8 2.5-4.4 2.2-6.9-2.2.1-4.9 1.5-6.4 3.3-1.4 1.6-2.6 4.2-2.2 6.7 2.4.2 4.9-1.2 6.4-3.1ZM61.2 47.4c-.1-6.3 5.1-9.3 5.3-9.5-2.9-4.2-7.4-4.8-9-4.9-3.8-.4-7.5 2.3-9.5 2.3-2 0-5-2.2-8.2-2.2-4.2.1-8.1 2.5-10.3 6.3-4.4 7.6-1.1 18.9 3.1 25.1 2.1 3 4.6 6.4 7.9 6.3 3.2-.1 4.4-2.1 8.2-2.1 3.8 0 4.9 2.1 8.3 2 3.4-.1 5.6-3.1 7.7-6.1 2.4-3.5 3.4-6.9 3.5-7.1-.1-.1-6.9-2.7-7-10.1Z"
          fill="url(#jmwGoldLg)"
        />
        <path
          d="M28 79H68"
          stroke="#DC2626"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <div className="mt-3 text-center">
        <span className={`font-display font-bold tracking-[0.16em] ${wordmarkSize} text-white block`}>
          JMW <span className="text-[#D4AF37]">PLACE</span>
        </span>
        {showSubtitle && (
          <span className="block mt-1 text-xs tracking-[0.22em] text-zinc-400">
            ESPECIALISTA APPLE
          </span>
        )}
      </div>
    </div>
  );
};
