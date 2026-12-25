import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDownRight } from 'lucide-react';
import { MagneticButton } from './MagneticButton';
import { STUDIO_IMAGES } from '../data/studioConfig';

interface HeroSectionProps {
  ready: boolean;
  onBookClick: () => void;
}

const HEADLINE_LINES = ['Refined beauty,', 'sculpted with', 'quiet precision.'];

export const HeroSection: React.FC<HeroSectionProps> = ({ ready, onBookClick }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const imgWrapRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const kickerRef = useRef<HTMLParagraphElement>(null);
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const copyRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ready) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set(
          [
            kickerRef.current,
            ...lineRefs.current,
            copyRef.current,
            ctaRef.current,
            scrollCueRef.current,
          ],
          { opacity: 1, y: 0, yPercent: 0 },
        );
        gsap.set(imgRef.current, { scale: 1, opacity: 1 });
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      gsap.set(lineRefs.current, { yPercent: 112, opacity: 0 });
      gsap.set([kickerRef.current, copyRef.current, ctaRef.current, scrollCueRef.current], {
        opacity: 0,
        y: 22,
      });
      gsap.set(imgRef.current, { scale: 1.14, opacity: 0.75 });

      tl.to(imgRef.current, {
        scale: 1.03,
        opacity: 1,
        duration: 1.45,
        ease: 'power3.out',
      })
        .to(
          kickerRef.current,
          { opacity: 1, y: 0, duration: 0.7 },
          '-=1.15',
        )
        .to(
          lineRefs.current.filter(Boolean),
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.95,
            stagger: 0.1,
          },
          '-=0.95',
        )
        .to(
          copyRef.current,
          { opacity: 1, y: 0, duration: 0.75 },
          '-=0.6',
        )
        .to(
          ctaRef.current,
          { opacity: 1, y: 0, duration: 0.7 },
          '-=0.55',
        )
        .to(
          scrollCueRef.current,
          { opacity: 1, y: 0, duration: 0.65 },
          '-=0.45',
        );

      // Subtle scroll-linked zoom and depth on the hero portrait
      gsap.to(imgRef.current, {
        yPercent: 10,
        scale: 1.1,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.8,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [ready]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full items-end overflow-hidden bg-[#F2ECE2] md:items-center"
    >
      {/* Full-bleed hero image */}
      <div
        ref={imgWrapRef}
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <img
          ref={imgRef}
          src={STUDIO_IMAGES.heroPortrait}
          alt=""
          loading="eager"
          decoding="async"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-[74%_22%] will-change-transform md:object-[78%_20%]"
        />
        {/* Measured warm ivory scrim on mobile/narrow viewports for crisp >= 4.5:1 legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#F4EEE4]/95 via-[#F4EEE4]/65 to-[#F4EEE4]/15 md:bg-gradient-to-r md:from-[#F4EEE4]/88 md:via-[#F4EEE4]/42 md:to-transparent" />
      </div>

      {/* Foreground editorial content */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pt-32 pb-16 md:px-10 md:pt-28 md:pb-20 lg:px-14">
        <div className="max-w-2xl">
          <p
            ref={kickerRef}
            className="text-xs font-medium tracking-[0.22em] text-[#68584B] uppercase"
          >
            Bespoke Skin &amp; Aesthetic Sanctuary
          </p>

          <h1
            className="mt-5 font-serif font-normal leading-[1.03] tracking-[-0.015em] text-[#2B231D]"
            style={{ fontSize: 'clamp(2.9rem, 6.2vw, 5.4rem)' }}
          >
            {HEADLINE_LINES.map((line, i) => (
              <span key={line} className="block overflow-hidden py-[0.04em]">
                <span
                  ref={(el) => {
                    lineRefs.current[i] = el;
                  }}
                  className={`block ${i === 2 ? 'italic text-[#755736]' : ''}`}
                >
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <p
            ref={copyRef}
            className="mt-6 max-w-md text-[15px] leading-[1.68] text-[#4E4137] md:text-base"
          >
            An intimate beauty and skincare studio devoted to unhurried care,
            serene interiors, and understated natural radiance tailored to you.
          </p>

          <div
            ref={ctaRef}
            className="mt-9 flex flex-wrap items-center gap-6"
          >
            <MagneticButton
              onClick={onBookClick}
              cursorLabel="Book"
              className="gap-3 rounded-none border border-[#2B231D] bg-[#2B231D] px-8 py-4 text-[12px] font-medium tracking-[0.14em] text-[#F9F6F0] uppercase transition-colors duration-300 hover:bg-[#87663D] hover:border-[#87663D]"
            >
              <span>Reserve a Consultation</span>
              <ArrowDownRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </MagneticButton>

            <a
              href="#treatments"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#treatments')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="editorial-link text-[13px] font-medium tracking-[0.06em] text-[#2B231D] py-2"
            >
              Explore treatments
            </a>
          </div>
        </div>
      </div>

      {/* Subtle scroll cue */}
      <div
        ref={scrollCueRef}
        className="pointer-events-none absolute right-6 bottom-8 z-10 hidden items-center gap-3 text-[11px] font-medium tracking-[0.2em] text-[#5B4C40] uppercase md:flex md:right-10 lg:right-14"
        aria-hidden="true"
      >
        <span>Scroll</span>
        <span className="h-px w-12 bg-[#5B4C40]/50" />
      </div>
    </section>
  );
};
