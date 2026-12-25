import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const STATEMENT_WORDS = [
  'Beauty',
  'is',
  'never',
  'about',
  'transformation',
  'for',
  'its',
  'own',
  'sake.',
  'At',
  'BEAUTY,',
  'every',
  'ritual',
  'begins',
  'with',
  'stillness,',
  'respects',
  'natural',
  'texture,',
  'and',
  'honors',
  'the',
  'quiet',
  'confidence',
  'already',
  'yours.',
];

const TENETS = [
  {
    index: '01',
    title: 'Soft restraint',
    note: 'We favor luminous balance and healthy skin comfort over heavy excess.',
  },
  {
    index: '02',
    title: 'Private pacing',
    note: 'Every appointment unfolds inside a tranquil suite, never hurried.',
  },
  {
    index: '03',
    title: 'Thoughtful care',
    note: 'Consultations guide each step so every session fits your individual rhythm.',
  },
];

export const PhilosophySection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const words = wordRefs.current.filter(Boolean);
      gsap.set(words, { opacity: 0.2 });

      gsap.to(words, {
        opacity: 1,
        stagger: 0.08,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 72%',
          end: 'center 42%',
          scrub: 0.65,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      className="relative bg-[#F9F6F0] py-24 md:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left editorial label column */}
          <div className="lg:col-span-3">
            <p className="text-xs font-medium tracking-[0.18em] text-[#68584B] uppercase">
              Studio Philosophy
            </p>
            <div className="mt-4 h-px w-12 bg-[#A68456]" aria-hidden="true" />
          </div>

          {/* Right scrubbed statement */}
          <div className="lg:col-span-9">
            <h2
              className="max-w-4xl font-serif font-normal leading-[1.22] tracking-[-0.01em] text-[#2B231D]"
              style={{ fontSize: 'clamp(1.85rem, 3.6vw, 3.35rem)' }}
            >
              {STATEMENT_WORDS.map((word, idx) => (
                <span
                  key={`${word}-${idx}`}
                  ref={(el) => {
                    wordRefs.current[idx] = el;
                  }}
                  className={`mr-[0.26em] inline-block transition-opacity ${
                    word === 'stillness,' || word === 'quiet' ? 'italic text-[#755736]' : ''
                  }`}
                >
                  {word}
                </span>
              ))}
            </h2>

            {/* Three quiet unboxed tenets */}
            <div className="mt-16 grid grid-cols-1 gap-10 border-t border-[#2B231D]/12 pt-10 sm:grid-cols-3 md:mt-20">
              {TENETS.map((tenet) => (
                <div key={tenet.index} data-reveal-up="true">
                  <p className="text-xs tabular-nums tracking-[0.14em] text-[#87663D]">
                    {tenet.index}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-normal text-[#2B231D]">
                    {tenet.title}
                  </h3>
                  <p className="mt-2 text-sm leading-[1.65] text-[#5B4C40]">
                    {tenet.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
