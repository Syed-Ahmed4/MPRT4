/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React, { useState, useEffect } from 'react';
import { BRAND_NAME } from '../constants';

interface NavbarProps {
  onNavClick: (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => void;
  savedCount: number;
  onOpenShortlist: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ 
  onNavClick, 
  savedCount, 
  onOpenShortlist,
  theme,
  onToggleTheme
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    setMobileMenuOpen(false);
    onNavClick(e, targetId);
  };

  const handleShortlistClick = (e: React.MouseEvent) => {
      e.preventDefault();
      setMobileMenuOpen(false);
      onOpenShortlist();
  };

  const textColorClass = (scrolled || mobileMenuOpen) 
    ? 'text-[#2C2A26] dark:text-[#E8E4DA]' 
    : 'text-[#F5F2EB]';
  const bgColorClass = scrolled 
    ? 'bg-[#F5F2EB]/95 dark:bg-[#141311]/95 backdrop-blur-md shadow-sm border-b border-transparent dark:border-[#2A2824]' 
    : 'bg-transparent';

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-in-out py-4 ${bgColorClass} ${mobileMenuOpen ? 'bg-[#F5F2EB] dark:bg-[#141311]' : ''}`}
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-16 flex items-center justify-between gap-8">
          <a 
            href="#" 
            onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
                onNavClick(e, ''); 
            }}
            className={`text-2xl font-serif font-medium tracking-tight z-50 relative transition-colors duration-300 whitespace-nowrap shrink-0 ${textColorClass}`}
          >
            {BRAND_NAME}
          </a>
          
          <div className={`hidden md:flex items-center gap-8 lg:gap-10 text-xs font-semibold tracking-[0.14em] uppercase transition-colors duration-300 ${textColorClass}`}>
            <a href="#products" onClick={(e) => handleLinkClick(e, 'products')} className="hover:opacity-65 transition-opacity whitespace-nowrap shrink-0 underline-offset-4 hover:underline">
                Projects
            </a>
            <a href="#about" onClick={(e) => handleLinkClick(e, 'about')} className="hover:opacity-65 transition-opacity whitespace-nowrap shrink-0 underline-offset-4 hover:underline">
                About
            </a>
            <a href="#journal" onClick={(e) => handleLinkClick(e, 'journal')} className="hover:opacity-65 transition-opacity whitespace-nowrap shrink-0 underline-offset-4 hover:underline">
                Journal
            </a>
            <a href="#contact" onClick={(e) => handleLinkClick(e, 'contact')} className="hover:opacity-65 transition-opacity whitespace-nowrap shrink-0 underline-offset-4 hover:underline">
                Contact
            </a>
          </div>

          <div className={`flex items-center gap-4 sm:gap-5 z-50 relative transition-colors duration-300 shrink-0 ${textColorClass}`}>
            {/* Theme Toggle Button */}
            <button
              type="button"
              onClick={onToggleTheme}
              className="p-2 hover:opacity-70 transition-opacity focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {theme === 'dark' ? (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-amber-300">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
                </svg>
              )}
            </button>

            {/* Shortlist Button */}
            <button 
              type="button"
              onClick={handleShortlistClick}
              className="group flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] hover:opacity-65 transition-opacity whitespace-nowrap shrink-0 py-2"
              aria-label="View Saved Projects"
            >
              <span className="hidden sm:inline">Shortlist</span>
              {savedCount > 0 && (
                <span className="font-mono tabular-nums text-xs">({savedCount})</span>
              )}
              <svg xmlns="http://www.w3.org/2000/svg" fill={savedCount > 0 ? 'currentColor' : 'none'} viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0z" />
              </svg>
            </button>
            
            {/* Mobile Menu Button */}
            <button 
              type="button"
              className={`block md:hidden p-2 focus:outline-none transition-colors duration-300 ${textColorClass}`} 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 9h16.5m-16.5 6.75h16.5" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`fixed inset-0 bg-[#F5F2EB] dark:bg-[#141311] z-40 flex flex-col items-center justify-center transition-all duration-300 ease-in-out md:hidden ${mobileMenuOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full pointer-events-none'}`}>
           <div className="flex flex-col gap-8 text-center items-center">
              {[
                { label: 'Projects', target: 'products' },
                { label: 'About', target: 'about' },
                { label: 'Journal', target: 'journal' },
                { label: 'Contact', target: 'contact' },
              ].map((item) => (
                  <a 
                    key={item.label}
                    href={`#${item.target}`} 
                    onClick={(e) => handleLinkClick(e, item.target)} 
                    className="text-2xl font-serif text-[#2C2A26] dark:text-[#E8E4DA] hover:text-[#A8A29E] transition-colors"
                  >
                    {item.label}
                  </a>
              ))}
              
              {/* Mobile Theme Toggle */}
              <div className="pt-6 border-t border-[#D6D1C7] dark:border-[#2E2C28] w-48 flex justify-center">
                <button
                  type="button"
                  onClick={onToggleTheme}
                  className="flex items-center gap-3 px-4 py-2.5 border border-[#D6D1C7] dark:border-[#38352F] text-xs font-semibold uppercase tracking-widest text-[#2C2A26] dark:text-[#E8E4DA]"
                >
                  {theme === 'dark' ? (
                    <>
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-amber-300">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
                      </svg>
                      <span>Light Theme</span>
                    </>
                  ) : (
                    <>
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
                      </svg>
                      <span>Dark Theme</span>
                    </>
                  )}
                </button>
              </div>
           </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
