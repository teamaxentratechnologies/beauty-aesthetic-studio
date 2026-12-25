import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowUpRight } from 'lucide-react';
import { EditorialImage } from './EditorialImage';
import {
  ServiceCategory,
  STUDIO_SERVICES,
  StudioService,
} from '../data/studioConfig';

const CATEGORIES: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Offerings' },
  { id: 'facial', label: 'Facial & Skin' },
  { id: 'aesthetic', label: 'Aesthetic Care' },
  { id: 'rituals', label: 'Rituals' },
];

interface ServicesSectionProps {
  onSelectTreatment: (service: StudioService) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectTreatment,
}) => {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const gridRef = useRef<HTMLDivElement>(null);

  const visibleServices =
    activeCategory === 'all'
      ? STUDIO_SERVICES
      : STUDIO_SERVICES.filter((s) => s.category === activeCategory);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const cards = grid.querySelectorAll('[data-service-card]');
    gsap.fromTo(
      cards,
      { opacity: 0, y: 24 },
      {
        opacity: 1,
        y: 0,
        duration: 0.65,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform',
      },
    );
  }, [activeCategory]);

  return (
    <section
      id="treatments"
      className="relative bg-[#F9F6F0] pt-28 pb-24 md:pt-40 md:pb-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        {/* Section Header + Filter Bar */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#2B231D]/12 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-xl" data-reveal-up="true">
            <p className="text-xs font-medium tracking-[0.18em] text-[#68584B] uppercase">
              Services &amp; Treatments
            </p>
            <h2
              className="mt-4 font-serif font-normal leading-[1.08] tracking-[-0.015em] text-[#2B231D]"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.6rem)' }}
            >
              Curated rituals for{' '}
              <span className="italic text-[#755736]">luminous skin.</span>
            </h2>
            <p className="mt-4 text-[15px] leading-[1.65] text-[#5B4C40]">
              Placeholder service menu ready to be tailored with your studio’s
              exact treatment names, durations, and consultation fees.
            </p>
          </div>

          {/* Interactive category filter tabs (functional buttons) */}
          <div
            role="tablist"
            aria-label="Filter treatments by category"
            className="flex flex-wrap items-center gap-1 self-start border border-[#2B231D]/14 bg-[#F2ECE2]/70 p-1 lg:self-end"
          >
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 text-xs font-medium tracking-[0.06em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isActive
                      ? 'bg-[#2B231D] text-[#F9F6F0]'
                      : 'text-[#5B4C40] hover:text-[#2B231D]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Large editorial photo grid */}
        <div
          ref={gridRef}
          className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3"
        >
          {visibleServices.map((service) => (
            <article
              key={service.id}
              data-service-card="true"
              className="group flex flex-col"
            >
              <div
                onClick={() => onSelectTreatment(service)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectTreatment(service);
                  }
                }}
                aria-label={`Enquire about ${service.title}`}
                className="cursor-pointer overflow-hidden focus-visible:outline-[#87663D]"
              >
                <EditorialImage
                  src={service.image}
                  alt={service.imageAlt}
                  aspectClassName="aspect-[4/5]"
                  objectPosition={service.objectPosition || 'center center'}
                  imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  cursorLabel="Book"
                />
              </div>

              {/* Clean unboxed metadata */}
              <div className="mt-5 flex items-center gap-2 text-xs text-[#68584B]">
                <span className="tabular-nums text-[#87663D]">{service.index}</span>
                <span aria-hidden="true">·</span>
                <span>{service.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{service.duration}</span>
              </div>

              <h3 className="mt-2 font-serif text-[26px] font-normal leading-tight text-[#2B231D] transition-colors group-hover:text-[#755736]">
                {service.title}
              </h3>

              <p className="mt-2.5 flex-1 text-sm leading-[1.65] text-[#5B4C40]">
                {service.summary}
              </p>

              <div className="mt-5 flex items-center justify-between border-t border-[#2B231D]/10 pt-4">
                <span className="text-xs text-[#68584B]">{service.feeNote}</span>
                <button
                  type="button"
                  onClick={() => onSelectTreatment(service)}
                  className="editorial-link text-xs font-medium tracking-[0.08em] text-[#2B231D] uppercase whitespace-nowrap shrink-0"
                >
                  <span>Enquire</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
