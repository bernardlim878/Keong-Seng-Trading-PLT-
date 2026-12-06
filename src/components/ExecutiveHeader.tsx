import React, { useState } from 'react';
import { CONTACT_CONFIG } from '../config/contactConfig';

const NAV_LINKS = [
  { href: '#heritage', label: 'Heritage' },
  { href: '#services', label: 'Opening & Closing Services' },
  { href: '#compliance', label: 'Mall Compliance' },
  { href: '#track-record', label: 'Track Record' },
  { href: '#contact', label: 'Contact Us' },
] as const;

export const ExecutiveHeader: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#101C33]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-20 flex items-center justify-between gap-6">
        {/* Zone 1: Classic Architectural Monogram + Brand Wordmark */}
        <a
          href="#top"
          className="flex items-center gap-3 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B5945B]"
        >
          <span className="w-10 h-10 bg-[#101C33] text-[#B5945B] border border-[#B5945B]/50 flex items-center justify-center shrink-0">
            <svg viewBox="0 0 32 32" fill="none" className="w-6 h-6" aria-hidden="true">
              <rect x="2" y="2" width="28" height="28" stroke="#B5945B" strokeWidth="1.25" />
              <path d="M8 22V10L16 6L24 10V22" stroke="#FAF9F6" strokeWidth="1.35" />
              <path d="M12 22V14H20V22" stroke="#B5945B" strokeWidth="1.35" />
            </svg>
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-serif text-base sm:text-lg font-bold tracking-tight text-[#101C33] whitespace-nowrap">
              {CONTACT_CONFIG.companyName}
            </span>
            <span className="text-[11px] font-medium tracking-wider uppercase text-[#9A7B46] whitespace-nowrap">
              {CONTACT_CONFIG.companySubtitle}
            </span>
          </span>
        </a>

        {/* Zone 2: Single-line Anchor Navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6 xl:gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#334155] hover:text-[#101C33] border-b-2 border-transparent hover:border-[#B5945B] py-1 transition-colors whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary Action + Mobile Drawer Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 bg-[#101C33] hover:bg-[#0A111F] text-[#FAF9F6] text-xs font-semibold tracking-wide uppercase border border-[#B5945B]/40 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B5945B]"
          >
            Request Site Assessment
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 border border-[#101C33]/15 bg-white text-[#101C33] hover:border-[#B5945B] transition-colors"
          >
            <i className={`fa-solid ${mobileMenuOpen ? 'fa-xmark' : 'fa-bars'} text-base`} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FFFFFF] border-b border-[#101C33]/15 px-4 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#101C33]/10">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="py-3 text-sm font-medium text-[#101C33] hover:text-[#9A7B46] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-4">
              <a
                href="#contact"
                onClick={handleLinkClick}
                className="w-full inline-flex items-center justify-center px-5 py-3 bg-[#101C33] text-[#FAF9F6] text-xs font-semibold tracking-wider uppercase"
              >
                Request Site Assessment
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
