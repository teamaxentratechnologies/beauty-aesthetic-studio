import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { EditorialImage } from './EditorialImage';
import { FEATURED_TREATMENTS, StudioService } from '../data/studioConfig';

gsap.registerPlugin(ScrollTrigger);

interface FeaturedTreatmentsSectionProps {
  onSelectTreatment: (service: StudioService) => void;
}

/**
 * Signature desktop pinned horizontal scrolling storytelling gallery.
 * Adapts automatically to smooth touch-scroll panels on mobile and tablet.
 */
export const FeaturedTreatmentsSection: React.FC<
  FeaturedTreatmentsSectionProps
> = ({ onSelectTreatment }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const getScrollAmount = () =>
        Math.max(0, track.scrollWidth - window.innerWidth);

      const tween = gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${getScrollAmount() + window.innerHeight * 0.35}`,
          pin: true,
          scrub: 0.9,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressBarRef.current) {
              gsap.set(progressBarRef.current, { scaleX: self.progress });
            }
          },
        },
      });

      return () => {
        tween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="featured"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#241D18] text-[#F5EFE6]"
    >
      {/* Top quiet header row */}
      <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-4 px-6 pt-20 pb-8 md:flex-row md:items-end md:px-10 lg:px-14 lg:pt-24">
        <div>
          <p className="text-xs font-medium tracking-[0.2em] text-[#C8AE86] uppercase">
            Signature Collection
          </p>
          <h2
            className="mt-2 font-serif font-normal leading-[1.08] text-[#F5EFE6]"
            style={{ fontSize: 'clamp(2rem, 3.6vw, 3.2rem)' }}
          >
            Featured <span className="italic text-[#D8BE96]">treatments.</span>
          </h2>
        </div>

        <p className="hidden text-xs tracking-[0.14em] text-[#D8C9B5]/80 uppercase lg:block">
          Scroll to explore rituals
        </p>
      </div>

      {/* Horizontal storytelling track */}
      <div
        ref={trackRef}
        className="no-scrollbar flex flex-nowrap gap-6 overflow-x-auto px-6 pb-16 snap-x snap-mandatory md:gap-10 md:px-10 lg:w-max lg:overflow-visible lg:px-14 lg:pb-12"
      >
        {FEATURED_TREATMENTS.map((treatment, idx) => (
          <article
            key={treatment.id}
            className="flex w-[86vw] shrink-0 snap-center flex-col gap-6 sm:w-[70vw] lg:grid lg:h-[62vh] lg:min-h-[440px] lg:max-h-[580px] lg:w-[76vw] lg:max-w-[1060px] lg:grid-cols-12 lg:items-center lg:gap-12"
          >
            <div className="lg:col-span-6 lg:h-full">
              <EditorialImage
                src={treatment.image}
                alt={treatment.imageAlt}
                aspectClassName="aspect-[4/3] lg:aspect-auto lg:h-full"
                objectPosition={treatment.objectPosition || 'center center'}
                cursorLabel="Ritual"
                className="bg-[#342A23]"
              />
            </div>

            <div className="flex flex-col justify-between lg:col-span-6 lg:py-4">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#C8AE86]">
                  <span className="tabular-nums">0{idx + 1}</span>
                  <span aria-hidden="true">/</span>
                  <span className="tabular-nums">0{FEATURED_TREATMENTS.length}</span>
                  <span aria-hidden="true">·</span>
                  <span>{treatment.duration}</span>
                </div>

                <h3
                  className="mt-4 font-serif font-normal leading-[1.08] text-[#F5EFE6]"
                  style={{ fontSize: 'clamp(1.9rem, 3vw, 2.85rem)' }}
                >
                  {treatment.title}
                </h3>

                <p className="mt-5 max-w-md text-[15px] leading-[1.7] text-[#E6DDD0]/85">
                  {treatment.description}
                </p>

                <ul className="mt-7 space-y-2.5 border-t border-[#F5EFE6]/15 pt-6 text-sm text-[#DDD1C0]">
                  {treatment.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        className="mt-2 h-px w-4 shrink-0 bg-[#C8AE86]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={() => onSelectTreatment(treatment)}
                  className="inline-flex items-center gap-2 border border-[#D8BE96] bg-[#D8BE96] px-6 py-3 text-xs font-medium tracking-[0.12em] text-[#241D18] uppercase transition-colors duration-300 hover:bg-[#F5EFE6] hover:border-[#F5EFE6] whitespace-nowrap shrink-0"
                >
                  <span>Enquire for Treatment</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                </button>
                <span className="text-xs text-[#C8B9A6]">{treatment.feeNote}</span>
              </div>
            </div>
          </article>
        ))}

        {/* Final spacer card padding on desktop scroll */}
        <div className="hidden w-16 shrink-0 lg:block" aria-hidden="true" />
      </div>

      {/* Desktop scrub progress hairline */}
      <div className="mx-auto hidden max-w-[1440px] px-14 pb-12 lg:block">
        <div className="h-px w-full bg-[#F5EFE6]/15">
          <div
            ref={progressBarRef}
            style={{ transformOrigin: 'left center', transform: 'scaleX(0)' }}
            className="h-full w-full bg-[#C8AE86]"
          />
        </div>
      </div>
    </section>
  );
};
