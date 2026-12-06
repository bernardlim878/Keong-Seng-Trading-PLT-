import React from 'react';
import ceilingCraftImg from '../assets/images/ceiling_construction_craft_1796516515173.jpg';
import { HERITAGE_HIGHLIGHTS } from '../data/siteContent';
import { ResilientImage } from './ResilientImage';

export const HeritageSection: React.FC = () => {
  return (
    <section id="heritage" className="scroll-mt-20 py-16 sm:py-24 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Column: Architectural Plaster Ceiling Image + Overlapping Quote Box */}
          <div className="lg:col-span-6 relative flex flex-col">
            <div className="relative flex-1 min-h-[340px] sm:min-h-[420px] border border-[#101C33]/15 overflow-hidden bg-[#101C33]">
              <ResilientImage
                src={ceilingCraftImg}
                alt="Precision commercial architectural plaster ceiling framing and bulkhead installation inside a shopping mall unit"
                fallbackTitle="Architectural Plaster Ceiling Works"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Overlapping Executive Quote Box (clean all-around border, zero left-border cliché) */}
            <figure className="relative sm:w-[86%] sm:-mt-16 sm:ml-auto bg-[#101C33] text-[#FAF9F6] border border-[#B5945B]/50 p-6 sm:p-7 shadow-lg">
              <blockquote className="font-serif text-xl sm:text-2xl font-medium italic text-[#FAF9F6] leading-snug">
                &ldquo;Zero Penalties. Zero Delays.&rdquo;
              </blockquote>
              <figcaption className="mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                Our operational mandate across every shopping mall retail lot and corporate office
                workspace handover since 2011.
              </figcaption>
            </figure>
          </div>

          {/* Right Column: Compliance Heritage & Core Pillars */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-px w-8 bg-[#B5945B]" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-wider text-[#9A7B46]">
                15+ Years Mall &amp; Office Specialist
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#101C33] leading-tight text-balance">
              Built for Building Management Standards &amp; Tight Handover Windows.
            </h2>

            <p className="mt-5 text-base text-[#334155] leading-relaxed">
              Shopping mall units and corporate office towers operate under strict renovation rules,
              service-lift windows, and acoustic hours. For over fifteen years, our project
              directors, master plasterers, and site supervisors have worked smoothly alongside
              building management teams across Malaysia&apos;s premier malls and office hubs.
            </p>

            <p className="mt-4 text-base text-[#334155] leading-relaxed">
              Whether crafting curved boutique plaster ceilings, installing acoustic office
              partitions, or stripping a closing store or office back to bare shell on a strict
              night-shift schedule, we focus strictly on dependable physical setup and handover
              execution.
            </p>

            {/* Two Feature Highlights */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8 border-t border-[#101C33]/12">
              {HERITAGE_HIGHLIGHTS.map((item) => (
                <div
                  key={item.title}
                  className="bg-white border border-[#101C33]/10 p-5"
                >
                  <div className="flex items-center gap-3 mb-2.5">
                    <span className="w-9 h-9 bg-[#101C33] text-[#B5945B] flex items-center justify-center shrink-0">
                      <i className={`${item.iconClass} text-sm`} aria-hidden="true" />
                    </span>
                    <h3 className="font-serif text-lg font-semibold text-[#101C33]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm text-[#334155] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
