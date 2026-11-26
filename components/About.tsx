/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import {
  CONTACT_EMAIL,
  GITHUB_PLACEHOLDER_URL,
  LINKEDIN_URL,
  PHONE_NUMBER,
} from '../constants';

const About: React.FC = () => {
  return (
    <section
      id="about"
      className="bg-[#EBE7DE] dark:bg-[#181715] transition-colors duration-300 border-t border-[#D6D1C7] dark:border-[#2E2C28]"
    >
      {/* Introduction / Story */}
      <div className="py-20 md:py-28 px-6 md:px-16 max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-5">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#5D5A53] dark:text-[#9C968E] mb-4">
            About & Philosophy
          </p>
          <h2 className="text-4xl md:text-5xl font-serif font-normal text-[#2C2A26] dark:text-[#E8E4DA] leading-tight [text-wrap:balance]">
            Engineering software where{' '}
            <span className="italic text-[#5D5A53] dark:text-[#A8A29E]">
              AI meets deterministic rigor.
            </span>
          </h2>
        </div>

        <div className="lg:col-span-7 max-w-2xl">
          <p className="text-lg md:text-xl text-[#2C2A26] dark:text-[#DED9CE] font-light leading-relaxed mb-6">
            I am a second-year Computer Science Engineering student at Deccan College of Engineering & Technology in Hyderabad, building across full-stack agentic AI systems, privacy-first edge ML, and scientific computing.
          </p>
          <p className="text-base md:text-lg text-[#5D5A53] dark:text-[#ABA59B] font-light leading-relaxed mb-10">
            Whether designing human-approved travel workflows in NUVORA, hardening zero-raw-PII Firestore rules for vernacular compliance in KagazSetu AI, running offline OCR in SevaLens, or managing raw pointers in C, I care about understanding how systems behave underneath the abstraction. I am actively seeking Software Engineering, AI Systems, and Research internships for 2026.
          </p>

          {/* Focus Areas - Clean Hairline Grid (No Thick Left Borders or Dots) */}
          <div className="mb-12 py-6 border-y border-[#D6D1C7] dark:border-[#2E2C28]">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2C2A26] dark:text-[#E8E4DA] mb-5">
              Primary Focus Areas
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-8 text-sm text-[#5D5A53] dark:text-[#D5CFC4]">
              <p>01. Agentic & Human-in-the-Loop AI</p>
              <p>02. On-Device ML & Privacy Systems</p>
              <p>03. Scientific Computing & Numerical Methods</p>
              <p>04. Systems Programming & Core DSA (C)</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2C2A26] dark:text-[#E8E4DA] mb-4">
                Education
              </h3>
              <p className="text-[#2C2A26] dark:text-[#E8E4DA] font-medium text-lg font-serif mb-1">
                B.E. in Computer Science & Eng.
              </p>
              <p className="text-[#5D5A53] dark:text-[#9C968E] text-sm mb-2">
                Deccan College of Eng. & Tech, Hyderabad
              </p>
              <p className="text-[#2C2A26] dark:text-[#DED9CE] font-mono tabular-nums text-xs">
                CGPA: 7.95 / 10
              </p>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2C2A26] dark:text-[#E8E4DA] mb-4">
                Direct Links
              </h3>
              <ul className="space-y-2.5 text-sm text-[#5D5A53] dark:text-[#B5B0A4]">
                <li className="flex gap-3 items-baseline">
                  <span className="w-16 font-semibold text-[#7A746C] dark:text-[#8C867C] text-xs uppercase tracking-wider shrink-0">
                    Email
                  </span>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="hover:text-[#2C2A26] dark:hover:text-[#E8E4DA] transition-colors underline-offset-4 hover:underline"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </li>
                <li className="flex gap-3 items-baseline">
                  <span className="w-16 font-semibold text-[#7A746C] dark:text-[#8C867C] text-xs uppercase tracking-wider shrink-0">
                    Phone
                  </span>
                  <span className="font-mono tabular-nums">{PHONE_NUMBER}</span>
                </li>
                <li className="flex gap-3 items-baseline">
                  <span className="w-16 font-semibold text-[#7A746C] dark:text-[#8C867C] text-xs uppercase tracking-wider shrink-0">
                    GitHub
                  </span>
                  <a
                    href={GITHUB_PLACEHOLDER_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#2C2A26] dark:hover:text-[#E8E4DA] transition-colors underline-offset-4 hover:underline"
                  >
                    github.com/Syed-Ahmed4
                  </a>
                </li>
                <li className="flex gap-3 items-baseline">
                  <span className="w-16 font-semibold text-[#7A746C] dark:text-[#8C867C] text-xs uppercase tracking-wider shrink-0">
                    LinkedIn
                  </span>
                  <a
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#2C2A26] dark:hover:text-[#E8E4DA] transition-colors underline-offset-4 hover:underline"
                  >
                    linkedin.com/in/syed-ahmed4
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Technical Arsenal & Engineering Domains */}
      <div className="grid grid-cols-1 lg:grid-cols-2 border-t border-[#D6D1C7] dark:border-[#2E2C28]">
        <div className="order-2 lg:order-1 bg-[#2C2A26] dark:bg-[#100F0E] p-8 md:p-14 lg:p-20 text-[#F5F2EB] dark:text-[#E8E4DA]">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A8A29E] dark:text-[#8C867C] mb-4 block">
            Technical Arsenal
          </span>
          <h3 className="text-3xl md:text-4xl font-serif font-normal mb-10 text-[#F5F2EB] dark:text-[#E8E4DA] leading-tight">
            Languages & Stack
          </h3>
          <ul className="space-y-5 font-light text-[#C8C2B8] dark:text-[#A8A29E] text-sm md:text-base">
            <li className="flex items-center gap-4">
              <span className="w-28 text-white font-medium shrink-0">TypeScript</span>
              <span className="h-px bg-[#A8A29E]/30 flex-1" />
              <span className="text-right">React 19, Express, Gemini SDK</span>
            </li>
            <li className="flex items-center gap-4">
              <span className="w-28 text-white font-medium shrink-0">Python</span>
              <span className="h-px bg-[#A8A29E]/30 flex-1" />
              <span className="text-right">NumPy, SciPy, Streamlit, EasyOCR</span>
            </li>
            <li className="flex items-center gap-4">
              <span className="w-28 text-white font-medium shrink-0">Firebase</span>
              <span className="h-px bg-[#A8A29E]/30 flex-1" />
              <span className="text-right">Firestore Security Rules, Auth</span>
            </li>
            <li className="flex items-center gap-4">
              <span className="w-28 text-white font-medium shrink-0">ONNX / QNN</span>
              <span className="h-px bg-[#A8A29E]/30 flex-1" />
              <span className="text-right">Snapdragon Hexagon NPU Target</span>
            </li>
            <li className="flex items-center gap-4">
              <span className="w-28 text-white font-medium shrink-0">C & Java</span>
              <span className="h-px bg-[#A8A29E]/30 flex-1" />
              <span className="text-right">Memory Layout, Pointers, DSA</span>
            </li>
            <li className="flex items-center gap-4">
              <span className="w-28 text-white font-medium shrink-0">MATLAB</span>
              <span className="h-px bg-[#A8A29E]/30 flex-1" />
              <span className="text-right">Numerical Convergence Analysis</span>
            </li>
          </ul>
        </div>

        <div className="order-1 lg:order-2 flex flex-col justify-center p-8 md:p-14 lg:p-20 bg-[#E2DDD3] dark:bg-[#1C1B18]">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5D5A53] dark:text-[#9C968E] mb-4">
            Capabilities
          </span>
          <h3 className="text-3xl md:text-4xl font-serif font-normal mb-10 text-[#2C2A26] dark:text-[#E8E4DA] leading-tight">
            Engineering Domains
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div>
              <h4 className="font-medium text-[#2C2A26] dark:text-[#E8E4DA] mb-2">
                Agentic AI & Orchestration
              </h4>
              <p className="text-sm text-[#5D5A53] dark:text-[#ABA59B] leading-relaxed">
                Multi-step planning, deterministic budget validation, approval gates, and B2B workflow tooling (NUVORA).
              </p>
            </div>
            <div>
              <h4 className="font-medium text-[#2C2A26] dark:text-[#E8E4DA] mb-2">
                Document & Compliance AI
              </h4>
              <p className="text-sm text-[#5D5A53] dark:text-[#ABA59B] leading-relaxed">
                Vernacular OCR, client-side PDF parsing, zero-raw-PII Firestore rules, and offline NPU workflows (KagazSetu AI, SevaLens).
              </p>
            </div>
            <div>
              <h4 className="font-medium text-[#2C2A26] dark:text-[#E8E4DA] mb-2">
                Scientific Computing
              </h4>
              <p className="text-sm text-[#5D5A53] dark:text-[#ABA59B] leading-relaxed">
                Newton-Raphson, Euler ODE, Simpson quadrature, error convergence analysis, and corporate financial modeling.
              </p>
            </div>
            <div>
              <h4 className="font-medium text-[#2C2A26] dark:text-[#E8E4DA] mb-2">
                Systems Foundations
              </h4>
              <p className="text-sm text-[#5D5A53] dark:text-[#ABA59B] leading-relaxed">
                Heap lifecycle discipline, pointer arithmetic, custom data structures, and algorithmic time-space analysis.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;