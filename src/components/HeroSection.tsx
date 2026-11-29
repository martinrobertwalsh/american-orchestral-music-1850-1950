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
      {/* Symphony Hall, Boston Historic Hero Photo (1011:300 panoramic matching original Queen's Hall framing) */}
      <section className="relative w-full aspect-[1011/300] min-h-[260px] max-h-[440px] flex items-center justify-center overflow-hidden bg-[#141210]">
        {/* Background Symphony Hall Photo */}
        <div className="absolute inset-0">
          <img
            src={`${import.meta.env.BASE_URL}assets/aistudio/symphony_hall_banner.webp?v=1`}
            alt="Symphony Hall, Boston (1900) — Panoramic interior showing the balconies, concert organ, and full orchestra stage"
            className="w-full h-full object-cover object-center filter brightness-105 contrast-105"
            referrerPolicy="no-referrer"
          />
          {/* Subtle scrim to preserve text legibility without hiding the bright hall */}
          <div className="absolute inset-0 bg-gradient-to-b from-stone-950/20 via-stone-950/10 to-stone-950/30" />
        </div>

        {/* Top-Left U.S.A. Flag */}
        <div
          className="absolute top-2.5 left-4 sm:top-4 sm:left-6 z-20 select-none"
          title="United States of America"
        >
          <svg
            viewBox="0 0 247 130"
            className="w-11 sm:w-14 md:w-16 h-auto rounded-[2px] ring-1 ring-white/30 shadow-md block"
            role="img"
            aria-label="Flag of the United States of America"
          >
            <defs>
              <polygon
                id="banner-us-star"
                points="0,-4 0.9,-1.24 3.8,-1.24 1.46,0.47 2.35,3.24 0,1.53 -2.35,3.24 -1.46,0.47 -3.8,-1.24 -0.9,-1.24"
                fill="#FFFFFF"
              />
            </defs>
            <rect width="247" height="130" fill="#B22234" />
            <g fill="#FFFFFF">
              <rect y="10" width="247" height="10" />
              <rect y="30" width="247" height="10" />
              <rect y="50" width="247" height="10" />
              <rect y="70" width="247" height="10" />
              <rect y="90" width="247" height="10" />
              <rect y="110" width="247" height="10" />
            </g>
            <rect width="98.8" height="70" fill="#3C3B6E" />
            <g>
              {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((row) => {
                const isSixRow = row % 2 === 0;
                const count = isSixRow ? 6 : 5;
                const y = 7 * (row + 1);
                return Array.from({ length: count }, (_, col) => {
                  const x = (98.8 / 12) * ((isSixRow ? 1 : 2) + 2 * col);
                  return (
                    <use
                      key={`${row}-${col}`}
                      href="#banner-us-star"
                      x={x}
                      y={y}
                    />
                  );
                });
              })}
            </g>
          </svg>
        </div>

        {/* Top-Right Symphony Hall Lettering */}
        <div className="absolute top-2.5 right-4 sm:top-4 sm:right-6 z-20 text-right select-none">
          <span className="font-serif text-xs sm:text-sm md:text-base font-bold tracking-widest text-amber-200 uppercase block drop-shadow-md">
            Symphony Hall
          </span>
          <span className="font-mono text-[10px] sm:text-xs text-stone-200 tracking-wider block drop-shadow-sm mt-0.5">
            Boston · Opened 1900
          </span>
        </div>

        {/* Centred Title & Subtitle directly over Symphony Hall */}
        <div className="relative z-10 max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-4 sm:py-6 text-center">
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.08] drop-shadow-2xl mb-2 sm:mb-3">
            Forgotten Composers
          </h1>

          <h2 className="font-serif text-lg sm:text-2xl md:text-3xl lg:text-3xl text-amber-300 font-normal italic tracking-wide drop-shadow-lg">
            Orchestral Music in the U.S.A. 1850–1950
          </h2>

          {/* Arrival Notification Popup just under the subtitle */}
          {showArrivalPopup && (
            <div className="relative w-full">
              <div
                className={`absolute inset-x-0 top-3 sm:top-4 z-30 flex justify-center px-4 transition-all duration-[3000ms] ease-out ${
                  isArrivalFading ? 'opacity-0 scale-98 pointer-events-none' : 'opacity-100 scale-100'
                }`}
                role="status"
                aria-live="polite"
              >
                <div
                  onClick={onDismissArrival}
                  className="bg-[#FAF8F5]/95 border-2 border-amber-900/75 rounded-lg px-5 py-2.5 sm:px-8 sm:py-3.5 shadow-2xl text-center max-w-md cursor-pointer"
                >
                  <p className="font-serif text-sm sm:text-lg font-bold tracking-widest uppercase text-amber-900">
                    NEW ADDITIONS TO THE ARCHIVE
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Buttons Directly Under Image: HOME · MENU (WELCOME, ARCHIVE, FORTHCOMING, CONTACT) - Sticky at top of page while scrolling */}
      <nav className="w-full bg-[#FAF8F5]/95 backdrop-blur-md border-y border-stone-300 py-2 sm:py-2.5 px-4 sticky top-0 z-50 shadow-md">
        <div className="relative max-w-4xl mx-auto flex items-center justify-center gap-3 sm:gap-5">
          <button
            onClick={() => {
              setIsMenuOpen(false);
              onTabChange('home');
            }}
            className={`min-h-[32px] px-6 sm:px-8 py-1 rounded font-serif text-sm sm:text-base leading-tight font-bold tracking-widest uppercase transition-all cursor-pointer ${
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
              className={`min-h-[32px] px-6 sm:px-8 py-1 rounded font-serif text-sm sm:text-base leading-tight font-bold tracking-widest uppercase transition-all cursor-pointer inline-flex items-center gap-2 ${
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
