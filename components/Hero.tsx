/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState } from 'react';
import { HERO_IMAGE_URL, LINKEDIN_URL, RECRUITER_METRICS } from '../constants';

const Hero: React.FC = () => {
  const [imgFailed, setImgFailed] = useState(false);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      const headerOffset = 85;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });

      try {
        window.history.pushState(null, '', `#${targetId}`);
      } catch {
        // Ignore SecurityError inside sandboxed iframes
      }
    }
  };

  return (
    <div className="w-full">
      <section className="relative w-full min-h-[78vh] lg:min-h-[82vh] flex items-center overflow-hidden bg-[#181715]">
        {/* Architectural Studio Backdrop */}
        <div className="absolute inset-0 w-full h-full">
          {!imgFailed ? (
            <img
              src={HERO_IMAGE_URL}
              alt="Architectural obsidian basalt stone studio backdrop"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover brightness-[0.58] contrast-[1.08]"
              loading="eager"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#23211E] via-[#171614] to-[#100F0D]" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#141311]/90 via-[#141311]/45 to-[#141311]/55" />
        </div>

        {/* Editorial Content */}
        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 md:px-16 pt-28 pb-20 md:pt-32 md:pb-24">
          <div className="animate-fade-in-up max-w-4xl">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-6 text-xs md:text-sm font-medium tracking-[0.14em] text-[#C8C2B8]">
              <span>Computer Science Engineer</span>
              <span aria-hidden="true">·</span>
              <span>Agentic & On-Device AI</span>
              <span aria-hidden="true">·</span>
              <span>Scientific Computing</span>
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-8xl font-serif font-normal text-[#F5F2EB] tracking-tight mb-6 md:mb-8 leading-[1.02] [text-wrap:balance]">
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-85 transition-opacity duration-200 underline-offset-8 hover:underline decoration-1 decoration-[#A8A29E]"
                title="Connect with Syed Ahmed on LinkedIn"
              >
                Syed Ahmed
              </a>
            </h1>

            <p className="text-lg md:text-2xl text-[#DDD7CE] font-light leading-relaxed mb-10 max-w-2xl [text-wrap:balance]">
              Engineering human-in-the-loop AI platforms, privacy-first edge OCR systems, and first-principles numerical software. Seeking Software, AI & Research Internships for 2026.
            </p>

            <div className="flex flex-wrap items-center gap-4 sm:gap-5">
              <a
                href="#products"
                onClick={(e) => handleNavClick(e, 'products')}
                className="px-7 py-3.5 bg-[#F5F2EB] text-[#1C1A17] text-xs md:text-sm font-semibold tracking-wider uppercase hover:bg-white transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                Explore Projects
              </a>
              <a
                href="https://nuvora-agentic-travel-intelligence-orchestration.ai.studio/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 border border-[#F5F2EB]/40 text-[#F5F2EB] text-xs md:text-sm font-semibold tracking-wider uppercase hover:bg-[#F5F2EB]/10 transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                <span>Launch NUVORA Live</span>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.75} stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                </svg>
              </a>
              <a
                href="#about"
                onClick={(e) => handleNavClick(e, 'about')}
                className="px-4 py-3.5 text-xs md:text-sm font-medium tracking-wider uppercase text-[#C8C2B8] hover:text-[#F5F2EB] underline underline-offset-4 decoration-[#C8C2B8]/40 hover:decoration-[#F5F2EB] transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                About & Credentials
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width Recruiter Proof Strip */}
      <section
        aria-label="Key Engineering Highlights"
        className="w-full bg-[#EBE7DE] dark:bg-[#191815] border-b border-[#D6D1C7] dark:border-[#2E2C28] transition-colors duration-300"
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#D6D1C7] dark:divide-[#2E2C28]">
            {RECRUITER_METRICS.map((metric, idx) => (
              <div
                key={metric.label}
                className={`py-7 md:py-8 ${
                  idx % 2 === 1 ? 'pl-6 lg:pl-8' : 'pr-6 lg:pr-8'
                } ${idx > 0 ? 'lg:pl-8' : 'lg:pl-0'}`}
              >
                <p className="font-mono tabular-nums text-2xl md:text-3xl font-medium text-[#2C2A26] dark:text-[#EDE8DF] tracking-tight mb-1.5">
                  {metric.value}
                </p>
                <p className="text-sm font-medium text-[#2C2A26] dark:text-[#E8E4DA]">
                  {metric.label}
                </p>
                <p className="text-xs text-[#5D5A53] dark:text-[#9C968E] mt-1">
                  {metric.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;