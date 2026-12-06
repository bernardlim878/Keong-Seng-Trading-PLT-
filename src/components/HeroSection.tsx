import React from 'react';
import heroMallImg from '../assets/images/hero_mall_interior_1796516515110.jpg';
import { CONTACT_CONFIG } from '../config/contactConfig';
import { HERO_METRICS } from '../data/siteContent';
import { ResilientImage } from './ResilientImage';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="top"
      className="relative bg-[#0A111F] text-[#FAF9F6] overflow-hidden"
    >
      {/* Background Luxury Retail Mall Interior Photo + High-Contrast Navy Scrim */}
      <div className="absolute inset-0">
        <ResilientImage
          src={heroMallImg}
          alt="Luxury shopping mall retail store interior with precision architectural plaster ceiling and warm cove lighting"
          fallbackTitle="Commercial Mall Retail Interior"
          className="w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0A111F]/95 via-[#101C33]/85 to-[#101C33]/60"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0A111F] via-transparent to-[#0A111F]/40"
          aria-hidden="true"
        />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 lg:pt-20 pb-10 sm:pb-12">
        <div className="max-w-3xl">
          {/* Unboxed Executive Kicker */}
          <div className="flex items-center gap-3 mb-5">
            <span className="h-px w-8 bg-[#B5945B]" aria-hidden="true" />
            <p className="text-xs sm:text-sm font-medium tracking-wider uppercase text-[#B5945B]">
              Established Commercial Specialists · 15+ Years
            </p>
          </div>

          <h1 className="font-serif text-[clamp(2.25rem,4vw,3.75rem)] font-semibold leading-[1.12] tracking-tight text-[#FAF9F6] text-balance">
            Precision Shopping Mall Fit-Outs &amp; Seamless Store Reinstatements.
          </h1>

          <p className="mt-6 text-base sm:text-lg leading-relaxed text-slate-200 max-w-2xl">
            Malaysia&apos;s trusted commercial interior and architectural plaster ceiling contractor for
            new retail openings and bare-shell store closures. Engineered for strict mall fit-out
            manuals, Bomba fire alignment, night-shift schedules, and 100% security deposit recovery.
          </p>

          {/* Dual Action Buttons */}
          <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#B5945B] hover:bg-[#9A7B46] text-[#0A111F] text-sm font-semibold tracking-wide transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF9F6]"
            >
              <span>Schedule Free Mall Site Visit</span>
              <i className="fa-solid fa-arrow-right text-xs" aria-hidden="true" />
            </a>

            <a
              href={CONTACT_CONFIG.whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#101C33]/80 hover:bg-[#101C33] text-[#FAF9F6] border border-[#FAF9F6]/30 hover:border-[#B5945B] text-sm font-semibold tracking-wide transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B5945B]"
            >
              <i className="fa-brands fa-whatsapp text-[#25D366] text-base" aria-hidden="true" />
              <span>Direct WhatsApp Desk</span>
            </a>
          </div>
        </div>

        {/* Bottom 4-Column Executive Metrics Strip */}
        <div className="mt-10 sm:mt-12 pt-7 border-t border-white/15">
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {HERO_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="bg-[#0A111F]/70 backdrop-blur-sm border border-white/10 px-5 py-4"
              >
                <dt className="text-xs font-medium text-slate-300 tracking-wide">
                  {metric.label}
                </dt>
                <dd className="mt-1.5 font-serif text-2xl sm:text-3xl font-semibold text-[#FAF9F6] tabular-nums">
                  <span className="text-[#B5945B]">{metric.value}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};
