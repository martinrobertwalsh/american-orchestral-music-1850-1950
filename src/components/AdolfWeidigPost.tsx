import React, { useState } from 'react';
import { ArrowUp, ArrowLeft, Play, Volume2, ZoomIn } from 'lucide-react';
import { QuaversIcon } from './QuaversIcon';
import { FramedYouTubePlayer } from './FramedYouTubePlayer';
import { ScoreSnippetTrigger } from './ScoreSnippetTrigger';
import { useYouTubeWorkPlayer } from '../utils/youtubePlayer';

const WEIDIG_YT_VIDEO_ID = 'Xc1Gz2oE_DA';

interface SymphonyMovement {
  num: number;
  label: string;
  timeStr: string;
  time: number;
}

const WEIDIG_SYMPHONY_MOVEMENTS: SymphonyMovement[] = [
  { num: 1, label: '1st mov', timeStr: '00:00', time: 0 },
  { num: 2, label: '2nd mov', timeStr: '07:40', time: 460 },
  { num: 3, label: '3rd mov', timeStr: '16:15', time: 975 },
  { num: 4, label: '4th mov', timeStr: '25:52', time: 1552 },
];

interface AdolfWeidigPostProps {
  onBack?: () => void;
  isFeatured?: boolean;
}

export const AdolfWeidigPost: React.FC<AdolfWeidigPostProps> = ({
  onBack,
  isFeatured = false,
}) => {
  const [activeImageModal, setActiveImageModal] = useState<string | null>(null);
  const [activeSymphonyMovement, setActiveSymphonyMovement] = useState<number | null>(null);
  const symphonyPlayer = useYouTubeWorkPlayer(WEIDIG_YT_VIDEO_ID);
  const portraitSrc = `${import.meta.env.BASE_URL}assets/aistudio/weidig_portrait.webp?v=1`;
  const scoreSnippetSrc = `${import.meta.env.BASE_URL}assets/aistudio/snippet_3ef1ee6a.jpg`;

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
      id="adolf-weidig-post"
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
            Adolf Weidig (1867–1931)
          </h1>
        </header>

        {/* Portrait Frame on Left & Compact Audio Realisation Selector + Opening Paragraph on Right */}
        <div className="mt-8 mb-4 flex flex-col sm:flex-row gap-6 sm:gap-8 items-center sm:items-start">
          <figure className="w-40 sm:w-44 md:w-48 shrink-0 mx-auto sm:mx-0 p-2.5 bg-white border-2 border-stone-300 rounded shadow-md text-center">
            <div
              className="overflow-hidden rounded border border-stone-300 bg-stone-100 aspect-3/4 cursor-pointer group relative"
              onClick={() => setActiveImageModal(portraitSrc)}
              title="Click to enlarge Adolf Weidig portrait"
            >
              <img
                src={portraitSrc}
                alt="Adolf Weidig (1867–1931) — German-born American composer, violinist and teacher"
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
              Adolf Weidig
            </figcaption>
          </figure>

          <div className="flex-1 min-w-0 w-full flex flex-col gap-5">
            {/* Audio Realisation Work-Page Selector */}
            <div id="weidig-audio-selector" className="w-full sm:w-3/4 scroll-mt-24">
              <div className="w-full bg-white border border-stone-300 rounded-lg px-3.5 py-2.5 sm:px-4 sm:py-3 shadow-2xs text-left">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-serif text-base sm:text-lg font-bold tracking-wider text-amber-900 uppercase">
                    Audio Realisation
                  </span>
                  <QuaversIcon ascending className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
                </div>

                <button
                  type="button"
                  onClick={() => scrollToSection('weidig-symphony-eflat-youtube-player-container')}
                  className="w-full flex items-center justify-between gap-2 px-3 py-2 bg-[#FAF8F5] hover:bg-amber-50/70 border border-stone-300 hover:border-amber-800/60 rounded-md text-left transition-colors cursor-pointer group"
                >
                  <div className="min-w-0 font-serif text-sm sm:text-base font-bold text-stone-900 group-hover:text-amber-950 leading-snug">
                    Symphony in E-flat major (1890)
                  </div>
                  <Volume2 className="w-4 h-4 text-amber-900 shrink-0 transition-transform group-hover:scale-110" />
                </button>
              </div>
            </div>

            <p className="font-serif text-stone-800 text-lg sm:text-xl leading-relaxed text-left first-letter:text-5xl first-letter:font-bold first-letter:text-stone-900 first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none">
              Adolf Weidig (1867–1931) was a German-born American composer, violinist and teacher whose career connected the musical traditions of Hamburg and Munich with the developing concert life of Chicago. Born in Hamburg on 28 November 1867, he was the son of Ferdinand Weidig, a trombonist and music copyist closely associated with Gustav Mahler. He studied at the Hamburg Conservatory before a Mozart scholarship enabled him to continue his training in Munich with the violinist Ludwig Abel and composer Josef Rheinberger.
            </p>
          </div>
        </div>

        {/* Biographical Narrative Continued */}
        <div className="font-serif text-stone-800 text-lg sm:text-xl leading-relaxed space-y-6 mt-4 text-left">
          <p>
            Weidig emigrated to the United States in 1892, joining the Chicago Symphony Orchestra as a violinist and playing viola in the Spiering Quartet. In 1893 he began teaching at the American Conservatory of Music, eventually becoming an associate director and head of theory and composition. His pupils included Ruth Crawford Seeger. His textbook <em>Harmonic Material and Its Uses</em> appeared in 1923.
          </p>

          <p>
            His Symphony in E-flat major (1890) dates from his European years, preceding his move to America. Later orchestral works include the symphonic fantasy <em>Semiramis</em>, Op. 33, <em>Three Episodes</em>, Op. 38, and a <em>Symphonic Suite</em>. He also composed chamber music, songs and choral works. Weidig died in Hinsdale, Illinois, on 23 September 1931, aged sixty-three.
          </p>
        </div>

        {/* Work Page — Symphony in E-flat major (1890) */}
        <section
          id="weidig-symphony-eflat"
          className="mt-14 pt-8 border-t-2 border-stone-300/70 scroll-mt-20"
        >
          <div className="text-center mb-8 pb-6 border-b border-stone-200">
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-stone-900 mb-6">
              Symphony in E-flat major (1890)
            </h2>

            <div className="font-serif text-stone-800 text-lg sm:text-xl leading-relaxed space-y-6 text-left mb-8">
              <p>
                Adolf Weidig&rsquo;s Symphony in E-flat major (1890) is an early orchestral work, written during his years of study in Germany, before he emigrated to the United States in 1892. At the time, he was continuing his musical education in Munich with Josef Rheinberger, supported by a Mozart scholarship awarded in 1888.
              </p>
            </div>

            {/* Embedded YouTube Recording */}
            <FramedYouTubePlayer
              player={symphonyPlayer}
              iframeId="weidig-symphony-eflat-youtube-player"
              title="Adolf Weidig - Symphony in E-flat major (1890)"
              caption={
                <>
                  Adolf Weidig — <em>Symphony in E-flat major</em> (1890)
                </>
              }
            />

            {/* Interactive Movement Timestamp Buttons */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              {WEIDIG_SYMPHONY_MOVEMENTS.map((mov) => (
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

          {/* Symphony in E-flat major Manuscript Score Excerpt Popup */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <ScoreSnippetTrigger
              src={scoreSnippetSrc}
              alt="Adolf Weidig, Symphony in E-flat major (1890) — manuscript score excerpt (Adagio non troppo)"
              buttonLabel="SCORE SNIPPET"
              modalTitle="Manuscript score excerpt"
              modalSubtitle={
                <>
                  <em>Symphony in E-flat major</em> (1890) &mdash; Adagio non troppo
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
            <span>Return to top of Adolf Weidig post</span>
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
                alt="Adolf Weidig archival image"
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
