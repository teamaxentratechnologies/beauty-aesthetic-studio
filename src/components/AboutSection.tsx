import React from 'react';
import { ArrowRight } from 'lucide-react';
import { EditorialImage } from './EditorialImage';
import { STUDIO_IMAGES } from '../data/studioConfig';

interface AboutSectionProps {
  onBookClick: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onBookClick }) => {
  return (
    <section
      id="about"
      className="relative bg-[#F0E9DE] py-24 md:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left: layered asymmetric photography */}
          <div className="relative lg:col-span-7">
            <div className="w-full sm:w-[82%]">
              <EditorialImage
                src={STUDIO_IMAGES.facialTreatment}
                alt="Aesthetician gently applying golden botanical oil during a calm facial treatment"
                aspectClassName="aspect-[3/4]"
                objectPosition="center 22%"
                revealMask
                parallax
                cursorLabel="Ritual"
              />
            </div>

            {/* Overlapping secondary still life image with offset depth */}
            <div
              className="mt-6 w-[72%] sm:absolute sm:right-0 sm:bottom-[-3.5rem] sm:mt-0 sm:w-[46%] lg:right-2 lg:bottom-[-4rem]"
              data-float-parallax="true"
            >
              <EditorialImage
                src={STUDIO_IMAGES.skincareProducts}
                alt="Frosted ivory and champagne glass skincare bottles on raw travertine stone"
                aspectClassName="aspect-[4/3]"
                revealMask
                cursorLabel="Formulas"
                className="shadow-[0_24px_60px_-24px_rgba(43,35,29,0.28)]"
              />
            </div>
          </div>

          {/* Right: editorial narrative */}
          <div className="lg:col-span-5 lg:pl-8" data-reveal-up="true">
            <p className="text-xs font-medium tracking-[0.18em] text-[#68584B] uppercase">
              About the Studio
            </p>
            <h2
              className="mt-4 font-serif font-normal leading-[1.1] tracking-[-0.015em] text-[#2B231D]"
              style={{ fontSize: 'clamp(2.2rem, 3.8vw, 3.4rem)' }}
            >
              A quiet space designed around{' '}
              <span className="italic text-[#755736]">calm attention.</span>
            </h2>

            <div className="mt-7 space-y-5 text-[15px] leading-[1.72] text-[#4E4137]">
              <p>
                BEAUTY Aesthetic Studio was conceived as a softer alternative to
                clinical waiting rooms and rushed beauty counters—a sanctuary
                where natural daylight, tactile travertine, and thoughtful touch
                bring ease to modern skin care.
              </p>
              <p>
                Use this editable narrative section to share your founder story,
                studio heritage, and verified philosophy once final details are
                ready to publish.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-[#2B231D]/14 pt-8">
              <div>
                <p className="font-serif text-2xl text-[#2B231D]">One-to-One</p>
                <p className="mt-1 text-xs leading-relaxed text-[#68584B]">
                  Private consultation-led suite appointments
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl text-[#2B231D]">Curated Care</p>
                <p className="mt-1 text-xs leading-relaxed text-[#68584B]">
                  Tailored rituals adapted to your skin’s comfort
                </p>
              </div>
            </div>

            <div className="mt-10">
              <button
                type="button"
                onClick={onBookClick}
                className="editorial-link text-[13px] font-medium tracking-[0.08em] text-[#2B231D] uppercase"
              >
                <span>Arrange a private visit</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
