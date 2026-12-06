import React from 'react';
import { CLIENT_ENDORSEMENTS } from '../data/siteContent';

export const EndorsementsSection: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 bg-[#FFFFFF] border-y border-[#101C33]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Rating Summary Strip */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 pb-10 mb-12 border-b border-[#101C33]/12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-px w-8 bg-[#B5945B]" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-wider text-[#9A7B46]">
                Client Endorsements
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#101C33] text-balance">
              Trusted by Retail Operations &amp; Office Facilities Leaders
            </h2>
          </div>

          {/* 4.9 / 5.0 Commercial Rating Badge */}
          <div className="bg-[#101C33] text-[#FAF9F6] border border-[#B5945B]/45 px-6 py-4 flex items-center gap-5 shrink-0 self-start md:self-auto">
            <div>
              <div className="font-serif text-3xl font-bold text-[#B5945B] tabular-nums leading-none">
                4.9 <span className="text-base font-normal text-slate-300">/ 5.0</span>
              </div>
              <div className="mt-1.5 text-xs text-slate-300">
                Commercial Handover Rating
              </div>
            </div>
            <div className="h-9 w-px bg-white/15" aria-hidden="true" />
            <div className="text-xs text-[#FAF9F6] leading-snug">
              <div className="text-[#B5945B] tracking-widest" aria-label="4.9 out of 5 stars">
                ★★★★★
              </div>
              <div className="mt-1 text-slate-300 tabular-nums">350+ Mall &amp; Office Units</div>
            </div>
          </div>
        </div>

        {/* 3 Attributable Formal Testimonials */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {CLIENT_ENDORSEMENTS.map((item) => (
            <figure
              key={item.author}
              className="bg-[#FAF9F6] border border-[#101C33]/12 p-7 flex flex-col justify-between"
            >
              <div>
                <div className="text-xs font-medium text-[#9A7B46] pb-4 border-b border-[#101C33]/10 tabular-nums">
                  {item.metric}
                </div>
                <blockquote className="mt-5 text-sm sm:text-base text-[#334155] leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <figcaption className="mt-7 pt-5 border-t border-[#101C33]/10">
                <div className="font-serif text-base font-semibold text-[#101C33]">
                  {item.author}
                </div>
                <div className="mt-0.5 text-xs text-[#334155]">
                  {item.role} · {item.organization}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};
