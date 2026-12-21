import { useState } from 'react';
import { BRAND_INFO } from '../data/brand';

interface BrandLogoProps {
  variant?: 'default' | 'footer';
  className?: string;
}

/**
 * Renders the official Bazaargrow.com horizontal logo cleanly cropped
 * from the square source asset (/assets/aistudio/image_9b747c6f.png).
 */
export function BrandLogo({ variant = 'default', className = '' }: BrandLogoProps) {
  const [imageError, setImageError] = useState(false);

  if (imageError) {
    return (
      <span
        className={`inline-flex items-baseline font-display font-extrabold tracking-tight whitespace-nowrap shrink-0 ${
          variant === 'footer' ? 'text-2xl text-[#10366B]' : 'text-xl text-[#10366B]'
        } ${className}`}
      >
        <span>Bazaar</span>
        <span className="text-[#F28C00]">Grow</span>
        <span className="text-sm font-bold">.com</span>
      </span>
    );
  }

  const sizeClasses =
    variant === 'footer'
      ? 'h-14 w-[210px]'
      : 'h-11 w-[166px] sm:h-12 sm:w-[178px]';

  return (
    <span
      className={`relative block overflow-hidden shrink-0 select-none ${sizeClasses} ${className}`}
      aria-label={BRAND_INFO.name}
    >
      <img
        src={BRAND_INFO.logoPath}
        alt="Bazaargrow.com — Grow Your Business Online"
        referrerPolicy="no-referrer"
        onError={() => setImageError(true)}
        className="absolute left-1/2 top-1/2 w-[108%] max-w-none -translate-x-1/2 -translate-y-[52.5%] mix-blend-multiply pointer-events-none"
      />
    </span>
  );
}
