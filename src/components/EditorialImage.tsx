import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  objectPosition?: string;
  aspectClassName?: string;
  loading?: 'eager' | 'lazy';
  filter?: string;
  cursorLabel?: string;
  parallax?: boolean;
  revealMask?: boolean;
}

/**
 * Resilient editorial photograph frame with warm stone fallback
 * and hooks for GSAP clip-path reveals and parallax motion.
 */
export const EditorialImage: React.FC<EditorialImageProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  objectPosition = 'center center',
  aspectClassName = '',
  loading = 'lazy',
  filter,
  cursorLabel,
  parallax = false,
  revealMask = false,
}) => {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#EAE2D6] ${aspectClassName} ${className}`}
      data-reveal-mask={revealMask ? 'true' : undefined}
      data-cursor={cursorLabel || undefined}
    >
      {failed ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#F0E9DE] via-[#E6DAC8] to-[#D8C9B5] p-6 text-center text-[#68584B]">
          <Sparkles className="mb-3 h-6 w-6 text-[#A68456]" strokeWidth={1.3} aria-hidden="true" />
          <p className="font-serif text-lg tracking-wide text-[#2B231D]">BEAUTY</p>
          <p className="mt-1 max-w-[240px] text-xs text-[#68584B]">{alt}</p>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          data-parallax-img={parallax ? 'true' : undefined}
          style={{
            objectPosition,
            filter: filter || undefined,
          }}
          className={`h-full w-full object-cover will-change-transform ${
            parallax ? 'scale-[1.12]' : ''
          } ${imgClassName}`}
        />
      )}
    </div>
  );
};
