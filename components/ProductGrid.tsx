/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useMemo } from 'react';
import { PROJECTS } from '../constants';
import { Project } from '../types';
import ProjectCard from './ProductCard';

interface ProjectGridProps {
  onProjectClick: (project: Project) => void;
  onSave: (project: Project) => void;
}

const ProjectGrid: React.FC<ProjectGridProps> = ({ onProjectClick, onSave }) => {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = useMemo(() => {
    const distinctCategories = Array.from(new Set(PROJECTS.map((p) => p.category)));
    return ['All', ...distinctCategories];
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const flagshipProjects = useMemo(
    () => PROJECTS.filter((p) => p.featured),
    []
  );

  const secondaryProjects = useMemo(
    () => PROJECTS.filter((p) => !p.featured),
    []
  );

  return (
    <section
      id="products"
      className="py-20 md:py-28 px-6 md:px-16 bg-[#F5F2EB] dark:bg-[#141311] transition-colors duration-300"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Section Header & Functional Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 mb-14 border-b border-[#D6D1C7] dark:border-[#2E2C28]">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#5D5A53] dark:text-[#9C968E] mb-3">
              Selected Engineering Work
            </p>
            <h2 className="text-4xl md:text-5xl font-serif font-normal text-[#2C2A26] dark:text-[#E8E4DA] leading-tight [text-wrap:balance]">
              Shipped AI platforms & core systems.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-2"
          >
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-2 text-xs font-medium tracking-wide transition-colors duration-200 whitespace-nowrap shrink-0 border ${
                    isActive
                      ? 'bg-[#2C2A26] text-[#F5F2EB] border-[#2C2A26] dark:bg-[#E8E4DA] dark:text-[#141311] dark:border-[#E8E4DA]'
                      : 'bg-transparent text-[#5D5A53] dark:text-[#9C968E] border-[#D6D1C7] dark:border-[#2E2C28] hover:text-[#2C2A26] dark:hover:text-[#E8E4DA] hover:border-[#2C2A26]/40 dark:hover:border-[#E8E4DA]/40'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {activeCategory === 'All' ? (
          <div className="space-y-16">
            {/* Asymmetric Flagship Spotlight */}
            <div>
              <div className="flex items-baseline justify-between mb-6">
                <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5D5A53] dark:text-[#9C968E]">
                  01. Flagship AI Releases
                </h3>
                <span className="text-xs font-mono tabular-nums text-[#7A746C] dark:text-[#8C867C]">
                  2 Featured Platforms
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                {flagshipProjects.map((project, index) => (
                  <div
                    key={project.id}
                    className={index === 0 ? 'lg:col-span-7' : 'lg:col-span-5'}
                  >
                    <ProjectCard
                      project={project}
                      onClick={onProjectClick}
                      onSave={onSave}
                      variant="flagship"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Secondary Core Engineering Grid */}
            <div>
              <div className="flex items-baseline justify-between mb-6 pt-6 border-t border-[#D6D1C7]/70 dark:border-[#2E2C28]">
                <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5D5A53] dark:text-[#9C968E]">
                  02. Edge ML, Fintech & Systems Foundations
                </h3>
                <span className="text-xs font-mono tabular-nums text-[#7A746C] dark:text-[#8C867C]">
                  {secondaryProjects.length} Projects
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
                {secondaryProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onClick={onProjectClick}
                    onSave={onSave}
                    variant="standard"
                  />
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onClick={onProjectClick}
                onSave={onSave}
                variant={project.featured ? 'flagship' : 'standard'}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ProjectGrid;
