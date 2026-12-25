import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface PreloaderProps {
  onComplete: () => void;
}

const BRAND_LETTERS = ['B', 'E', 'A', 'U', 'T', 'Y'];

/**
 * Editorial ivory curtain preloader with staggered letter reveal
 * and hairline progress line. Completes swiftly (~1.3s) and respects reduced motion.
 */
export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      onComplete();
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          onComplete();
        },
      });

      gsap.set(letterRefs.current, { yPercent: 115, opacity: 0 });
      gsap.set(subtitleRef.current, { opacity: 0, y: 12 });
      gsap.set(progressRef.current, { scaleX: 0, transformOrigin: 'left center' });

      tl.to(letterRefs.current, {
        yPercent: 0,
        opacity: 1,
        duration: 0.65,
        stagger: 0.055,
        ease: 'power4.out',
      })
        .to(
          subtitleRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            ease: 'power3.out',
          },
          '-=0.35',
        )
        .to(
          progressRef.current,
          {
            scaleX: 1,
            duration: 0.72,
            ease: 'power2.inOut',
          },
          '-=0.55',
        )
        .to(
          [...letterRefs.current, subtitleRef.current],
          {
            y: -18,
            opacity: 0,
            duration: 0.35,
            stagger: 0.02,
            ease: 'power3.in',
          },
          '+=0.1',
        )
        .to(
          rootRef.current,
          {
            clipPath: 'inset(0% 0% 100% 0%)',
            duration: 0.75,
            ease: 'power4.inOut',
          },
          '-=0.18',
        );
    }, rootRef);

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div
      ref={rootRef}
      style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#F4EEE4] px-6 text-[#2B231D]"
      aria-label="Loading BEAUTY Aesthetic Studio"
      role="status"
    >
      <div className="flex flex-col items-center">
        <div className="flex overflow-hidden py-1" aria-hidden="true">
          {BRAND_LETTERS.map((letter, idx) => (
            <span
              key={letter + idx}
              ref={(el) => {
                letterRefs.current[idx] = el;
              }}
              className="inline-block font-serif text-5xl font-medium tracking-[0.26em] text-[#2B231D] sm:text-6xl md:text-7xl"
            >
              {letter}
            </span>
          ))}
        </div>

        <p
          ref={subtitleRef}
          className="mt-3 text-xs tracking-[0.3em] text-[#68584B] uppercase"
        >
          Aesthetic Studio
        </p>

        <div className="mt-8 h-px w-48 overflow-hidden bg-[#2B231D]/15 sm:w-56">
          <div ref={progressRef} className="h-full w-full bg-[#87663D]" />
        </div>
      </div>
    </div>
  );
};
