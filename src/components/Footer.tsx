import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { STUDIO_CONTACT } from '../data/studioConfig';

const FOOTER_LINKS = [
  { label: 'Philosophy', href: '#philosophy' },
  { label: 'About', href: '#about' },
  { label: 'Treatments', href: '#treatments' },
  { label: 'Before & After', href: '#gallery' },
  { label: 'Studio', href: '#studio' },
  { label: 'Book Visit', href: '#contact' },
];

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1E1813] text-[#EFE8DC]">
      <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-10 md:py-20 lg:px-14">
        <div className="grid grid-cols-1 gap-12 border-b border-[#EFE8DC]/12 pb-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="font-serif text-4xl font-normal tracking-[0.22em] text-[#F5EFE6] sm:text-5xl"
            >
              {STUDIO_CONTACT.brandName}
            </a>
            <p className="mt-4 max-w-sm text-sm leading-[1.7] text-[#CFC2B0]">
              {STUDIO_CONTACT.fullName} — an intimate sanctuary for quiet skin
              care, thoughtful consultations, and unhurried beauty rituals.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <p className="text-xs font-medium tracking-[0.16em] text-[#C8AE86] uppercase">
                Explore
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#DED3C3]">
                {FOOTER_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        document
                          .querySelector(link.href)
                          ?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="editorial-link transition-colors hover:text-[#F9F6F0]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs font-medium tracking-[0.16em] text-[#C8AE86] uppercase">
                Connect
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#DED3C3]">
                <li>
                  <a
                    href={STUDIO_CONTACT.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="editorial-link"
                  >
                    <span>Instagram</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={`https://wa.me/${STUDIO_CONTACT.whatsappNumber}`}
                    target="_blank"
                    rel="noreferrer"
                    className="editorial-link"
                  >
                    <span>WhatsApp</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a href={`mailto:${STUDIO_CONTACT.email}`} className="editorial-link">
                    <span>Email Studio</span>
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="text-xs font-medium tracking-[0.16em] text-[#C8AE86] uppercase">
                Hours
              </p>
              <div className="mt-4 space-y-2 text-xs leading-relaxed text-[#CFC2B0]">
                {STUDIO_CONTACT.hours.map((h) => (
                  <div key={h.days}>
                    <p className="text-[#F5EFE6]">{h.days}</p>
                    <p>{h.time}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 pt-8 text-xs text-[#B9AA96] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {STUDIO_CONTACT.fullName}. Placeholder
            details shown for preview.
          </p>
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="editorial-link tracking-[0.1em] text-[#DED3C3] uppercase"
          >
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
};
