import React, { useState } from 'react';
import { ArrowUp, ArrowLeft, Play, Volume2, ZoomIn } from 'lucide-react';
import { QuaversIcon } from './QuaversIcon';
import { FramedYouTubePlayer } from './FramedYouTubePlayer';
import { ScoreSnippetTrigger } from './ScoreSnippetTrigger';
import { useYouTubeWorkPlayer } from '../utils/youtubePlayer';

const CHADWICK_YT_VIDEO_ID = 'qG7mJtjrKRY';

interface SymphonyMovement {
  num: number;
  label: string;
  timeStr: string;
  time: number;
}

const CHADWICK_SYMPHONY_MOVEMENTS: SymphonyMovement[] = [
  { num: 1, label: '1st mov', timeStr: '00:13', time: 13 },
  { num: 2, label: '2nd mov', timeStr: '14:23', time: 863 },
  { num: 3, label: '3rd mov', timeStr: '21:02', time: 1262 },
  { num: 4, label: '4th mov', timeStr: '30:24', time: 1824 },
];

interface GeorgeWhitefieldChadwickPostProps {
  onBack?: () => void;
  isFeatured?: boolean;
}

export const GeorgeWhitefieldChadwickPost: React.FC<GeorgeWhitefieldChadwickPostProps> = ({
  onBack,
  isFeatured = false,
}) => {
  const [activeImageModal, setActiveImageModal] = useState<string | null>(null);
  const [activeSymphonyMovement, setActiveSymphonyMovement] = useState<number | null>(null);
  const symphonyPlayer = useYouTubeWorkPlayer(CHADWICK_YT_VIDEO_ID);
  const portraitSrc = `${import.meta.env.BASE_URL}assets/aistudio/chadwick_portrait.webp?v=1`;
  const symphonyCoverSrc = `${import.meta.env.BASE_URL}assets/aistudio/snippet_e0c9c32b.jpg`;

  const handleJumpToSymphonyMovement = (mov: SymphonyMovement) => {
    setActiveSymphonyMovement(mov.num);
    if (mov.time === 0) {
      symphonyPlayer.playFromStart();
    } else {
      symphonyPlayer.seekWithFade(mov.time);
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <article
      id="george-whitefield-chadwick-post"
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
              <span>Back to Archive Cards</span>
            </button>
          </div>
        )}

        {/* Post Title */}
        <header className="text-center mb-8 pb-6 border-b border-stone-200">
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stone-900 mb-3">
            George Whitefield Chadwick (1854–1931)
          </h1>
        </header>

        {/* Portrait Frame on Left & Compact Audio Realisation Selector + Opening Paragraph on Right */}
        <div className="mt-8 mb-4 flex flex-col sm:flex-row gap-6 sm:gap-8 items-center sm:items-start">
          <figure className="w-40 sm:w-44 md:w-48 shrink-0 mx-auto sm:mx-0 p-2.5 bg-white border-2 border-stone-300 rounded shadow-md text-center">
            <div
              className="overflow-hidden rounded border border-stone-300 bg-stone-100 aspect-3/4 cursor-pointer group relative"
              onClick={() => setActiveImageModal(portraitSrc)}
              title="Click to enlarge George Whitefield Chadwick portrait"
            >
              <img
                src={portraitSrc}
                alt="George Whitefield Chadwick (1854–1931) — American composer, organist and director of the New England Conservatory"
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
              George Whitefield Chadwick
            </figcaption>
          </figure>

          <div className="flex-1 min-w-0 w-full flex flex-col gap-5">
            {/* Audio Realisation Work-Page Selector */}
            <div id="chadwick-audio-selector" className="w-full sm:w-3/4 scroll-mt-24">
              <div className="w-full bg-white border border-stone-300 rounded-lg px-3.5 py-2.5 sm:px-4 sm:py-3 shadow-2xs text-left">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-serif text-base sm:text-lg font-bold tracking-wider text-amber-900 uppercase">
                    Audio Realisation
                  </span>
                  <QuaversIcon ascending className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
                </div>

                <button
                  type="button"
                  onClick={() => scrollToSection('chadwick-symphony-1-youtube-player-container')}
                  className="w-full flex items-center justify-between gap-2 px-3 py-2 bg-[#FAF8F5] hover:bg-amber-50/70 border border-stone-300 hover:border-amber-800/60 rounded-md text-left transition-colors cursor-pointer group"
                >
                  <div className="min-w-0 font-serif text-sm sm:text-base font-bold text-stone-900 group-hover:text-amber-950 leading-snug">
                    Symphony No. 1 in C major, Op. 5
                  </div>
                  <Volume2 className="w-4 h-4 text-amber-900 shrink-0 transition-transform group-hover:scale-110" />
                </button>
              </div>
            </div>

            <p className="font-serif text-stone-800 text-lg sm:text-xl leading-relaxed text-left first-letter:text-5xl first-letter:font-bold first-letter:text-stone-900 first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none">
              George Whitefield Chadwick was an American composer, organist and teacher who helped shape Boston&rsquo;s musical life in the late Romantic era. Born in Lowell, Massachusetts, he studied with Carl Reinecke and Salomon Jadassohn in Leipzig and with Josef Rheinberger in Munich. He returned to Boston in 1880 and became director of the New England Conservatory in 1897.
            </p>
          </div>
        </div>

        {/* Biographical Narrative Continued */}
        <div className="font-serif text-stone-800 text-lg sm:text-xl leading-relaxed space-y-6 mt-4 text-left">
          <p>
            Chadwick wrote three symphonies, five string quartets, operas and choral music. His orchestral works include the overture <em>Rip Van Winkle</em>, <em>Symphonic Sketches</em>, and the tone poem <em>Tam O&rsquo;Shanter</em>. In these works, he brought the orchestral techniques he learned in Germany to subjects ranging from American folklore to Robert Burns.
          </p>
        </div>

        {/* Work Page — Symphony No. 1 in C major, Op. 5 */}
        <section
          id="chadwick-symphony-1"
          className="mt-14 pt-8 border-t-2 border-stone-300/70 scroll-mt-20"
        >
          <div className="text-center mb-8 pb-6 border-b border-stone-200">
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-stone-900 mb-6">
              Symphony No. 1 in C major, Op. 5
            </h2>

            <div className="font-serif text-stone-800 text-lg sm:text-xl leading-relaxed space-y-6 text-left mb-8">
              <p>
                Chadwick completed his First Symphony in November 1881, little more than a year after returning from Germany. He conducted the Harvard Musical Association orchestra in the premiere at the Boston Museum on 23 February 1882. The four-movement work is an early example of how he brought his German training to Boston&rsquo;s concert life.
              </p>
            </div>

            {/* Embedded YouTube Recording */}
            <FramedYouTubePlayer
              player={symphonyPlayer}
              iframeId="chadwick-symphony-1-youtube-player"
              title="George Whitefield Chadwick - Symphony No. 1 in C major, Op. 5"
              caption={
                <>
                  George Whitefield Chadwick — <em>Symphony No. 1 in C major, Op. 5</em> (1882)
                </>
              }
            />

            {/* Interactive Movement Timestamp Buttons */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              {CHADWICK_SYMPHONY_MOVEMENTS.map((mov) => (
                <button
                  key={mov.num}
                  type="button"
                  onClick={() => handleJumpToSymphonyMovement(mov)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 border border-stone-300 rounded font-serif text-xs sm:text-sm font-semibold transition-all cursor-pointer shadow-2xs whitespace-nowrap ${
                    activeSymphonyMovement === mov.num
                      ? 'bg-amber-100 ring-2 ring-amber-800 text-stone-900 shadow-xs'
                      : 'bg-white hover:bg-amber-50 text-stone-800 hover:border-amber-400'
                  }`}
                  title={`Jump to ${mov.label}`}
                >
                  <Play className="w-3 h-3 text-amber-900 shrink-0" />
                  <span>{mov.label}</span>
                </button>
              ))}
            </div>

          </div>

          {/* Symphony No. 1 Manuscript Score Excerpt Popup */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <ScoreSnippetTrigger
              src={symphonyCoverSrc}
              alt="George Whitefield Chadwick, Symphony No. 1 in C major, Op. 5 — manuscript score excerpt"
              buttonLabel="SCORE SNIPPET"
              modalTitle="Manuscript score excerpt"
              modalSubtitle="Symphony No. 1 in C major, Op. 5"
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
            <span>Return to top of George Whitefield Chadwick post</span>
          </button>
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-stone-900 hover:bg-stone-800 text-stone-100 rounded-lg font-serif text-sm font-semibold shadow-2xs transition-all cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-amber-300" />
              <span>{isFeatured ? 'Back to Home' : 'Back to Archive Cards'}</span>
            </button>
          )}
        </div>

        {/* Image Enlarge Modal */}
        {activeImageModal && (
          <div
            className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-xs flex items-center justify-center p-4 cursor-pointer"
            onClick={() => setActiveImageModal(null)}
          >
            <div
              className="bg-white p-3 rounded-lg max-w-4xl max-h-[90vh] overflow-auto shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={activeImageModal}
                alt="George Whitefield Chadwick archival image"
                className="w-full h-auto max-h-[80vh] object-contain mx-auto"
              />
              <div className="mt-3 text-right">
                <button
                  type="button"
                  onClick={() => setActiveImageModal(null)}
                  className="px-4 py-1.5 bg-stone-900 text-white text-xs font-serif rounded uppercase font-semibold hover:bg-stone-800 cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </article>
  );
};
