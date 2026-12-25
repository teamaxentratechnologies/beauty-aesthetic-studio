import React from 'react';
import { EditorialImage } from './EditorialImage';
import { STUDIO_IMAGES, WHY_CHOOSE_PILLARS } from '../data/studioConfig';

/**
 * Combines Why Choose BEAUTY with the Luxury Studio Experience
 * and architectural interior parallax showcase.
 */
export const StudioShowcaseSection: React.FC = () => {
  return (
    <section
      id="studio"
      className="relative bg-[#F0E9DE] py-24 md:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        {/* Part 1: Why Choose BEAUTY */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4" data-reveal-up="true">
            <p className="text-xs font-medium tracking-[0.18em] text-[#68584B] uppercase">
              Why Choose BEAUTY
            </p>
            <h2
              className="mt-4 font-serif font-normal leading-[1.1] tracking-[-0.015em] text-[#2B231D]"
              style={{ fontSize: 'clamp(2.15rem, 3.6vw, 3.25rem)' }}
            >
              Thoughtful details in every{' '}
              <span className="italic text-[#755736]">quiet moment.</span>
            </h2>
            <p className="mt-5 max-w-sm text-[15px] leading-[1.7] text-[#4E4137]">
              Crafted around personal comfort, architectural calm, and unhurried
              consultation rather than volume or trends.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-8">
            {WHY_CHOOSE_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                data-reveal-up="true"
                className="border-t border-[#2B231D]/16 pt-6"
              >
                <p className="text-xs tabular-nums tracking-[0.14em] text-[#87663D]">
                  {pillar.index}.
                </p>
                <h3 className="mt-2 font-serif text-[26px] font-normal text-[#2B231D]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.7] text-[#4E4137]">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Part 2: Luxury Studio Experience & Interiors */}
        <div className="mt-24 space-y-8 md:mt-32 lg:space-y-10">
          <div className="flex flex-col justify-between gap-4 border-t border-[#2B231D]/12 pt-10 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] text-[#68584B] uppercase">
                The Sanctuary
              </p>
              <h3
                className="mt-2 font-serif font-normal leading-[1.08] text-[#2B231D]"
                style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.9rem)' }}
              >
                Warm limewash, honed stone &amp;{' '}
                <span className="italic text-[#755736]">soft daylight.</span>
              </h3>
            </div>
            <p className="max-w-sm text-sm leading-[1.65] text-[#5B4C40]">
              Illustrative sanctuary imagery establishing the mood, palette, and
              calm sensory atmosphere of BEAUTY Aesthetic Studio.
            </p>
          </div>

          {/* Full-width cinematic interior */}
          <EditorialImage
            src={STUDIO_IMAGES.studioInterior}
            alt="Minimalist curved plaster beauty studio interior with travertine reception console and warm morning light"
            aspectClassName="aspect-[16/10] md:aspect-[16/8.2]"
            revealMask
            parallax
            cursorLabel="Interior"
          />

          {/* Asymmetric 2-image interior rhythm */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-7">
              <EditorialImage
                src={STUDIO_IMAGES.spaSuite}
                alt="Private aesthetic treatment room dressed in crisp ivory Belgian linen"
                aspectClassName="aspect-[4/3]"
                revealMask
                parallax
                cursorLabel="Suite"
              />
            </div>

            <div className="flex flex-col justify-between gap-6 md:col-span-5">
              <EditorialImage
                src={STUDIO_IMAGES.skinMacro}
                alt="Sunlit macro beauty portrait highlighting soft natural glow"
                aspectClassName="aspect-[4/5]"
                objectPosition="center 22%"
                revealMask
                cursorLabel="Radiance"
              />
              <p className="text-xs leading-relaxed text-[#5B4C40]">
                Private treatment suites · Soft indirect lighting · Acoustic calm
                designed for restorative appointments.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
