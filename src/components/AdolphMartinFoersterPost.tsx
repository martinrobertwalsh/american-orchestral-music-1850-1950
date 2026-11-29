import React, { useState, useEffect } from 'react';
import { ArrowLeft, ArrowUp, Volume2, ZoomIn, X } from 'lucide-react';
import { QuaversIcon } from './QuaversIcon';
import { FramedYouTubePlayer } from './FramedYouTubePlayer';
import { ScoreSnippetTrigger } from './ScoreSnippetTrigger';
import { useYouTubeWorkPlayer } from '../utils/youtubePlayer';

export interface AdolphMartinFoersterPostProps {
  onBack?: () => void;
  isFeatured?: boolean;
}

const FOERSTER_FALCONER_SAMPLE_YT_VIDEO_ID = '2bVo371KThA';

export const AdolphMartinFoersterPost: React.FC<AdolphMartinFoersterPostProps> = ({
  onBack,
  isFeatured = false,
}) => {
  const [activeImageModal, setActiveImageModal] = useState<string | null>(null);
  const falconerSamplePlayer = useYouTubeWorkPlayer(FOERSTER_FALCONER_SAMPLE_YT_VIDEO_ID);

  const portraitSrc = `${import.meta.env.BASE_URL}assets/aistudio/foerster_portrait.webp?v=1`;
  const scoreSnippetSrc = `${import.meta.env.BASE_URL}assets/aistudio/foerster_falconer_score.webp?v=1`;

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
      id="adolph-martin-foerster-post"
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
            Adolph Martin Foerster (1854&ndash;1927)
          </h1>
        </header>

        {/* Portrait Frame on Left & Compact Audio Realisation Selector + Opening Paragraph on Right */}
        <div className="mt-8 mb-4 flex flex-col sm:flex-row gap-6 sm:gap-8 items-center sm:items-start">
          <figure className="w-40 sm:w-44 md:w-48 shrink-0 mx-auto sm:mx-0 p-2.5 bg-white border-2 border-stone-300 rounded shadow-md text-center">
            <div
              className="overflow-hidden rounded border border-stone-300 bg-stone-100 aspect-3/4 cursor-pointer group relative"
              onClick={() => setActiveImageModal(portraitSrc)}
              title="Click to enlarge Adolph Martin Foerster portrait"
            >
              <img
                src={portraitSrc}
                alt="Adolph Martin Foerster (1854–1927) — American composer, conductor and teacher"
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
              Adolph Martin Foerster
            </figcaption>
          </figure>

          <div className="flex-1 min-w-0 w-full flex flex-col gap-5">
            {/* Audio Realisation Work-Page Selector */}
            <div id="foerster-audio-selector" className="w-full sm:w-3/4 scroll-mt-24">
              <div className="w-full bg-white border border-stone-300 rounded-lg px-3.5 py-2.5 sm:px-4 sm:py-3 shadow-2xs text-left">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-serif text-base sm:text-lg font-bold tracking-wider text-amber-900 uppercase">
                    Audio Realisation
                  </span>
                  <QuaversIcon ascending className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
                </div>

                <button
                  type="button"
                  onClick={() => scrollToSection('foerster-falconer-youtube-player-container')}
                  className="w-full flex items-center justify-between gap-2 px-3 py-2 bg-[#FAF8F5] hover:bg-amber-50/70 border border-stone-300 hover:border-amber-800/60 rounded-md text-left transition-colors cursor-pointer group"
                >
                  <div className="min-w-0 font-serif text-sm sm:text-base font-bold text-stone-900 group-hover:text-amber-950 leading-snug">
                    The Falconer <span className="font-normal text-stone-600">(Sample)</span>
                  </div>
                  <Volume2 className="w-4 h-4 text-amber-900 shrink-0 transition-transform group-hover:scale-110" />
                </button>
              </div>
            </div>

            <p className="font-serif text-stone-800 text-lg sm:text-xl leading-relaxed text-left first-letter:text-5xl first-letter:font-bold first-letter:text-stone-900 first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none">
              Adolph Martin Foerster (1854&ndash;1927) was an American composer, conductor and teacher who stood at the centre of Pittsburgh&rsquo;s musical life for half a century. Born in Pittsburgh on 2 February 1854 to German immigrant parents&mdash;his father, Emil, a noted portrait painter and amateur musician, and his mother, Elise Marie Noll, an accomplished pianist from Frankfurt&mdash;he received his earliest instruction at home before working briefly at Henry Kleber&rsquo;s music house in the city.
            </p>
          </div>
        </div>

        {/* Biographical Narrative Continued */}
        <div className="font-serif text-stone-800 text-lg sm:text-xl leading-relaxed space-y-6 mt-4 text-left">
          <p>
            From 1872 to 1875 he studied at the Leipzig Conservatory under Ernst Friedrich Richter, Robert Papperitz, Ernst Ferdinand Wenzel and Adolph Schimon. After a short teaching spell in Fort Wayne, Indiana, he returned permanently to Pittsburgh in 1876, conducting the Pittsburgh Symphonic Society and the Musical Union and Choral Society alongside decades of private teaching and writing for musical journals.
          </p>

          <p>
            Deeply rooted in the German Romantic tradition, Foerster wrote orchestral tone poems, suites, marches and overtures alongside chamber works, piano pieces and art songs. His orchestral scores&mdash;among them <em>Thusnelda</em>, Op. 10, the <em>Festival March</em>, Op. 32 (heard at the 1893 Chicago World&rsquo;s Fair under Theodore Thomas), the <em>Dedication March</em> for Pittsburgh&rsquo;s Carnegie Music Hall, the suite <em>The Falconer</em>, Op. 31, and the <em>Faust Overture</em>, Op. 48&mdash;were championed by conductors including Anton Seidl, Walter Damrosch and Victor Herbert. He died in Pittsburgh on 10 August 1927, aged seventy-three.
          </p>
        </div>

        {/* Sample — The Falconer */}
        <section
          id="foerster-falconer"
          className="mt-14 pt-8 border-t-2 border-stone-300/70 scroll-mt-20"
        >
          <div className="text-center mb-8 pb-6 border-b border-stone-200">
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-stone-900 mb-2">
              The Falconer
            </h2>
            <p className="font-serif italic text-base sm:text-lg text-amber-900 mb-6">
              Sample &mdash; Opening
            </p>

            <div className="font-serif text-stone-800 text-lg sm:text-xl leading-relaxed space-y-6 text-left mb-8">
              <p>
                This sample presents the opening of Foerster&rsquo;s <em>The Falconer</em> (Suite No. 1, Op. 31), a three-movement orchestral suite prefaced by lines from Karl Sch&auml;fer and coloured by Romantic horn calls and woodland imagery.
              </p>
            </div>

            {/* Embedded YouTube Recording */}
            <FramedYouTubePlayer
              player={falconerSamplePlayer}
              iframeId="foerster-falconer-youtube-player"
              title="Adolph Martin Foerster - The Falconer (Sample — Opening)"
              className="max-w-sm mx-auto mt-4"
              aspectClassName="aspect-square"
              caption={
                <>
                  Adolph Martin Foerster — <em>The Falconer</em> (Sample &mdash; Opening)
                </>
              }
            />
          </div>

          {/* The Falconer Manuscript Score Excerpt Popup */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <ScoreSnippetTrigger
              src={scoreSnippetSrc}
              alt="Adolph Martin Foerster, The Falconer — manuscript score excerpt (Andante moderato)"
              buttonLabel="SCORE SNIPPET"
              modalTitle="Manuscript score excerpt"
              modalSubtitle={
                <>
                  <em>The Falconer</em> &mdash; Andante moderato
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
            <span>Return to top of Adolph Martin Foerster post</span>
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
              alt="Enlarged portrait of Adolph Martin Foerster"
              className="max-h-[82vh] w-auto object-contain rounded"
            />
          </div>
        </div>
      )}
    </article>
  );
};

