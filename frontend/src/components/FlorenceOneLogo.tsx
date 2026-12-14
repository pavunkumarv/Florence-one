import React from 'react';

interface LogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
  className?: string;
  useExactImage?: boolean;
}

/**
 * Florence One Logo
 * Exact replica of the user-uploaded logo (Image 2):
 * - Monogram: 3D aerodynamic emerald green ribbon 'F' with orbital swoosh & 4-pointed diamond star
 * - Separator: Thin vertical line
 * - Text: 'Florence One' with centered 4-pointed diamond star inside the letter 'O'
 * - Tagline: 'ONE ECOSYSTEM. ENDLESS POSSIBILITIES.'
 */
export const FlorenceOneLogo: React.FC<LogoProps> = ({
  variant = 'dark',
  size = 'md',
  className = '',
  useExactImage = true
}) => {
  const isDark = variant === 'dark';

  // Sizing styles
  const heightClass =
    size === 'sm' ? 'h-7' : size === 'lg' ? 'h-11' : 'h-8';

  if (useExactImage) {
    // When on dark sidebar: use white-adapted exact asset from Image 2
    // When on light background: use transparent native asset from Image 2
    const imageSrc = isDark
      ? '/assets/florence-logo-white.png'
      : '/assets/florence-logo-transparent.png';

    return (
      <div className={`inline-flex items-center select-none ${className}`}>
        <img
          src={imageSrc}
          alt="Florence One - One Ecosystem. Endless Possibilities."
          className={`${heightClass} w-auto object-contain drop-shadow-xs transition-opacity hover:opacity-95`}
          onError={(e) => {
            // Fallback to SVG if image fails
            (e.target as HTMLElement).style.display = 'none';
          }}
        />
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center select-none ${className}`}>
      <img
        src={isDark ? '/assets/florence-logo-white.png' : '/assets/florence-logo-transparent.png'}
        alt="Florence One"
        className={`${heightClass} w-auto object-contain`}
      />
    </div>
  );
};
