import React from 'react';
import { CONTACT_CONFIG } from '../config/contactConfig';

export const TopUtilityBar: React.FC = () => {
  return (
    <div className="bg-[#0A111F] text-[#FAF9F6]/90 border-b border-white/10 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        {/* Left: Compliance & Scheduling */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-slate-300">
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
            <i className="fa-solid fa-shield-halved text-[#B5945B]" aria-hidden="true" />
            <span>CIDB Registered Commercial Contractor</span>
          </span>
          <span className="hidden md:inline text-slate-500" aria-hidden="true">
            ·
          </span>
          <span className="hidden md:inline-flex items-center gap-1.5 whitespace-nowrap">
            <i className="fa-regular fa-clock text-[#B5945B]" aria-hidden="true" />
            <span>24/7 Mall Night-Work &amp; Fast-Track Scheduling</span>
          </span>
        </div>

        {/* Right: Clickable Phone + Social Channels */}
        <div className="flex items-center justify-between sm:justify-end gap-4">
          <a
            href={CONTACT_CONFIG.phoneHref}
            className="inline-flex items-center gap-1.5 font-medium text-[#FAF9F6] hover:text-[#B5945B] transition-colors whitespace-nowrap shrink-0 tabular-nums"
          >
            <i className="fa-solid fa-phone text-[#B5945B] text-[11px]" aria-hidden="true" />
            <span>{CONTACT_CONFIG.phoneDisplay}</span>
          </a>

          <span className="h-3.5 w-px bg-white/15 shrink-0" aria-hidden="true" />

          <nav aria-label="Corporate social media channels" className="flex items-center gap-3">
            <a
              href={CONTACT_CONFIG.social.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Direct Desk"
              title="WhatsApp"
              className="text-slate-300 hover:text-[#25D366] transition-colors p-1"
            >
              <i className="fa-brands fa-whatsapp text-sm" aria-hidden="true" />
            </a>
            <a
              href={CONTACT_CONFIG.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              title="Facebook"
              className="text-slate-300 hover:text-[#B5945B] transition-colors p-1"
            >
              <i className="fa-brands fa-facebook-f text-xs" aria-hidden="true" />
            </a>
            <a
              href={CONTACT_CONFIG.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              title="Instagram"
              className="text-slate-300 hover:text-[#B5945B] transition-colors p-1"
            >
              <i className="fa-brands fa-instagram text-sm" aria-hidden="true" />
            </a>
            <a
              href={CONTACT_CONFIG.social.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              title="TikTok"
              className="text-slate-300 hover:text-[#B5945B] transition-colors p-1"
            >
              <i className="fa-brands fa-tiktok text-xs" aria-hidden="true" />
            </a>
            <a
              href={CONTACT_CONFIG.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className="text-slate-300 hover:text-[#B5945B] transition-colors p-1"
            >
              <i className="fa-brands fa-linkedin-in text-xs" aria-hidden="true" />
            </a>
          </nav>
        </div>
      </div>
    </div>
  );
};
