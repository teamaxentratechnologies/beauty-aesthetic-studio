import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PLACEHOLDER_TESTIMONIALS } from '../data/studioConfig';

/**
 * Reserved editorial testimonial slots.
 * Explicitly labeled as placeholders so no fabricated reviews are presented.
 */
export const TestimonialsSection: React.FC = () => {
  const [index, setIndex] = useState(0);
  const quoteRef = useRef<HTMLDivElement>(null);

  const current = PLACEHOLDER_TESTIMONIALS[index];

  const handleStep = (dir: -1 | 1) => {
    setIndex(
      (prev) =>
        (prev + dir + PLACEHOLDER_TESTIMONIALS.length) %
        PLACEHOLDER_TESTIMONIALS.length,
    );
  };

  useEffect(() => {
    const el = quoteRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.fromTo(
      el,
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' },
    );
  }, [index]);

  return (
    <section
      id="reflections"
      className="relative bg-[#F9F6F0] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-10 border-y border-[#2B231D]/12 py-16 md:py-24 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-3">
            <p className="text-xs font-medium tracking-[0.18em] text-[#68584B] uppercase">
              Client Reflections
            </p>
            <p className="mt-3 max-w-[210px] text-xs leading-relaxed text-[#68584B]">
              Reserved placeholder slots awaiting verified guest testimonials.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div ref={quoteRef} className="min-h-[180px]">
              <p className="text-xs tabular-nums tracking-[0.16em] text-[#87663D] uppercase">
                {current.slotLabel}
              </p>

              <blockquote
                className="mt-5 font-serif italic font-normal leading-[1.32] text-[#2B231D]"
                style={{ fontSize: 'clamp(1.55rem, 2.7vw, 2.4rem)' }}
              >
                &ldquo;{current.quote}&rdquo;
              </blockquote>

              <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-[#4E4137]">
                <span className="font-medium text-[#2B231D]">
                  {current.attribution}
                </span>
                <span aria-hidden="true">·</span>
                <span className="text-[#68584B]">{current.serviceNote}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 lg:col-span-2 lg:justify-end">
            <button
              type="button"
              onClick={() => handleStep(-1)}
              aria-label="Previous placeholder reflection"
              className="flex h-11 w-11 items-center justify-center border border-[#2B231D]/20 text-[#2B231D] transition-colors hover:border-[#2B231D] hover:bg-[#2B231D] hover:text-[#F9F6F0]"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={() => handleStep(1)}
              aria-label="Next placeholder reflection"
              className="flex h-11 w-11 items-center justify-center border border-[#2B231D]/20 text-[#2B231D] transition-colors hover:border-[#2B231D] hover:bg-[#2B231D] hover:text-[#F9F6F0]"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
            </button>
            <span className="ml-2 text-xs tabular-nums text-[#68584B]">
              0{index + 1} / 0{PLACEHOLDER_TESTIMONIALS.length}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
