import React, { useCallback, useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { BEFORE_AFTER_PLACEHOLDERS } from '../data/studioConfig';

/**
 * Interactive drag/touch/keyboard before-and-after comparison gallery.
 * Clearly labeled as illustrative tonal placeholder previews until authentic studio images are supplied.
 */
export const BeforeAfterSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [splitPct, setSplitPct] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const current = BEFORE_AFTER_PLACEHOLDERS[activeIndex];

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setSplitPct(Math.max(8, Math.min(92, raw)));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  return (
    <section
      id="gallery"
      className="relative bg-[#F9F6F0] py-24 md:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Context & Slot Selector */}
          <div className="lg:col-span-5" data-reveal-up="true">
            <p className="text-xs font-medium tracking-[0.18em] text-[#68584B] uppercase">
              Before &amp; After Gallery
            </p>
            <h2
              className="mt-4 font-serif font-normal leading-[1.08] tracking-[-0.015em] text-[#2B231D]"
              style={{ fontSize: 'clamp(2.15rem, 3.6vw, 3.3rem)' }}
            >
              Documented clarity,{' '}
              <span className="italic text-[#755736]">placeholder archive.</span>
            </h2>
            <p className="mt-5 text-[15px] leading-[1.7] text-[#4E4137]">
              Drag across the frame to preview how authentic studio comparison
              photography will be presented. All previews below use placeholder
              tonal framing and do not represent actual client treatment results.
            </p>

            {/* Selectable preview slots */}
            <div className="mt-10 divide-y divide-[#2B231D]/12 border-y border-[#2B231D]/12">
              {BEFORE_AFTER_PLACEHOLDERS.map((slot, idx) => {
                const selected = idx === activeIndex;
                return (
                  <button
                    key={slot.id}
                    type="button"
                    onClick={() => {
                      setActiveIndex(idx);
                      setSplitPct(50);
                    }}
                    className={`flex w-full items-center justify-between py-4 text-left transition-colors ${
                      selected ? 'text-[#2B231D]' : 'text-[#68584B] hover:text-[#2B231D]'
                    }`}
                  >
                    <div>
                      <p className="text-[11px] tabular-nums tracking-[0.14em] uppercase text-[#87663D]">
                        {slot.label}
                      </p>
                      <p className="mt-0.5 font-serif text-xl">{slot.title}</p>
                    </div>
                    <span
                      className={`h-2 w-2 rounded-full transition-colors ${
                        selected ? 'bg-[#87663D]' : 'bg-[#2B231D]/15'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            <p className="mt-5 text-xs leading-relaxed text-[#68584B]">
              {current.placeholderNotice}. {current.caption}
            </p>
          </div>

          {/* Right: Interactive comparison slider */}
          <div className="lg:col-span-7" data-reveal-mask="true">
            <div
              ref={containerRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              data-cursor="Drag"
              className="relative aspect-[4/3] w-full cursor-ew-resize touch-none select-none overflow-hidden bg-[#EAE2D6] sm:aspect-[5/4]"
              role="group"
              aria-label={`Before and after comparison preview for ${current.title}`}
            >
              {/* After layer (base) */}
              <img
                src={current.image}
                alt={`After placeholder framing — ${current.title}`}
                loading="lazy"
                referrerPolicy="no-referrer"
                draggable={false}
                style={{
                  objectPosition: current.objectPosition,
                  filter: current.afterFilter,
                }}
                className="absolute inset-0 h-full w-full object-cover"
              />

              {/* Before layer (clipped) */}
              <div
                style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
                className="absolute inset-0 h-full w-full"
              >
                <img
                  src={current.image}
                  alt={`Before placeholder framing — ${current.title}`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  draggable={false}
                  style={{
                    objectPosition: current.objectPosition,
                    filter: current.beforeFilter,
                  }}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Subtle scrim tags (clean unboxed text) */}
              <span className="pointer-events-none absolute top-4 left-4 bg-[#241D18]/70 px-3 py-1 text-[11px] font-medium tracking-[0.12em] text-[#F9F6F0] uppercase backdrop-blur-sm">
                Before (Placeholder)
              </span>
              <span className="pointer-events-none absolute top-4 right-4 bg-[#241D18]/70 px-3 py-1 text-[11px] font-medium tracking-[0.12em] text-[#F9F6F0] uppercase backdrop-blur-sm">
                After (Placeholder)
              </span>

              {/* Divider handle */}
              <div
                style={{ left: `${splitPct}%` }}
                className="pointer-events-none absolute inset-y-0 w-px -translate-x-1/2 bg-[#F9F6F0]/90"
              >
                <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#F9F6F0] bg-[#241D18]/80 text-[#F9F6F0] backdrop-blur-sm">
                  <MoveHorizontal className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                </div>
              </div>
            </div>

            {/* Accessible keyboard range control directly below */}
            <div className="mt-4 flex items-center justify-between gap-4 text-xs text-[#68584B]">
              <span>Adjust comparison</span>
              <input
                type="range"
                min={8}
                max={92}
                value={Math.round(splitPct)}
                onChange={(e) => setSplitPct(Number(e.target.value))}
                aria-label="Adjust before and after preview slider"
                className="h-1 w-44 cursor-pointer appearance-none bg-[#2B231D]/18 accent-[#87663D]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
