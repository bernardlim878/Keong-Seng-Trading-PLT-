import React from 'react';
import { CONTACT_CONFIG } from '../config/contactConfig';

export const CorporateFooter: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <>
      <footer className="bg-[#0A111F] text-[#FAF9F6] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            {/* Brand Summary & Registration */}
            <div className="md:col-span-5 space-y-4">
              <div>
                <div className="font-serif text-xl font-bold text-[#FAF9F6]">
                  {CONTACT_CONFIG.companyName}
                </div>
                <div className="text-xs uppercase tracking-wider text-[#B5945B] mt-1">
                  {CONTACT_CONFIG.companySubtitle}
                </div>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed max-w-md">
                Established Malaysian commercial interior construction and architectural plaster
                ceiling specialist for shopping mall store openings, M&amp;E compliance, and
                bare-shell reinstatement handovers.
              </p>
              <p className="text-xs text-slate-400 leading-relaxed">
                {CONTACT_CONFIG.registrationNote}
              </p>
            </div>

            {/* Quick Navigation */}
            <div className="md:col-span-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#B5945B] mb-4">
                Navigation
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li>
                  <a href="#heritage" className="hover:text-[#FAF9F6] transition-colors">
                    Heritage &amp; Compliance
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#FAF9F6] transition-colors">
                    Opening &amp; Closing Services
                  </a>
                </li>
                <li>
                  <a href="#compliance" className="hover:text-[#FAF9F6] transition-colors">
                    4-Stage Execution Protocol
                  </a>
                </li>
                <li>
                  <a href="#track-record" className="hover:text-[#FAF9F6] transition-colors">
                    Selected Track Record
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-[#FAF9F6] transition-colors">
                    Request Site Assessment
                  </a>
                </li>
              </ul>
            </div>

            {/* Social & Contact Channels */}
            <div className="md:col-span-4 space-y-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#B5945B]">
                Corporate Desk &amp; Channels
              </h3>
              <div className="text-sm text-slate-300 space-y-1.5">
                <div>
                  <a
                    href={CONTACT_CONFIG.phoneHref}
                    className="hover:text-[#FAF9F6] transition-colors tabular-nums"
                  >
                    {CONTACT_CONFIG.phoneDisplay}
                  </a>
                </div>
                <div>
                  <a
                    href={`mailto:${CONTACT_CONFIG.tenderEmail}`}
                    className="hover:text-[#FAF9F6] transition-colors"
                  >
                    {CONTACT_CONFIG.tenderEmail}
                  </a>
                </div>
                <div className="text-xs text-slate-400 pt-1">
                  {CONTACT_CONFIG.officeAddress}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <a
                  href={CONTACT_CONFIG.social.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="w-9 h-9 bg-[#101C33] border border-white/15 hover:border-[#25D366] text-slate-200 hover:text-[#25D366] flex items-center justify-center transition-colors"
                >
                  <i className="fa-brands fa-whatsapp text-sm" aria-hidden="true" />
                </a>
                <a
                  href={CONTACT_CONFIG.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-9 h-9 bg-[#101C33] border border-white/15 hover:border-[#B5945B] text-slate-200 hover:text-[#B5945B] flex items-center justify-center transition-colors"
                >
                  <i className="fa-brands fa-facebook-f text-xs" aria-hidden="true" />
                </a>
                <a
                  href={CONTACT_CONFIG.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-9 h-9 bg-[#101C33] border border-white/15 hover:border-[#B5945B] text-slate-200 hover:text-[#B5945B] flex items-center justify-center transition-colors"
                >
                  <i className="fa-brands fa-instagram text-sm" aria-hidden="true" />
                </a>
                <a
                  href={CONTACT_CONFIG.social.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok"
                  className="w-9 h-9 bg-[#101C33] border border-white/15 hover:border-[#B5945B] text-slate-200 hover:text-[#B5945B] flex items-center justify-center transition-colors"
                >
                  <i className="fa-brands fa-tiktok text-xs" aria-hidden="true" />
                </a>
                <a
                  href={CONTACT_CONFIG.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-9 h-9 bg-[#101C33] border border-white/15 hover:border-[#B5945B] text-slate-200 hover:text-[#B5945B] flex items-center justify-center transition-colors"
                >
                  <i className="fa-brands fa-linkedin-in text-xs" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-slate-400">
            <span>
              &copy; {currentYear} {CONTACT_CONFIG.companyName}. All rights reserved.
            </span>
            <span>Malaysia Commercial Retail Fit-Out &amp; Reinstatement Specialists</span>
          </div>
        </div>
      </footer>

      {/* Fixed Bottom-Right Floating Quick-Contact Bar */}
      <div
        aria-label="Quick contact channels"
        className="fixed bottom-4 right-4 z-50 flex items-center"
      >
        <a
          href={CONTACT_CONFIG.whatsappDirectUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp Mall Project Desk"
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#25D366] hover:bg-[#1FB857] text-[#0A111F] shadow-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0"
        >
          <i className="fa-brands fa-whatsapp text-base" aria-hidden="true" />
          <span>Mall Project Desk</span>
        </a>
      </div>
    </>
  );
};
