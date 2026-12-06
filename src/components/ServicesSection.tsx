import React from 'react';
import { SERVICE_COMPARISON } from '../data/siteContent';
import type { ServiceOption } from '../utils/whatsapp';

interface ServicesSectionProps {
  onSelectService: (service: ServiceOption) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  return (
    <section id="services" className="scroll-mt-20 py-16 sm:py-24 bg-[#FFFFFF] border-y border-[#101C33]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-14">
          <div className="flex items-center gap-3 mb-3">
            <span className="h-px w-8 bg-[#B5945B]" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-wider text-[#9A7B46]">
              Setup &amp; Closure Lifecycle
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#101C33] text-balance">
            Dual Core Capabilities for Every Retail &amp; Office Milestone.
          </h2>
          <p className="mt-4 text-base text-[#334155] leading-relaxed">
            One accountable contractor focused on physical interior works from key collection to
            lease exit. Compare our turnkey deliverables for new mall or office setups and
            bare-shell closures.
          </p>
        </div>

        {/* 2-Column Comparison Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {SERVICE_COMPARISON.map((card) => {
            const isClosing = card.id === 'closing';
            return (
              <article
                key={card.id}
                className={`flex flex-col justify-between border p-7 sm:p-9 ${
                  isClosing
                    ? 'bg-[#101C33] text-[#FAF9F6] border-[#B5945B]/40'
                    : 'bg-[#FAF9F6] text-[#101C33] border-[#101C33]/15'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 pb-5 border-b border-current/15">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#B5945B]">
                      {card.phaseLabel}
                    </span>
                    <span
                      className={`text-xs font-medium ${
                        isClosing ? 'text-slate-300' : 'text-[#334155]'
                      }`}
                    >
                      {isClosing ? 'Bare-Shell Handover Focus' : 'Turnkey Setup Focus'}
                    </span>
                  </div>

                  <h3 className="mt-5 font-serif text-2xl sm:text-3xl font-semibold">
                    {card.title}
                  </h3>
                  <p
                    className={`mt-2.5 text-sm sm:text-base leading-relaxed ${
                      isClosing ? 'text-slate-300' : 'text-[#334155]'
                    }`}
                  >
                    {card.subtitle}
                  </p>

                  <ul className="mt-7 space-y-5">
                    {card.items.map((item) => (
                      <li key={item.heading} className="flex items-start gap-3.5">
                        <span
                          className={`mt-1 w-5 h-5 flex items-center justify-center shrink-0 text-xs ${
                            isClosing
                              ? 'bg-[#B5945B]/20 text-[#B5945B]'
                              : 'bg-[#101C33] text-[#B5945B]'
                          }`}
                        >
                          <i className="fa-solid fa-check" aria-hidden="true" />
                        </span>
                        <div>
                          <h4 className="text-sm sm:text-base font-semibold">
                            {item.heading}
                          </h4>
                          <p
                            className={`mt-1 text-sm leading-relaxed ${
                              isClosing ? 'text-slate-300' : 'text-[#334155]'
                            }`}
                          >
                            {item.detail}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-current/15">
                  <button
                    type="button"
                    onClick={() => onSelectService(card.targetService)}
                    className={`w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                      isClosing
                        ? 'bg-[#B5945B] hover:bg-[#9A7B46] text-[#0A111F]'
                        : 'bg-[#101C33] hover:bg-[#0A111F] text-[#FAF9F6]'
                    }`}
                  >
                    <span>{card.ctaLabel}</span>
                    <i className="fa-solid fa-arrow-down text-[11px]" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
