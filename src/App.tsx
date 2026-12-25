import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PhilosophySection } from './components/PhilosophySection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { FeaturedTreatmentsSection } from './components/FeaturedTreatmentsSection';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { StudioShowcaseSection } from './components/StudioShowcaseSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { BookingContactSection } from './components/BookingContactSection';
import { Footer } from './components/Footer';
import { StudioService } from './data/studioConfig';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [selectedTreatment, setSelectedTreatment] = useState<string | undefined>(
    undefined,
  );
  const mainRef = useRef<HTMLDivElement>(null);

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
    // Refresh ScrollTrigger measurements after curtain lifts
    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  }, []);

  const scrollToBooking = useCallback(() => {
    document.querySelector('#contact')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }, []);

  const handleSelectTreatment = useCallback(
    (service: StudioService) => {
      setSelectedTreatment(service.title);
      scrollToBooking();
    },
    [scrollToBooking],
  );

  // Global cinematic GSAP scroll choreography (respects prefers-reduced-motion)
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // 1. Clip-path mask reveals on editorial photographs
      gsap.utils.toArray<HTMLElement>('[data-reveal-mask="true"]').forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: 'inset(10% 0% 0% 0%)', opacity: 0.72 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: 1.05,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          },
        );
      });

      // 2. Smooth multi-layer parallax & zoom inside image frames
      gsap.utils.toArray<HTMLElement>('[data-parallax-img="true"]').forEach((img) => {
        const container = img.parentElement;
        if (!container) return;
        gsap.fromTo(
          img,
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: container,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.9,
            },
          },
        );
      });

      // 3. Subtle floating depth offset on layered overlapping photography (desktop)
      const mm = gsap.matchMedia();
      mm.add('(min-width: 768px)', () => {
        gsap.utils
          .toArray<HTMLElement>('[data-float-parallax="true"]')
          .forEach((el) => {
            gsap.fromTo(
              el,
              { y: 28 },
              {
                y: -28,
                ease: 'none',
                scrollTrigger: {
                  trigger: el,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 1,
                },
              },
            );
          });
      });

      // 4. Staggered typography & editorial block reveals
      gsap.utils.toArray<HTMLElement>('[data-reveal-up="true"]').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          },
        );
      });
    }, mainRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={mainRef} className="relative min-h-screen bg-[#F9F6F0] text-[#2B231D]">
      {/* Whisper-quiet editorial paper grain */}
      <div className="editorial-grain" aria-hidden="true" />

      {/* Desktop custom cursor */}
      <CustomCursor />

      {/* Luxury curtain preloader */}
      {!preloaderDone ? (
        <Preloader onComplete={handlePreloaderComplete} />
      ) : null}

      {/* Top navigation bar */}
      <Navbar onBookClick={scrollToBooking} />

      <main>
        <HeroSection ready={preloaderDone} onBookClick={scrollToBooking} />
        <PhilosophySection />
        <AboutSection onBookClick={scrollToBooking} />
        <ServicesSection onSelectTreatment={handleSelectTreatment} />
        <FeaturedTreatmentsSection onSelectTreatment={handleSelectTreatment} />
        <BeforeAfterSection />
        <StudioShowcaseSection />
        <TestimonialsSection />
        <BookingContactSection selectedTreatmentTitle={selectedTreatment} />
      </main>

      <Footer />
    </div>
  );
}
