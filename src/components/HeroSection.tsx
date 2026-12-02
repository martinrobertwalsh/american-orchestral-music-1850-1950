import {useComposerPage} from '../utils/useComposerPage';
import {CountryMenuLinks} from './CountryMenuLinks';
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
  const isComposerPage=useComposerPage();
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
      <section id="site-hero" className="relative w-full aspect-[2170/250] min-h-[5rem] sm:min-h-0 bg-[#FAF8F5]">
        <div className="pointer-events-none absolute inset-y-0 left-[0.7%] right-[0.7%] text-center" style={{fontFamily:"'Cormorant Garamond', Georgia, serif"}}>
          <h1 style={{textShadow:"0 2px 3px rgba(35,25,15,.35), 0 5px 10px rgba(35,25,15,.18)"}} className="absolute inset-x-0 top-[10%] h-[45%] flex items-center justify-center text-[clamp(1rem,4.1vw,6rem)] font-bold leading-none text-[#171310] whitespace-nowrap">
            America 1850–1950
          </h1>
          <p style={{fontFamily:"'Cormorant Garamond', Georgia, serif"}} className="absolute inset-x-0 top-[55%] h-[30%] flex items-center justify-center text-[clamp(0.65rem,2.64vw,3.5rem)] leading-none text-[#4C2919]">
            Forgotten orchestral music
          </p>
        </div>
      </section>

      {/* Buttons Directly Under Image: HOME · MENU (WELCOME, FULL WORKS, FORTHCOMING, CONTACT) - Sticky at top of page while scrolling */}
      <nav className="w-full bg-[#FAF8F5]/95 backdrop-blur-md border-y border-stone-300 py-2 sm:py-2.5 px-4 sticky top-0 z-50 shadow-md">
        <div className="country-action-bar relative max-w-4xl mx-auto grid grid-cols-4 items-center gap-1 sm:gap-5">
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
            {isComposerPage ? 'BACK TO LIST' : 'HOME'}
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
                aria-label="Country websites"
                className="absolute left-1/2 -translate-x-1/2 top-full mt-4 z-50 w-[360px] sm:w-[460px] max-w-[calc(100vw-2rem)] bg-[#FAF8F5] border border-stone-300 rounded-lg p-4 sm:p-5 shadow-[0_16px_34px_-6px_rgba(28,25,23,0.34),0_6px_14px_-2px_rgba(28,25,23,0.2)] flex flex-col gap-2 max-h-[70dvh] overflow-y-auto"
              >
<CountryMenuLinks onSelect={()=>setIsMenuOpen(false)}/>
</div>
            )}
          </div>
        <button type="button" onClick={()=>{setIsMenuOpen(false);onTabChange('contact');}} className="min-h-[32px] w-[6.5rem] sm:w-[7rem] px-1 py-1 rounded font-serif text-xs sm:text-sm leading-tight font-bold tracking-wider uppercase transition-colors cursor-pointer bg-white text-stone-700 hover:text-amber-800 border border-stone-300 shadow-[0_6px_14px_-2px_rgba(28,25,23,0.26)] focus-visible:outline-2 focus-visible:outline-amber-800">CONTACT</button>
      </div>
      </nav>
    </>
  );
};
