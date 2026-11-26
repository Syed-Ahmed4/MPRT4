/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState } from 'react';
import { Project } from '../types';
import { GITHUB_PLACEHOLDER_URL } from '../constants';

interface ProjectCardProps {
  project: Project;
  onClick: (project: Project) => void;
  onSave: (project: Project) => void;
  variant?: 'flagship' | 'standard';
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onClick,
  onSave,
  variant = 'standard',
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const [justSaved, setJustSaved] = useState(false);

  const isFlagship = variant === 'flagship';

  const handleSaveClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSave(project);
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 1400);
  };

  return (
    <article
      onClick={() => onClick(project)}
      className={`group flex flex-col cursor-pointer h-full border border-[#D6D1C7] dark:border-[#2E2C28] bg-[#FAF8F4] dark:bg-[#1A1916] hover:border-[#2C2A26]/50 dark:hover:border-[#E8E4DA]/40 transition-colors duration-200 ${
        isFlagship ? 'p-6 md:p-8' : 'p-5 md:p-6'
      }`}
    >
      {/* Bespoke Studio Visual */}
      <div
        className={`relative w-full overflow-hidden bg-[#EBE7DE] dark:bg-[#22201D] mb-6 ${
          isFlagship ? 'aspect-[16/9]' : 'aspect-[4/3]'
        }`}
      >
        {!imgFailed ? (
          <img
            src={project.imageUrl}
            alt={`${project.name} — ${project.tagline}`}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#EBE7DE] to-[#D6D1C7] dark:from-[#22201D] dark:to-[#141311]">
            <span className="text-xs font-mono text-[#5D5A53] dark:text-[#9C968E] mb-2">
              {project.category} · {project.year}
            </span>
            <span className="text-xl font-serif text-[#2C2A26] dark:text-[#E8E4DA]">
              {project.name}
            </span>
          </div>
        )}
      </div>

      {/* Unboxed Editorial Metadata */}
      <div className="flex flex-col flex-grow text-left">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#5D5A53] dark:text-[#9C968E] mb-2.5">
          <span className="font-medium text-[#2C2A26] dark:text-[#D5CFC4]">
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

        <h3
          className={`font-serif font-normal text-[#2C2A26] dark:text-[#EDE8DF] mb-2 leading-snug group-hover:underline underline-offset-4 decoration-1 [text-wrap:balance] ${
            isFlagship ? 'text-2xl md:text-3xl' : 'text-2xl'
          }`}
        >
          {project.name}
        </h3>

        <p className="text-sm font-medium text-[#5D5A53] dark:text-[#ABA59B] mb-3">
          {project.tagline}
        </p>

        <p
          className={`text-sm font-light text-[#5D5A53] dark:text-[#9E988F] leading-relaxed mb-5 ${
            isFlagship ? 'line-clamp-3' : 'line-clamp-2'
          }`}
        >
          {project.description}
        </p>

        {/* Clean Unboxed Technology Line */}
        <p className="text-xs text-[#6E6A61] dark:text-[#8E887E] mb-6 leading-relaxed">
          {project.technologies.slice(0, isFlagship ? 5 : 4).join(' · ')}
        </p>

        {/* Action Row */}
        <div className="mt-auto pt-4 border-t border-[#D6D1C7]/70 dark:border-[#2E2C28] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#2C2A26] dark:bg-[#E8E4DA] text-[#F5F2EB] dark:text-[#141311] text-xs font-semibold tracking-wider uppercase hover:bg-[#433E38] dark:hover:bg-white transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                <span>Launch Live App</span>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.75} stroke="currentColor" className="w-3.5 h-3.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                </svg>
              </a>
            )}

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onClick(project);
              }}
              className={`inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase transition-colors duration-200 whitespace-nowrap shrink-0 ${
                project.liveUrl
                  ? 'text-[#2C2A26] dark:text-[#E8E4DA] hover:opacity-65 px-2 py-2'
                  : 'px-4 py-2 bg-[#2C2A26] dark:bg-[#E8E4DA] text-[#F5F2EB] dark:text-[#141311] hover:bg-[#433E38] dark:hover:bg-white'
              }`}
            >
              <span>Case Study</span>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.75} stroke="currentColor" className="w-3.5 h-3.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </button>

            <a
              href={project.repoUrl || GITHUB_PLACEHOLDER_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1 text-xs font-medium tracking-wider uppercase text-[#5D5A53] dark:text-[#9C968E] hover:text-[#2C2A26] dark:hover:text-[#E8E4DA] transition-colors duration-200 whitespace-nowrap shrink-0 py-2"
            >
              <span>Source</span>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-3.5 h-3.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
              </svg>
            </a>
          </div>

          <button
            type="button"
            onClick={handleSaveClick}
            className="inline-flex items-center gap-1.5 text-xs font-medium tracking-wider uppercase text-[#5D5A53] dark:text-[#9C968E] hover:text-[#2C2A26] dark:hover:text-[#E8E4DA] transition-colors duration-200 whitespace-nowrap shrink-0 py-2"
            title="Save project to inquiry shortlist"
          >
            <span>{justSaved ? 'Saved' : 'Save'}</span>
            <svg xmlns="http://www.w3.org/2000/svg" fill={justSaved ? 'currentColor' : 'none'} viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0z" />
            </svg>
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
