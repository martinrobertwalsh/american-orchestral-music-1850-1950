import React, { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ARCHIVE_ARTICLES } from './ArchiveTab';
import { TO_FOLLOW_ARTICLES } from './ToFollowTab';

interface HeroSectionProps {
  activeTab: 'home' | 'welcome' | 'to-follow' | 'archive' | 'contact';
  onTabChange: (tab: 'home' | 'welcome' | 'to-follow' | 'archive' | 'contact') => void;
  onOpenWelcome: () => void;
  showArrivalPopup?: boolean;
  isArrivalFading?: boolean;
  onDismissArrival?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  activeTab,
  onTabChange,
  onOpenWelcome,
  showArrivalPopup = false,
  isArrivalFading = false,
  onDismissArrival,
}) => {
  const toFollowTotal = TO_FOLLOW_ARTICLES.length;
  const archiveTotal = ARCHIVE_ARTICLES.length;
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const isMenuTabActive =
    activeTab === 'archive' || activeTab === 'to-follow' || activeTab === 'contact';

  useEffect(() => {
    if (!isMenuOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMenuOpen]);

  const handleMenuTabSelect = (tab: 'archive' | 'to-follow' | 'contact') => {
    setIsMenuOpen(false);
    onTabChange(tab);
  };

  const handleMenuWelcome = () => {
    setIsMenuOpen(false);
    onOpenWelcome();
  };

  return (
    <>
      <section id="site-hero" className="relative w-full aspect-[2170/350] min-h-[6.5rem] sm:min-h-0 bg-[#FAF8F5]" style={{backgroundImage:`linear-gradient(rgba(250,248,245,.35),rgba(250,248,245,.35)),url(${import.meta.env.BASE_URL}header-paper-texture.png)`,backgroundRepeat:'repeat'}}> 
        <svg aria-label="USA flag" viewBox="0 0 2170 350" className="absolute inset-0 w-full h-full pointer-events-none" style={{filter:'drop-shadow(5px 8px 5px rgba(35,25,15,.62)) drop-shadow(2px 3px 2px rgba(35,25,15,.28))',transform:'scale(1.296)',transformOrigin:'top left',overflow:'visible',zIndex:55}}><defs><clipPath id="original-corner-flag"><path d="M9 9 H345 C337 18 320 10 310 18 C294 33 302 61 279 78 C260 94 243 95 226 119 C210 145 205 165 180 169 C155 175 143 161 126 179 C109 196 116 229 103 243 C86 261 57 270 36 280 C16 287 9 299 11 306 C14 316 29 322 33 313 L30 317 C13 329 9 315 9 305 Z"/></clipPath></defs><image href={import.meta.env.BASE_URL+'corner-flag.webp'} width="360" height="350" clipPath="url(#original-corner-flag)"/></svg>
        <div className="pointer-events-none absolute inset-y-0 left-[24.3%] right-[0.7%] text-center" style={{fontFamily:"'Cormorant Garamond', Georgia, serif"}}>
          <h1 style={{textShadow:"0 2px 3px rgba(35,25,15,.35), 0 5px 10px rgba(35,25,15,.18)"}} className="absolute inset-x-0 top-[18.4%] h-[38.8%] flex items-center justify-center text-[clamp(1rem,4.72vw,7rem)] font-bold leading-none text-[#171310] whitespace-nowrap">
            Forgotten Composers
          </h1>
          <p style={{fontFamily:"'Cormorant Garamond', Georgia, serif"}} className="absolute inset-x-0 top-[54.1%] h-[24.6%] flex items-center justify-center text-[clamp(0.65rem,2.64vw,3.5rem)] leading-none text-[#4C2919]">
            Orchestral Music in the U.S.A. 1850–1950
          </p>
        </div>
        {showArrivalPopup && (
          <div
            className={`pointer-events-none absolute inset-x-0 top-[calc(100%+3.5rem)] z-[60] flex justify-center px-4 transition-all duration-[3000ms] ease-out ${
              isArrivalFading ? 'opacity-0 scale-98' : 'opacity-100 scale-100'
            }`}
            role="status"
            aria-live="polite"
          >
            <div
              onClick={onDismissArrival}
              className={`bg-[#FAF8F5]/95 border-2 border-amber-900/75 rounded-lg px-5 py-2.5 sm:px-8 sm:py-3.5 shadow-2xl text-center max-w-md cursor-pointer ${
                isArrivalFading ? '' : 'pointer-events-auto'
              }`}
            >
              <p className="font-serif text-sm sm:text-lg font-bold tracking-widest uppercase text-amber-900">
                NEW ADDITIONS TO THE ARCHIVE
              </p>
            </div>
          </div>
        )}
      </section>

      {/* Buttons Directly Under Image: HOME · MENU (WELCOME, ARCHIVE, FORTHCOMING, CONTACT) - Sticky at top of page while scrolling */}
      <nav className="w-full bg-[#FAF8F5]/95 backdrop-blur-md border-y border-stone-300 py-2 sm:py-2.5 px-4 sticky top-0 z-50 shadow-md">
        <div className="relative max-w-4xl mx-auto flex items-center justify-center gap-2 sm:gap-5">
          <button type="button" onClick={()=>window.location.assign('/orchestral-music-1850-1950/')} className="min-h-[32px] w-[6.5rem] sm:w-[7rem] px-1 py-1 rounded font-serif text-xs sm:text-sm leading-tight font-bold tracking-wider uppercase transition-colors cursor-pointer inline-flex items-center justify-center whitespace-nowrap bg-white text-stone-700 hover:text-amber-800 border border-stone-300 shadow-[0_6px_14px_-2px_rgba(28,25,23,0.26)] focus-visible:outline-2 focus-visible:outline-amber-800">MAIN INDEX</button>
        <button
            onClick={() => {
              setIsMenuOpen(false);
              onTabChange('home');
            }}
            className={`min-h-[32px] w-[6.5rem] sm:w-[7rem] px-1 py-1 rounded font-serif text-xs sm:text-sm leading-tight font-bold tracking-wider uppercase transition-all cursor-pointer ${
              activeTab === 'home'
                ? 'bg-stone-900 text-stone-50 hover:text-amber-300 shadow-[0_7px_16px_-2px_rgba(28,25,23,0.52),0_3px_8px_-1px_rgba(28,25,23,0.34)] border border-stone-900 ring-1 ring-stone-900/30'
                : 'bg-white text-stone-700 hover:text-amber-800 border border-stone-300 shadow-[0_6px_14px_-2px_rgba(28,25,23,0.40),0_3px_6px_-1px_rgba(28,25,23,0.26)] hover:shadow-[0_8px_18px_-2px_rgba(28,25,23,0.48),0_4px_8px_-1px_rgba(28,25,23,0.32)]'
            }`}
          >
            HOME
          </button>
          


          <div ref={menuRef}>
            <button
              type="button"
              onClick={() => setIsMenuOpen((open) => !open)}
              aria-expanded={isMenuOpen}
              aria-haspopup="menu"
              className={`min-h-[32px] w-[6.5rem] sm:w-[7rem] px-1 py-1 rounded font-serif text-xs sm:text-sm leading-tight font-bold tracking-wider uppercase transition-all cursor-pointer inline-flex items-center justify-center gap-2 ${
                isMenuOpen || isMenuTabActive
                  ? 'bg-stone-900 text-stone-50 hover:text-amber-300 shadow-[0_7px_16px_-2px_rgba(28,25,23,0.52),0_3px_8px_-1px_rgba(28,25,23,0.34)] border border-stone-900 ring-1 ring-stone-900/30'
                  : 'bg-white text-stone-700 hover:text-amber-800 border border-stone-300 shadow-[0_6px_14px_-2px_rgba(28,25,23,0.40),0_3px_6px_-1px_rgba(28,25,23,0.26)] hover:shadow-[0_8px_18px_-2px_rgba(28,25,23,0.48),0_4px_8px_-1px_rgba(28,25,23,0.32)]'
              }`}
            >
              {isMenuOpen ? (
                <X className="w-4 h-4 shrink-0" aria-hidden="true" />
              ) : (
                <Menu className="w-4 h-4 shrink-0" aria-hidden="true" />
              )}
              <span>MENU</span>
            </button>

            {isMenuOpen && (
              <div
                role="menu"
                aria-label="Site sections"
                className="absolute left-1/2 -translate-x-1/2 top-full mt-4 z-50 w-max min-w-[285px] sm:min-w-[325px] max-w-[calc(100vw-2rem)] bg-[#FAF8F5] border border-stone-300 rounded-lg p-3.5 shadow-[0_16px_34px_-6px_rgba(28,25,23,0.34),0_6px_14px_-2px_rgba(28,25,23,0.2)] flex flex-col gap-2.5"
              >
                <button
                  type="button"
                  role="menuitem"
                  onClick={handleMenuWelcome}
                  className="w-full min-h-[42px] px-4 py-2.5 rounded font-serif text-sm sm:text-base font-bold tracking-widest uppercase transition-colors cursor-pointer text-left bg-white text-stone-700 hover:text-amber-800 border border-stone-300 shadow-[0_4px_10px_-2px_rgba(28,25,23,0.28)]"
                >
                  WELCOME
                </button>

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => handleMenuTabSelect('archive')}
                  className={`group relative w-full min-h-[42px] pl-4 pr-8 py-2.5 rounded font-serif text-sm sm:text-base font-bold tracking-widest uppercase transition-colors cursor-pointer text-left whitespace-nowrap ${
                    activeTab === 'archive'
                      ? 'bg-stone-900 text-stone-50 hover:text-amber-300 shadow-[0_5px_12px_-2px_rgba(28,25,23,0.45)] border border-stone-900'
                      : 'bg-white text-stone-700 hover:text-amber-800 border border-stone-300 shadow-[0_4px_10px_-2px_rgba(28,25,23,0.28)]'
                  }`}
                >
                  <span>
                    ARCHIVE{' '}
                    <span
                      className={`normal-case font-normal tracking-normal transition-colors ${
                        activeTab === 'archive'
                          ? 'text-stone-300 group-hover:text-amber-300'
                          : 'text-stone-500 group-hover:text-amber-800'
                      }`}
                    >
                      – all complete works
                    </span>
                  </span>
                  <span
                    className={`absolute bottom-1.5 right-2.5 text-xs sm:text-sm font-mono font-bold leading-none pointer-events-none transition-colors ${
                      activeTab === 'archive'
                        ? 'text-amber-400 group-hover:text-amber-300'
                        : 'text-amber-900 group-hover:text-amber-800'
                    }`}
                  >
                    {archiveTotal}
                  </span>
                </button>

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => handleMenuTabSelect('to-follow')}
                  className={`group relative w-full min-h-[42px] pl-4 pr-8 py-2.5 rounded font-serif text-sm sm:text-base font-bold tracking-widest uppercase transition-colors cursor-pointer text-left whitespace-nowrap ${
                    activeTab === 'to-follow'
                      ? 'bg-stone-900 text-stone-50 hover:text-amber-300 shadow-[0_5px_12px_-2px_rgba(28,25,23,0.45)] border border-stone-900'
                      : 'bg-white text-stone-700 hover:text-amber-800 border border-stone-300 shadow-[0_4px_10px_-2px_rgba(28,25,23,0.28)]'
                  }`}
                >
                  <span>
                    SAMPLES{' '}
                    <span
                      className={`normal-case font-normal tracking-normal transition-colors ${
                        activeTab === 'to-follow'
                          ? 'text-stone-300 group-hover:text-amber-300'
                          : 'text-stone-500 group-hover:text-amber-800'
                      }`}
                    >
                      &ndash; for future completion
                    </span>
                  </span>
                  <span
                    className={`absolute bottom-1.5 right-2.5 text-xs sm:text-sm font-mono font-bold leading-none pointer-events-none transition-colors ${
                      activeTab === 'to-follow'
                        ? 'text-amber-400 group-hover:text-amber-300'
                        : 'text-amber-900 group-hover:text-amber-800'
                    }`}
                  >
                    {toFollowTotal}
                  </span>
                </button>

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => handleMenuTabSelect('contact')}
                  className={`w-full min-h-[42px] px-4 py-2.5 rounded font-serif text-sm sm:text-base font-bold tracking-widest uppercase transition-colors cursor-pointer text-left ${
                    activeTab === 'contact'
                      ? 'bg-stone-900 text-stone-50 hover:text-amber-300 shadow-[0_5px_12px_-2px_rgba(28,25,23,0.45)] border border-stone-900'
                      : 'bg-white text-stone-700 hover:text-amber-800 border border-stone-300 shadow-[0_4px_10px_-2px_rgba(28,25,23,0.28)]'
                  }`}
                >
                  CONTACT
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>
    </>
  );
};
