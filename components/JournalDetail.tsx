/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState } from 'react';
import { JournalArticle } from '../types';

interface JournalDetailProps {
  article: JournalArticle;
  onBack: () => void;
}

const JournalDetail: React.FC<JournalDetailProps> = ({ article, onBack }) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="min-h-screen bg-[#F5F2EB] dark:bg-[#141311] animate-fade-in-up transition-colors duration-300">
      <div className="w-full h-[46vh] md:h-[54vh] relative overflow-hidden bg-[#1C1B18]">
        {!imgFailed && (
          <img
            src={article.image}
            alt={article.title}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#141311]/70 via-[#141311]/25 to-transparent" />
      </div>

      <div className="max-w-3xl mx-auto px-6 md:px-12 -mt-28 relative z-10 pb-28">
        <div className="bg-[#F5F2EB] dark:bg-[#1A1916] p-8 md:p-14 border border-[#D6D1C7] dark:border-[#2E2C28] transition-colors duration-300">
          <div className="flex justify-between items-center mb-10 border-b border-[#D6D1C7] dark:border-[#2E2C28] pb-6">
            <button
              type="button"
              onClick={onBack}
              className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#5D5A53] dark:text-[#9C968E] hover:text-[#2C2A26] dark:hover:text-[#E8E4DA] transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 group-hover:-translate-x-1 transition-transform">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
              </svg>
              <span>Back to Journal</span>
            </button>
            <span className="text-xs font-medium uppercase tracking-widest text-[#7A746C] dark:text-[#8C867C]">
              {article.date}
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-serif font-normal text-[#2C2A26] dark:text-[#E8E4DA] mb-10 leading-tight text-center [text-wrap:balance]">
            {article.title}
          </h1>

          <div className="prose prose-stone dark:prose-invert prose-lg mx-auto font-light leading-loose text-[#5D5A53] dark:text-[#B5B0A4]">
            {article.content}
          </div>

          <div className="mt-14 pt-10 border-t border-[#D6D1C7] dark:border-[#2E2C28] flex justify-center">
            <span className="text-2xl font-serif italic text-[#2C2A26] dark:text-[#E8E4DA]">
              Syed Ahmed
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JournalDetail;
