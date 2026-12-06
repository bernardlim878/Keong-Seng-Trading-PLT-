import React, { useState } from 'react';
import {
  PORTFOLIO_PROJECTS,
  type ProjectCategory,
} from '../data/siteContent';
import { ResilientImage } from './ResilientImage';

const FILTER_CATEGORIES: ProjectCategory[] = [
  'All Projects',
  'New Fit-Out',
  'Office & Ceiling',
  'Reinstatement',
];

export const TrackRecordSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All Projects');

  const visibleProjects =
    activeCategory === 'All Projects'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section id="track-record" className="scroll-mt-20 py-16 sm:py-24 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Interactive Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-px w-8 bg-[#B5945B]" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-wider text-[#9A7B46]">
                Selected Track Record
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#101C33] text-balance">
              Delivered Mall Retail, Office &amp; Bare-Shell Handovers
            </h2>
          </div>

          {/* Functional Segmented Filter Bar */}
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5 bg-[#FFFFFF] border border-[#101C33]/12 p-1 self-start lg:self-auto"
          >
            {FILTER_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={isActive}
                  className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#101C33] text-[#FAF9F6]'
                      : 'text-[#334155] hover:text-[#101C33] hover:bg-[#FAF9F6]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Portfolio Grid (balanced 2-column executive layout for 4 projects) */}
        <div
          data-testid="portfolio-grid"
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="bg-[#FFFFFF] border border-[#101C33]/12 flex flex-col justify-between overflow-hidden group"
            >
              <div>
                <div className="aspect-[4/3] overflow-hidden bg-[#101C33] relative">
                  <ResilientImage
                    src={project.image}
                    alt={project.imageAlt}
                    fallbackTitle={project.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>

                <div className="p-6 sm:p-7">
                  {/* Unboxed Metadata Line (Zero-Pill Discipline) */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#9A7B46] tabular-nums">
                    <span>{project.lotSize}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.duration}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.category}</span>
                  </div>

                  <h3 className="mt-2.5 font-serif text-xl sm:text-2xl font-semibold text-[#101C33] leading-snug">
                    {project.title}
                  </h3>

                  <p className="mt-1.5 text-xs font-medium text-slate-500">
                    {project.mallLocation}
                  </p>

                  <p className="mt-4 text-sm text-[#334155] leading-relaxed">
                    {project.summary}
                  </p>
                </div>
              </div>

              <div className="px-6 sm:px-7 py-4 border-t border-[#101C33]/10 bg-[#FAF9F6]/60 flex items-center justify-between text-xs">
                <span className="font-semibold text-[#101C33]">Handover Status</span>
                <span className="font-medium text-[#9A7B46]">{project.outcome}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
