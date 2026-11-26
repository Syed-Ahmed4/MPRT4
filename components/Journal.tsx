/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState } from 'react';
import { JOURNAL_ARTICLES } from '../constants';
import { JournalArticle } from '../types';

interface JournalProps {
  onArticleClick: (article: JournalArticle) => void;
}

const Journal: React.FC<JournalProps> = ({ onArticleClick }) => {
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});

  return (
    <section
      id="journal"
      className="bg-[#F5F2EB] dark:bg-[#141311] py-20 md:py-28 px-6 md:px-16 transition-colors duration-300"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-16 pb-8 border-b border-[#D6D1C7] dark:border-[#2E2C28]">
          <div>
            <span className="block text-xs font-medium uppercase tracking-[0.18em] text-[#5D5A53] dark:text-[#9C968E] mb-3">
              Engineering Notes
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-normal text-[#2C2A26] dark:text-[#E8E4DA]">
              The Journal
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {JOURNAL_ARTICLES.map((article) => (
            <article
              key={article.id}
              className="group cursor-pointer flex flex-col text-left"
              onClick={() => onArticleClick(article)}
            >
              <div className="w-full aspect-[4/3] overflow-hidden mb-6 bg-[#EBE7DE] dark:bg-[#1C1B18] border border-[#D6D1C7]/60 dark:border-[#2E2C28]">
                {!failedImages[article.id] ? (
                  <img
                    src={article.image}
                    alt={article.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [article.id]: true }))
                    }
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-6 text-center">
                    <span className="font-serif text-lg text-[#2C2A26] dark:text-[#E8E4DA]">
                      {article.date}
                    </span>
                  </div>
                )}
              </div>
              <div className="flex flex-col flex-1 text-left">
                <span className="text-xs font-medium tracking-wider uppercase text-[#7A746C] dark:text-[#8C867C] mb-2.5">
                  {article.date}
                </span>
                <h3 className="text-2xl font-serif font-normal text-[#2C2A26] dark:text-[#EDE8DF] mb-3 leading-snug group-hover:underline decoration-1 underline-offset-4 [text-wrap:balance]">
                  {article.title}
                </h3>
                <p className="text-sm text-[#5D5A53] dark:text-[#9E988F] font-light leading-relaxed">
                  {article.excerpt}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Journal;