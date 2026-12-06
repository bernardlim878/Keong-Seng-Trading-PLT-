import React from 'react';
import { PROTOCOL_STAGES } from '../data/siteContent';

export const ProtocolSection: React.FC = () => {
  return (
    <section id="compliance" className="scroll-mt-20 py-16 sm:py-24 bg-[#0A111F] text-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12 sm:mb-14 pb-8 border-b border-white/10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-px w-8 bg-[#B5945B]" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-wider text-[#B5945B]">
                Mall Compliance Protocol
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#FAF9F6] text-balance">
              4-Stage Mall Execution &amp; Handover Discipline
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-300 max-w-md leading-relaxed">
            Every project follows an auditable commercial workflow designed around Malaysian
            shopping centre fit-out manuals and tenancy deposit release criteria.
          </p>
        </div>

        {/* 4-Stage Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROTOCOL_STAGES.map((stage) => (
            <div
              key={stage.step}
              className="bg-[#101C33] border border-white/10 hover:border-[#B5945B]/50 transition-colors p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/10">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Stage
                  </span>
                  <span className="font-serif text-2xl font-bold text-[#B5945B] tabular-nums">
                    {stage.step}
                  </span>
                </div>
                <h3 className="mt-5 font-serif text-xl font-semibold text-[#FAF9F6] leading-snug">
                  {stage.title}
                </h3>
                <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                  {stage.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
