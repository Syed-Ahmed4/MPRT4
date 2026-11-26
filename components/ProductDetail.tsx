/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState } from 'react';
import { Project } from '../types';
import { GITHUB_PLACEHOLDER_URL } from '../constants';

interface ProjectDetailProps {
  project: Project;
  onBack: () => void;
  onAddToShortlist: (project: Project) => void;
}

const ProjectDetail: React.FC<ProjectDetailProps> = ({
  project,
  onBack,
  onAddToShortlist,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="pt-28 min-h-screen bg-[#F5F2EB] dark:bg-[#141311] animate-fade-in-up transition-colors duration-300">
      <div className="max-w-[1440px] mx-auto px-6 md:px-16 pb-24">
        <button
          type="button"
          onClick={onBack}
          className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#5D5A53] dark:text-[#9C968E] hover:text-[#2C2A26] dark:hover:text-[#E8E4DA] transition-colors mb-12"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 group-hover:-translate-x-1 transition-transform">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
          <span>Back to Projects</span>
        </button>

        {/* Header Monograph Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start pb-14 border-b border-[#D6D1C7] dark:border-[#2E2C28]">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#5D5A53] dark:text-[#9C968E] mb-4">
              <span className="font-semibold uppercase tracking-wider text-[#2C2A26] dark:text-[#E8E4DA]">
                {project.category}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{project.year}</span>
              {project.statusLabel && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#7A5C38] dark:text-[#D4A96A] font-medium">
                    {project.statusLabel}
                  </span>
                </>
              )}
            </div>

            <h1 className="text-4xl md:text-6xl font-serif font-normal text-[#2C2A26] dark:text-[#E8E4DA] mb-5 leading-tight [text-wrap:balance]">
              {project.name}
            </h1>

            <p className="text-xl md:text-2xl font-light text-[#5D5A53] dark:text-[#ABA59B] mb-8 max-w-2xl leading-relaxed">
              {project.tagline}
            </p>

            <p className="text-base text-[#5D5A53] dark:text-[#B5B0A4] font-light leading-relaxed mb-10 max-w-2xl">
              {project.longDescription || project.description}
            </p>

            {/* Action Bar */}
            <div className="flex flex-wrap items-center gap-4">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#2C2A26] dark:bg-[#E8E4DA] text-[#F5F2EB] dark:text-[#141311] uppercase tracking-widest text-xs font-semibold hover:bg-[#433E38] dark:hover:bg-white transition-colors duration-200 whitespace-nowrap shrink-0"
                >
                  <span>Launch Live App</span>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.75} stroke="currentColor" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                  </svg>
                </a>
              )}

              <a
                href={project.repoUrl || GITHUB_PLACEHOLDER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-7 py-3.5 uppercase tracking-widest text-xs font-semibold transition-colors duration-200 whitespace-nowrap shrink-0 ${
                  project.liveUrl
                    ? 'border border-[#2C2A26] dark:border-[#E8E4DA] text-[#2C2A26] dark:text-[#E8E4DA] hover:bg-[#2C2A26] dark:hover:bg-[#E8E4DA] hover:text-[#F5F2EB] dark:hover:text-[#141311]'
                    : 'bg-[#2C2A26] dark:bg-[#E8E4DA] text-[#F5F2EB] dark:text-[#141311] hover:bg-[#433E38] dark:hover:bg-white'
                }`}
              >
                <span>View Source Code</span>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                </svg>
              </a>

              <button
                type="button"
                onClick={() => onAddToShortlist(project)}
                className="px-7 py-3.5 border border-[#D6D1C7] dark:border-[#38352F] text-[#2C2A26] dark:text-[#E8E4DA] uppercase tracking-widest text-xs font-semibold hover:border-[#2C2A26] dark:hover:border-[#E8E4DA] transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                Shortlist for Inquiry
              </button>
            </div>
          </div>

          {/* Right Studio Visual */}
          <div className="lg:col-span-5">
            <div className="w-full aspect-[4/3] bg-[#EBE7DE] dark:bg-[#1E1D1A] overflow-hidden border border-[#D6D1C7] dark:border-[#2E2C28]">
              {!imgFailed ? (
                <img
                  src={project.imageUrl}
                  alt={`${project.name} editorial visual`}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                  <span className="text-xs font-mono text-[#5D5A53] dark:text-[#9C968E] mb-2">
                    {project.category} · {project.year}
                  </span>
                  <span className="text-2xl font-serif text-[#2C2A26] dark:text-[#E8E4DA]">
                    {project.name}
                  </span>
                </div>
              )}
            </div>
            <p className="text-xs text-[#6E6A61] dark:text-[#8C867C] mt-3">
              {project.liveUrl
                ? 'Live deployment available via Google AI Studio.'
                : 'Source code and documentation hosted on GitHub.'}
            </p>
          </div>
        </div>

        {/* Structured Engineering Case Study */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pt-14">
          <div className="lg:col-span-8 space-y-14">
            <section>
              <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5D5A53] dark:text-[#9C968E] mb-4">
                01. Problem Context
              </h2>
              <p className="text-base md:text-lg font-light leading-relaxed text-[#2C2A26] dark:text-[#DED9CE] max-w-[68ch]">
                {project.caseStudy.problem}
              </p>
            </section>

            <section className="pt-10 border-t border-[#D6D1C7]/70 dark:border-[#2E2C28]">
              <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5D5A53] dark:text-[#9C968E] mb-4">
                02. System Architecture & Engineering Approach
              </h2>
              <p className="text-base md:text-lg font-light leading-relaxed text-[#2C2A26] dark:text-[#DED9CE] max-w-[68ch]">
                {project.caseStudy.architecture}
              </p>
            </section>

            <section className="pt-10 border-t border-[#D6D1C7]/70 dark:border-[#2E2C28]">
              <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5D5A53] dark:text-[#9C968E] mb-6">
                03. Key Capabilities & Outcomes
              </h2>
              <ul className="divide-y divide-[#D6D1C7]/70 dark:divide-[#2E2C28]">
                {project.caseStudy.outcomes.map((outcome, idx) => (
                  <li
                    key={idx}
                    className="py-4 first:pt-0 flex items-baseline gap-5 text-base font-light text-[#2C2A26] dark:text-[#DED9CE]"
                  >
                    <span className="font-mono tabular-nums text-xs text-[#7A746C] dark:text-[#8C867C] shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="leading-relaxed">{outcome}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Technical Stack & Quick Metadata Column */}
          <aside className="lg:col-span-4 lg:pl-8 lg:border-l border-[#D6D1C7] dark:border-[#2E2C28] space-y-10">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5D5A53] dark:text-[#9C968E] mb-4">
                04. Technology Stack
              </h2>
              <ul className="divide-y divide-[#D6D1C7]/60 dark:divide-[#2E2C28]">
                {project.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="py-3 text-sm text-[#2C2A26] dark:text-[#E8E4DA] font-normal"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-8 border-t border-[#D6D1C7] dark:border-[#2E2C28] space-y-3 text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-[#6E6A61] dark:text-[#8C867C]">Domain</span>
                <span className="text-[#2C2A26] dark:text-[#E8E4DA] font-medium">
                  {project.category}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#6E6A61] dark:text-[#8C867C]">Release Year</span>
                <span className="font-mono tabular-nums text-[#2C2A26] dark:text-[#E8E4DA]">
                  {project.year}
                </span>
              </div>
              {project.statusLabel && (
                <div className="flex justify-between gap-4">
                  <span className="text-[#6E6A61] dark:text-[#8C867C]">Delivery</span>
                  <span className="text-[#2C2A26] dark:text-[#E8E4DA]">
                    {project.statusLabel}
                  </span>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;