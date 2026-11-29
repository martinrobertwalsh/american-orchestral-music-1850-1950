import React, { useState, useEffect } from 'react';
import { ArrowLeft, ArrowUp, Volume2, ZoomIn, X } from 'lucide-react';
import { QuaversIcon } from './QuaversIcon';
import { FramedYouTubePlayer } from './FramedYouTubePlayer';
import { ScoreSnippetTrigger } from './ScoreSnippetTrigger';
import { useYouTubeWorkPlayer } from '../utils/youtubePlayer';

export interface EdnaFridaPietschPostProps {
  onBack?: () => void;
  isFeatured?: boolean;
}

const PIETSCH_SYMPHONY_SAMPLE_YT_VIDEO_ID = 'wRZSXh4h2kg';

export const EdnaFridaPietschPost: React.FC<EdnaFridaPietschPostProps> = ({
  onBack,
  isFeatured = false,
}) => {
  const [activeImageModal, setActiveImageModal] = useState<string | null>(null);
  const symphonySamplePlayer = useYouTubeWorkPlayer(PIETSCH_SYMPHONY_SAMPLE_YT_VIDEO_ID);

  const portraitSrc = `${import.meta.env.BASE_URL}assets/aistudio/pietsch_portrait.webp?v=1`;
  const scoreSnippetSrc = `${import.meta.env.BASE_URL}assets/aistudio/snippet_99c66a3e.jpg`;

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    if (!activeImageModal) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveImageModal(null);
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeImageModal]);

  return (
    <article
      id="edna-frida-pietsch-post"
      className="w-full bg-[#FAF8F5] text-stone-900 py-12 px-4 sm:px-6 lg:px-8 selection:bg-amber-200 selection:text-stone-900"
    >
      <div className="max-w-4xl mx-auto">
        {isFeatured && (
          <div className="flex items-center justify-between mb-3">
            <span className="font-mono text-xs sm:text-sm font-semibold tracking-widest text-stone-600 uppercase">
              FEATURED POST
            </span>
          </div>
        )}

        {onBack && !isFeatured && (
          <div className="mb-6">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-stone-100 text-stone-800 border border-stone-300 rounded font-serif text-sm font-semibold transition-colors cursor-pointer shadow-2xs group"
            >
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1 text-amber-900" />
              <span>Back to Samples Cards</span>
            </button>
          </div>
        )}

        {/* Post Title */}
        <header className="text-center mb-8 pb-6 border-b border-stone-200">
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stone-900 mb-3">
            Edna Frida Pietsch (1894&ndash;1982)
          </h1>
        </header>

        {/* Portrait Frame on Left & Compact Audio Realisation Selector + Opening Paragraph on Right */}
        <div className="mt-8 mb-4 flex flex-col sm:flex-row gap-6 sm:gap-8 items-center sm:items-start">
          <figure className="w-40 sm:w-44 md:w-48 shrink-0 mx-auto sm:mx-0 p-2.5 bg-white border-2 border-stone-300 rounded shadow-md text-center">
            <div
              className="overflow-hidden rounded border border-stone-300 bg-stone-100 aspect-3/4 cursor-pointer group relative"
              onClick={() => setActiveImageModal(portraitSrc)}
              title="Click to enlarge Edna Frida Pietsch portrait"
            >
              <img
                src={portraitSrc}
                alt="Edna Frida Pietsch (1894–1982) — American composer, pianist and teacher"
                className="w-full h-full object-cover object-top filter grayscale contrast-105 group-hover:scale-102 transition-transform duration-200"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-stone-950/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="bg-stone-900/90 text-white text-xs px-2.5 py-1 rounded-full flex items-center gap-1 font-sans">
                  <ZoomIn className="w-3.5 h-3.5" /> Enlarge
                </span>
              </div>
            </div>
            <figcaption className="mt-2.5 font-serif font-bold text-stone-900 text-sm sm:text-base tracking-wide">
              Edna Frida Pietsch
            </figcaption>
          </figure>

          <div className="flex-1 min-w-0 w-full flex flex-col gap-5">
            {/* Audio Realisation Work-Page Selector */}
            <div id="pietsch-audio-selector" className="w-full sm:w-3/4 scroll-mt-24">
              <div className="w-full bg-white border border-stone-300 rounded-lg px-3.5 py-2.5 sm:px-4 sm:py-3 shadow-2xs text-left">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-serif text-base sm:text-lg font-bold tracking-wider text-amber-900 uppercase">
                    Audio Realisation
                  </span>
                  <QuaversIcon ascending className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
                </div>

                <button
                  type="button"
                  onClick={() => scrollToSection('pietsch-symphony-a-youtube-player-container')}
                  className="w-full flex items-center justify-between gap-2 px-3 py-2 bg-[#FAF8F5] hover:bg-amber-50/70 border border-stone-300 hover:border-amber-800/60 rounded-md text-left transition-colors cursor-pointer group"
                >
                  <div className="min-w-0 font-serif text-sm sm:text-base font-bold text-stone-900 group-hover:text-amber-950 leading-snug">
                    Symphony in A major <span className="font-normal text-stone-600">(Sample)</span>
                  </div>
                  <Volume2 className="w-4 h-4 text-amber-900 shrink-0 transition-transform group-hover:scale-110" />
                </button>
              </div>
            </div>

            <p className="font-serif text-stone-800 text-lg sm:text-xl leading-relaxed text-left first-letter:text-5xl first-letter:font-bold first-letter:text-stone-900 first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none">
              Edna Frida Pietsch (1894&ndash;1982) was an American composer, pianist and teacher closely associated with the musical life of Milwaukee, Wisconsin. Born in Milwaukee on 7 May 1894, she studied piano, violin and composition, continuing her training in Chicago with teachers including Bernard Dieter, Carl Eppert, Rudolf Kopp and Wilhelm Middelschulte.
            </p>
          </div>
        </div>

        {/* Biographical Narrative Continued */}
        <div className="font-serif text-stone-800 text-lg sm:text-xl leading-relaxed space-y-6 mt-4 text-left">
          <p>
            From 1942 to 1966 she taught music theory and composition at the Wisconsin Conservatory of Music alongside her private piano teaching. Though she remained anchored in the Midwest, her orchestral works reached prominent concert halls, including performances by the Chicago Symphony Orchestra under Frederick Stock and D&eacute;sir&eacute; Defauw and by the National Gallery of Art Sinfonietta in Washington, D.C.
          </p>

          <p>
            Pietsch wrote in a steadfastly late-Romantic idiom, favouring lyrical melody and rich orchestral colour over twentieth-century modernism. Her catalogue encompasses orchestral scores, concertos, chamber music and vocal works, preserved in the Edna Frida Pietsch Collection at the Mills Music Library, University of Wisconsin&ndash;Madison. Named &ldquo;the dean of Wisconsin composers&rdquo; by the state in 1981, she died in Milwaukee on 16 July 1982, aged eighty-eight.
          </p>
        </div>

        {/* Forthcoming Sample — Symphony in A major */}
        <section
          id="pietsch-symphony-a"
          className="mt-14 pt-8 border-t-2 border-stone-300/70 scroll-mt-20"
        >
          <div className="text-center mb-8 pb-6 border-b border-stone-200">
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-stone-900 mb-2">
              Symphony in A major
            </h2>
            <p className="font-serif italic text-base sm:text-lg text-amber-900 mb-6">
              Sample &mdash; Opening of 1st movement
            </p>

            <div className="font-serif text-stone-800 text-lg sm:text-xl leading-relaxed space-y-6 text-left mb-8">
              <p>
                This sample presents the opening of the first movement of Pietsch&rsquo;s <em>Symphony in A major</em>, one of her largest orchestral undertakings. Never published during her lifetime, the manuscript full score, piano reduction and orchestral parts are preserved in the Edna Frida Pietsch Collection at the University of Wisconsin&ndash;Madison.
              </p>
            </div>

            {/* Embedded YouTube Recording */}
            <FramedYouTubePlayer
              player={symphonySamplePlayer}
              iframeId="pietsch-symphony-a-youtube-player"
              title="Edna Frida Pietsch - Symphony in A major (Sample — Opening of 1st movement)"
              className="max-w-sm mx-auto mt-4"
              aspectClassName="aspect-square"
              caption={
                <>
                  Edna Frida Pietsch — <em>Symphony in A major</em> (Sample &mdash; Opening of 1st movement)
                </>
              }
            />
          </div>

          {/* Symphony in A major Manuscript Score Excerpt Popup */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <ScoreSnippetTrigger
              src={scoreSnippetSrc}
              alt="Edna Frida Pietsch, Symphony in A major — manuscript score excerpt (Poco rit. — Allegro molto)"
              buttonLabel="SCORE SNIPPET"
              modalTitle="Manuscript score excerpt"
              modalSubtitle={
                <>
                  <em>Symphony in A major</em> &mdash; 1st movement (Poco rit. &ndash; Allegro molto)
                </>
              }
            />
          </div>
        </section>

        {/* Bottom Navigation Buttons */}
        <div className="mt-14 pt-8 border-t border-stone-300 flex flex-wrap items-center justify-center gap-3 text-center">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 350, behavior: 'smooth' })}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-white hover:bg-stone-100 text-stone-800 border border-stone-300 rounded-lg font-serif text-sm font-semibold shadow-2xs hover:shadow-xs transition-all cursor-pointer"
          >
            <ArrowUp className="w-4 h-4 text-amber-900" />
            <span>Return to top of Edna Frida Pietsch post</span>
          </button>
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-stone-900 hover:bg-stone-800 text-stone-100 rounded-lg font-serif text-sm font-semibold shadow-2xs transition-all cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-amber-300" />
              <span>{isFeatured ? 'Back to Home' : 'Back to Samples Cards'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Lightbox Image Modal */}
      {activeImageModal && (
        <div
          className="fixed inset-0 z-50 bg-stone-950/90 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
          onClick={() => setActiveImageModal(null)}
        >
          <div
            className="relative max-w-4xl max-h-[90vh] bg-white p-2 sm:p-3 rounded-lg shadow-2xl border border-stone-300"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveImageModal(null)}
              className="absolute -top-3 -right-3 w-9 h-9 bg-stone-900 hover:bg-amber-900 text-white rounded-full flex items-center justify-center shadow-lg transition-colors cursor-pointer"
              aria-label="Close enlarged portrait"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={activeImageModal}
              alt="Enlarged portrait of Edna Frida Pietsch"
              className="max-h-[82vh] w-auto object-contain rounded"
            />
          </div>
        </div>
      )}
    </article>
  );
};

