import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

/**
 * Subtle desktop trailing accent ring that accompanies the native OS cursor.
 * Never hides or replaces the default system arrow, pointer hand, or text I-beam.
 */
export const CustomCursor: React.FC = () => {
  const ringRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>('');
  const [isInteractive, setIsInteractive] = useState(false);
  const [isOverInput, setIsOverInput] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const canUse =
      window.matchMedia('(pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (canUse) {
      setEnabled(true);
    }
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const ring = ringRef.current;
    if (!ring) return;

    gsap.set(ring, { xPercent: -50, yPercent: -50, opacity: 0 });

    const moveRingX = gsap.quickTo(ring, 'x', { duration: 0.28, ease: 'power3.out' });
    const moveRingY = gsap.quickTo(ring, 'y', { duration: 0.28, ease: 'power3.out' });

    let revealed = false;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;

      if (!revealed) {
        revealed = true;
        gsap.to(ring, { opacity: 1, duration: 0.25 });
      }
      moveRingX(e.clientX);
      moveRingY(e.clientY);

      const target = e.target as HTMLElement | null;
      const inputEl = target?.closest('input, select, textarea');
      if (inputEl) {
        setIsOverInput(true);
        setIsInteractive(false);
        setLabel('');
        return;
      }

      setIsOverInput(false);
      const cursorEl = target?.closest('[data-cursor]') as HTMLElement | null;
      const interactiveEl = target?.closest('a, button, [role="button"]');

      if (cursorEl && cursorEl.dataset.cursor) {
        setLabel(cursorEl.dataset.cursor);
        setIsInteractive(true);
      } else if (interactiveEl) {
        setLabel('');
        setIsInteractive(true);
      } else {
        setLabel('');
        setIsInteractive(false);
      }
    };

    const onPointerLeave = () => {
      gsap.to(ring, { opacity: 0, duration: 0.2 });
      revealed = false;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[100] hidden lg:block"
      aria-hidden="true"
    >
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 flex items-center justify-center rounded-full transition-[width,height,background-color,border-color,opacity] duration-200 ease-out ${
          isOverInput
            ? 'h-6 w-6 border border-transparent bg-transparent opacity-0'
            : label
              ? 'h-14 w-14 translate-x-7 translate-y-6 border border-[#2B231D]/80 bg-[#2B231D]/90 text-[#F9F6F0] backdrop-blur-xs'
              : isInteractive
                ? 'h-10 w-10 border border-[#87663D]/65 bg-[#A68456]/8'
                : 'h-7 w-7 border border-[#2B231D]/22 bg-transparent'
        }`}
      >
        {label ? (
          <span className="text-[9px] font-medium tracking-[0.14em] uppercase">
            {label}
          </span>
        ) : null}
      </div>
    </div>
  );
};
