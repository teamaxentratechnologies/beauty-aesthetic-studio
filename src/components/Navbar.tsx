import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Menu, X } from 'lucide-react';
import { MagneticButton } from './MagneticButton';
import { STUDIO_CONTACT } from '../data/studioConfig';

const NAV_LINKS = [
  { label: 'Philosophy', href: '#philosophy' },
  { label: 'Treatments', href: '#treatments' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Studio', href: '#studio' },
  { label: 'Contact', href: '#contact' },
];

interface NavbarProps {
  onBookClick: () => void;
}

/**
 * Strict 3-zone top bar contract:
 * [BEAUTY wordmark] — [5 single-line nav links] — [1 primary booking button]
 */
export const Navbar: React.FC<NavbarProps> = ({ onBookClick }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const drawer = drawerRef.current;
    if (!drawer) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (menuOpen) {
      document.body.style.overflow = 'hidden';
      if (prefersReduced) {
        gsap.set(drawer, { autoAlpha: 1, clipPath: 'inset(0% 0% 0% 0%)' });
        gsap.set(linkRefs.current, { y: 0, opacity: 1 });
      } else {
        gsap.to(drawer, {
          autoAlpha: 1,
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 0.55,
          ease: 'power4.inOut',
        });
        gsap.fromTo(
          linkRefs.current.filter(Boolean),
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.06,
            ease: 'power3.out',
            delay: 0.18,
          },
        );
      }
    } else {
      document.body.style.overflow = '';
      if (prefersReduced) {
        gsap.set(drawer, { autoAlpha: 0, clipPath: 'inset(0% 0% 100% 0%)' });
      } else {
        gsap.to(drawer, {
          clipPath: 'inset(0% 0% 100% 0%)',
          duration: 0.45,
          ease: 'power4.inOut',
          onComplete: () => {
            gsap.set(drawer, { autoAlpha: 0 });
          },
        });
      }
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleNavSelect = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-[#2B231D]/10 bg-[#F9F6F0]/92 py-3.5 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-8 px-6 md:px-10 lg:px-14">
          {/* Zone 1: Single wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-serif text-2xl font-medium tracking-[0.22em] text-[#2B231D] whitespace-nowrap shrink-0 md:text-[26px]"
            aria-label="BEAUTY Aesthetic Studio home"
          >
            {STUDIO_CONTACT.brandName}
          </a>

          {/* Zone 2: 5 clean single-line text links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 md:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavSelect(link.href);
                }}
                className="editorial-link text-[13px] font-medium tracking-[0.06em] text-[#2B231D]/85 transition-colors hover:text-[#2B231D] whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary CTA (+ mobile menu trigger) */}
          <div className="flex items-center gap-3 shrink-0">
            <MagneticButton
              onClick={onBookClick}
              cursorLabel="Book"
              className="hidden rounded-none border border-[#2B231D] bg-[#2B231D] px-5 py-2.5 text-[12px] font-medium tracking-[0.1em] text-[#F9F6F0] transition-colors duration-300 hover:bg-[#87663D] hover:border-[#87663D] md:inline-flex"
            >
              Book Visit
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="flex h-11 w-11 items-center justify-center border border-[#2B231D]/20 text-[#2B231D] transition-colors hover:border-[#2B231D] md:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" strokeWidth={1.5} /> : <Menu className="h-5 w-5" strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen animated mobile menu */}
      <div
        ref={drawerRef}
        style={{ clipPath: 'inset(0% 0% 100% 0%)', visibility: 'hidden' }}
        className="fixed inset-0 z-40 flex flex-col justify-between bg-[#F4EEE4] px-6 pt-28 pb-10 md:hidden"
        aria-hidden={!menuOpen}
      >
        <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#2B231D]/12 border-y border-[#2B231D]/12">
          {NAV_LINKS.map((link, idx) => (
            <a
              key={link.href}
              ref={(el) => {
                linkRefs.current[idx] = el;
              }}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavSelect(link.href);
              }}
              className="flex items-center justify-between py-5 font-serif text-3xl text-[#2B231D] transition-colors hover:text-[#87663D]"
            >
              <span>{link.label}</span>
              <span className="font-sans text-xs tabular-nums text-[#68584B]">0{idx + 1}</span>
            </a>
          ))}
        </nav>

        <div className="space-y-5">
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onBookClick();
            }}
            className="w-full border border-[#2B231D] bg-[#2B231D] px-6 py-4 text-xs font-medium tracking-[0.14em] text-[#F9F6F0] uppercase transition-colors hover:bg-[#87663D] hover:border-[#87663D]"
          >
            Reserve a Consultation
          </button>

          <div className="flex items-center justify-between text-xs text-[#68584B]">
            <span>{STUDIO_CONTACT.instagramHandle}</span>
            <span>{STUDIO_CONTACT.phoneDisplay}</span>
          </div>
        </div>
      </div>
    </>
  );
};
