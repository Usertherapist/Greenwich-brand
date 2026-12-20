import React from 'react';

interface LogoProps {
  className?: string;
}

/**
 * Official approved GreenWich Final B logotype ("گرینویچ") — real transparent PNG
 * extracted directly from the official GreenWich - Final B (main logo) artwork.
 */
export const GreenwichLogo: React.FC<LogoProps> = ({ className = 'w-64 h-auto' }) => {
  return (
    <img
      src="/images/logo-b.png"
      alt="گرینویچ | GreenWich - Final B (Main Logo)"
      className={`select-none object-contain ${className}`}
      draggable={false}
    />
  );
};
