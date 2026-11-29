import React, { useEffect, useState } from 'react';
import { ArrowUp, ArrowLeft, Play, Volume2, ZoomIn } from 'lucide-react';
import { QuaversIcon } from './QuaversIcon';
import { FramedYouTubePlayer } from './FramedYouTubePlayer';
import { ScoreSnippetTrigger } from './ScoreSnippetTrigger';
import { useYouTubeWorkPlayer } from '../utils/youtubePlayer';

const BONVIN_YT_VIDEO_ID = 'bQ8Ruu3rqGs';

interface SymphonyMovement {
  num: number;
  label: string;
  timeStr: string;
  time: number;
}

const BONVIN_SYMPHONY_MOVEMENTS: SymphonyMovement[] = [
  { num: 1, label: '1st mov', timeStr: '00:00', time: 0 },
  { num: 2, label: '2nd mov', timeStr: '07:35', time: 455 },
  { num: 3, label: '3rd mov', timeStr: '14:35', time: 875 },
  { num: 4, label: '4th mov', timeStr: '18:52', time: 1132 },
];

interface LudwigBonvinPostProps {
  onBack?: () => void;
  isFeatured?: boolean;
}

export const LudwigBonvinPost: React.FC<LudwigBonvinPostProps> = ({
  onBack,
  isFeatured = false,
}) => {
  const [activeImageModal, setActiveImageModal] = useState<string | null>(null);
  const [activeSymphonyMovement, setActiveSymphonyMovement] = useState<number | null>(null);
  const symphonyPlayer = useYouTubeWorkPlayer(BONVIN_YT_VIDEO_ID);
  const portraitSrc = `${import.meta.env.BASE_URL}assets/aistudio/bonvin_portrait.webp?v=1`;
  const scoreSnippetSrc = `${import.meta.env.BASE_URL}assets/aistudio/snippet_331d4da0.jpg`;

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
      id="ludwig-bonvin-post"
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
            Ludwig Bonvin (1850&ndash;1939)
          </h1>
        </header>

        {/* Portrait Frame on Left & Compact Audio Realisation Selector + Opening Paragraph on Right */}
        <div className="mt-8 mb-4 flex flex-col sm:flex-row gap-6 sm:gap-8 items-center sm:items-start">
          <figure className="w-40 sm:w-44 md:w-48 shrink-0 mx-auto sm:mx-0 p-2.5 bg-white border-2 border-stone-300 rounded shadow-md text-center">
            <div
              className="overflow-hidden rounded border border-stone-300 bg-stone-100 aspect-3/4 cursor-pointer group relative"
              onClick={() => setActiveImageModal(portraitSrc)}
              title="Click to enlarge Ludwig Bonvin portrait"
            >
              <img
                src={portraitSrc}
                alt="Ludwig Bonvin (1850–1939) — Swiss-American composer, organist, conductor and Jesuit priest"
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
              Ludwig Bonvin
            </figcaption>
          </figure>

          <div className="flex-1 min-w-0 w-full flex flex-col gap-5">
            {/* Audio Realisation Work-Page Selector */}
            <div id="bonvin-audio-selector" className="w-full sm:w-3/4 scroll-mt-24">
              <div className="w-full bg-white border border-stone-300 rounded-lg px-3.5 py-2.5 sm:px-4 sm:py-3 shadow-2xs text-left">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-serif text-base sm:text-lg font-bold tracking-wider text-amber-900 uppercase">
                    Audio Realisation
                  </span>
                  <QuaversIcon ascending className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
                </div>

                <button
                  type="button"
                  onClick={() => scrollToSection('bonvin-symphony-gminor-youtube-player-container')}
                  className="w-full flex items-center justify-between gap-2 px-3 py-2 bg-[#FAF8F5] hover:bg-amber-50/70 border border-stone-300 hover:border-amber-800/60 rounded-md text-left transition-colors cursor-pointer group"
                >
                  <div className="min-w-0 font-serif text-sm sm:text-base font-bold text-stone-900 group-hover:text-amber-950 leading-snug">
                    Symphony in G minor, Op. 67 (1902)
                  </div>
                  <Volume2 className="w-4 h-4 text-amber-900 shrink-0 transition-transform group-hover:scale-110" />
                </button>
              </div>
            </div>

            <p className="font-serif text-stone-800 text-lg sm:text-xl leading-relaxed text-left first-letter:text-5xl first-letter:font-bold first-letter:text-stone-900 first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none">
              Ludwig Bonvin (1850&ndash;1939) was a Swiss-American composer, organist, conductor and Jesuit priest whose output embraced both sacred music and the concert hall. Born in Sierre, Switzerland, on 17 February 1850, he initially studied medicine in Vienna and later law in Sion before entering the Jesuit order in 1874. Largely self-taught as a musician, he developed his skills through practical work as an organist and choirmaster. He was ordained in England in 1885.
            </p>
          </div>
        </div>

        {/* Biographical Narrative Continued */}
        <div className="font-serif text-stone-800 text-lg sm:text-xl leading-relaxed space-y-6 mt-4 text-left">
          <p>
            In 1887 Bonvin moved to Buffalo, New York, beginning a long association with Canisius College. Alongside his religious and teaching duties, he directed its choir and orchestra and became active in the city&rsquo;s musical life. His interests extended to Gregorian chant and the improvement of Catholic hymnody.
          </p>

          <p>
            Bonvin also composed symphonic poems, chamber music, songs, masses and other choral works. His music belongs to the late Romantic tradition, with German influences and obvious Wagnerian harmony. He died in Buffalo on 18 February 1939, one day after his eighty-ninth birthday.
          </p>
        </div>

        {/* Work Page — Symphony in G minor, Op. 67 (1902) */}
        <section
          id="bonvin-symphony-gminor"
          className="mt-14 pt-8 border-t-2 border-stone-300/70 scroll-mt-20"
        >
          <div className="text-center mb-8 pb-6 border-b border-stone-200">
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-stone-900 mb-6">
              Symphony in G minor, Op. 67 (1902)
            </h2>

            <div className="font-serif text-stone-800 text-lg sm:text-xl leading-relaxed space-y-6 text-left mb-8">
              <p>
                His Symphony in G minor, Op. 67, published by Breitkopf &amp; H&auml;rtel in 1902, is a substantial example of his secular orchestral writing. It follows the traditional four-movement plan: an opening <em>Allegro non troppo</em>, a <em>Largo espressivo</em>, a lively <em>Scherzo</em> and an <em>Allegro risoluto</em> finale. The slow movement had previously appeared separately as <em>Erinnerungen&mdash;Reminiscences</em>, Op. 31.
              </p>
            </div>

            {/* Embedded YouTube Recording */}
            <FramedYouTubePlayer
              player={symphonyPlayer}
              iframeId="bonvin-symphony-gminor-youtube-player"
              title="Ludwig Bonvin - Symphony in G minor, Op. 67 (1902)"
              caption={
                <>
                  Ludwig Bonvin — <em>Symphony in G minor, Op. 67</em> (1902)
                </>
              }
            />

            {/* Interactive Movement Timestamp Buttons */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              {BONVIN_SYMPHONY_MOVEMENTS.map((mov) => (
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

          {/* Symphony in G minor Score Excerpt Popup */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <ScoreSnippetTrigger
              src={scoreSnippetSrc}
              alt="Ludwig Bonvin, Symphony in G minor, Op. 67 (1902) — score excerpt (Largo espressivo)"
              buttonLabel="SCORE SNIPPET"
              modalTitle="Score excerpt"
              modalSubtitle={
                <>
                  <em>Symphony in G minor, Op. 67</em> (1902) &mdash; Largo espressivo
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
            <span>Return to top of Ludwig Bonvin post</span>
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
                alt="Ludwig Bonvin archival portrait"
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
