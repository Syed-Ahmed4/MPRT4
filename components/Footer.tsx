/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React, { useState } from 'react';
import { LINKEDIN_URL, GITHUB_PLACEHOLDER_URL } from '../constants';

interface FooterProps {
  onLinkClick: (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onLinkClick }) => {
  return (
    <footer className="bg-[#EBE7DE] dark:bg-[#1A1916] pt-16 md:pt-24 pb-12 px-6 md:px-16 text-[#5D5A53] dark:text-[#9C968E] border-t border-[#D6D1C7] dark:border-[#2E2C28] transition-colors duration-300">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
        
        <div className="md:col-span-4">
          <h4 className="text-2xl font-serif text-[#2C2A26] dark:text-[#E8E4DA] mb-6">Syed Ahmed</h4>
          <p className="max-w-xs font-light leading-relaxed text-sm">
            Computer Science Engineer focused on Agentic AI Systems, On-Device ML, and Scientific Computing.
            <br/>Hyderabad, India.
          </p>
        </div>

        <div className="md:col-span-2">
          <h4 className="font-semibold text-[#2C2A26] dark:text-[#E8E4DA] mb-6 tracking-[0.18em] text-xs uppercase">Portfolio</h4>
          <ul className="space-y-3.5 font-light text-sm">
            <li><a href="#products" onClick={(e) => onLinkClick(e, 'products')} className="hover:text-[#2C2A26] dark:hover:text-[#E8E4DA] transition-colors underline-offset-4 hover:underline">All Projects</a></li>
            <li><a href="#about" onClick={(e) => onLinkClick(e, 'about')} className="hover:text-[#2C2A26] dark:hover:text-[#E8E4DA] transition-colors underline-offset-4 hover:underline">About</a></li>
            <li><a href="#journal" onClick={(e) => onLinkClick(e, 'journal')} className="hover:text-[#2C2A26] dark:hover:text-[#E8E4DA] transition-colors underline-offset-4 hover:underline">Journal</a></li>
            <li><a href="#contact" onClick={(e) => onLinkClick(e, 'contact')} className="hover:text-[#2C2A26] dark:hover:text-[#E8E4DA] transition-colors underline-offset-4 hover:underline">Contact</a></li>
          </ul>
        </div>
        
        <div className="md:col-span-2">
          <h4 className="font-semibold text-[#2C2A26] dark:text-[#E8E4DA] mb-6 tracking-[0.18em] text-xs uppercase">Connect</h4>
          <ul className="space-y-3.5 font-light text-sm">
            <li><a href={GITHUB_PLACEHOLDER_URL} target="_blank" rel="noopener noreferrer" className="hover:text-[#2C2A26] dark:hover:text-[#E8E4DA] transition-colors underline-offset-4 hover:underline">GitHub</a></li>
            <li><a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="hover:text-[#2C2A26] dark:hover:text-[#E8E4DA] transition-colors underline-offset-4 hover:underline">LinkedIn</a></li>
            <li><a href="https://nuvora-agentic-travel-intelligence-orchestration.ai.studio/" target="_blank" rel="noopener noreferrer" className="hover:text-[#2C2A26] dark:hover:text-[#E8E4DA] transition-colors underline-offset-4 hover:underline">NUVORA Live</a></li>
            <li><a href="#contact" onClick={(e) => onLinkClick(e, 'contact')} className="hover:text-[#2C2A26] dark:hover:text-[#E8E4DA] transition-colors underline-offset-4 hover:underline">Send Message</a></li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <h4 className="font-semibold text-[#2C2A26] dark:text-[#E8E4DA] mb-6 tracking-[0.18em] text-xs uppercase">Availability</h4>
          <div className="flex flex-col gap-3">
             <p className="text-sm font-medium text-[#2C2A26] dark:text-[#E8E4DA]">
               Open for 2026 Software, AI & Research Internships
             </p>
             <p className="text-sm font-light leading-relaxed">
                 Currently expanding NUVORA agentic workflows, KagazSetu AI compliance security, and SevaLens on-device NPU tooling.
             </p>
          </div>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto mt-16 pt-8 border-t border-[#D6D1C7] dark:border-[#2E2C28] flex flex-col md:flex-row justify-between items-center text-xs tracking-wider text-[#6E6A61] dark:text-[#8C867C]">
        <p>© 2026 Syed Ahmed. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
