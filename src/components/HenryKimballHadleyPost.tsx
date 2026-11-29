import React, { useEffect, useState } from 'react';
import { ArrowUp, ArrowLeft, BookOpen, ExternalLink, Play, Volume2, X, ZoomIn } from 'lucide-react';
import { QuaversIcon } from './QuaversIcon';
import { FramedYouTubePlayer } from './FramedYouTubePlayer';
import { ScoreSnippetTrigger } from './ScoreSnippetTrigger';
import { useYouTubeWorkPlayer } from '../utils/youtubePlayer';

const HADLEY_SYMPHONY_YT_VIDEO_ID = '9DkEb2KtgLA';
const HADLEY_FANTASIA_YT_VIDEO_ID = 'IyxoALXGtjc';

interface SymphonyMovement {
  num: number;
  label: string;
  timeStr: string;
  time: number;
}

const HADLEY_SYMPHONY_MOVEMENTS: SymphonyMovement[] = [
  { num: 1, label: '1st mov', timeStr: '00:00', time: 0 },
  { num: 2, label: '2nd mov', timeStr: '11:43', time: 703 },
  { num: 3, label: '3rd mov', timeStr: '20:21', time: 1221 },
  { num: 4, label: '4th mov', timeStr: '27:08', time: 1628 },
];

interface HenryKimballHadleyPostProps {
  onBack?: () => void;
  isFeatured?: boolean;
}

export const HenryKimballHadleyPost: React.FC<HenryKimballHadleyPostProps> = ({
  onBack,
  isFeatured = false,
}) => {
  const [activeImageModal, setActiveImageModal] = useState<string | null>(null);
  const [isProgrammeNoteOpen, setIsProgrammeNoteOpen] = useState<boolean>(false);
  const [activeSymphonyMovement, setActiveSymphonyMovement] = useState<number | null>(null);
  const symphonyPlayer = useYouTubeWorkPlayer(HADLEY_SYMPHONY_YT_VIDEO_ID);
  const fantasiaPlayer = useYouTubeWorkPlayer(HADLEY_FANTASIA_YT_VIDEO_ID);

  const handleJumpToSymphonyMovement = (mov: SymphonyMovement) => {
    setActiveSymphonyMovement(mov.num);
    if (mov.num === 1) {
      symphonyPlayer.playFromStart();
    } else {
      symphonyPlayer.seekWithFade(mov.time);
    }
  };
  const portraitSrc = `${import.meta.env.BASE_URL}assets/aistudio/hadley_portrait.webp?v=1`;
  const symphonyCoverSrc = `${import.meta.env.BASE_URL}assets/aistudio/snippet_95725a3f.jpg`;
  const fantasiaCoverSrc = `${import.meta.env.BASE_URL}assets/aistudio/snippet_f642d40a.jpg`;

  useEffect(() => {
    if (!isProgrammeNoteOpen && !activeImageModal) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveImageModal(null);
        setIsProgrammeNoteOpen(false);
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isProgrammeNoteOpen, activeImageModal]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <article
      id="henry-kimball-hadley-post"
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
            Henry Kimball Hadley (1871–1937)
          </h1>
        </header>

        {/* Portrait Frame on Left & Compact Audio Realisations Selector + Opening Paragraph on Right */}
        <div className="mt-8 mb-4 flex flex-col sm:flex-row gap-6 sm:gap-8 items-center sm:items-start">
          <figure className="w-40 sm:w-44 md:w-48 shrink-0 mx-auto sm:mx-0 p-2.5 bg-white border-2 border-stone-300 rounded shadow-md text-center">
            <div
              className="overflow-hidden rounded border border-stone-300 bg-stone-100 aspect-3/4 cursor-pointer group relative"
              onClick={() => setActiveImageModal(portraitSrc)}
              title="Click to enlarge Henry Kimball Hadley portrait"
            >
              <img
                src={portraitSrc}
                alt="Henry Kimball Hadley (1871–1937) — American composer and conductor"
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
              Henry Kimball Hadley
            </figcaption>
          </figure>

          <div className="flex-1 min-w-0 w-full flex flex-col gap-5">
            {/* Audio Realisations Work-Page Selector */}
            <div id="hadley-audio-selector" className="w-full sm:w-3/4 scroll-mt-24">
              <div className="w-full bg-white border border-stone-300 rounded-lg px-3.5 py-2.5 sm:px-4 sm:py-3 shadow-2xs text-left">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-serif text-base sm:text-lg font-bold tracking-wider text-amber-900 uppercase">
                    Audio Realisations
                  </span>
                  <QuaversIcon ascending className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
                </div>

                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={() => scrollToSection('hadley-symphony-1-youtube-player-container')}
                    className="w-full flex items-center justify-between gap-2 px-3 py-2 bg-[#FAF8F5] hover:bg-amber-50/70 border border-stone-300 hover:border-amber-800/60 rounded-md text-left transition-colors cursor-pointer group"
                  >
                    <div className="min-w-0 font-serif text-sm sm:text-base font-bold text-stone-900 group-hover:text-amber-950 leading-snug">
                      Symphony No. 1 in D minor, Op. 25, &ldquo;Youth and Life&rdquo;
                    </div>
                    <Volume2 className="w-4 h-4 text-amber-900 shrink-0 transition-transform group-hover:scale-110" />
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToSection('hadley-symphonic-fantasia-youtube-player-container')}
                    className="w-full flex items-center justify-between gap-2 px-3 py-2 bg-[#FAF8F5] hover:bg-amber-50/70 border border-stone-300 hover:border-amber-800/60 rounded-md text-left transition-colors cursor-pointer group"
                  >
                    <div className="min-w-0 font-serif text-sm sm:text-base font-bold text-stone-900 group-hover:text-amber-950 leading-snug">
                      Symphonic Fantasia in E-flat major, Op. 46
                    </div>
                    <Volume2 className="w-4 h-4 text-amber-900 shrink-0 transition-transform group-hover:scale-110" />
                  </button>
                </div>
              </div>
            </div>

            <p className="font-serif text-stone-800 text-lg sm:text-xl leading-relaxed text-left first-letter:text-5xl first-letter:font-bold first-letter:text-stone-900 first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none">
              Henry Kimball Hadley (1871–1937) was an American composer and conductor whose career helped establish orchestral music in the United States. Born in Somerville, Massachusetts, on 20 December 1871, he received his earliest musical training from his father before studying composition with George Whitefield Chadwick. Further studies took him to Vienna, where he worked with Eusebius Mandyczewski, and later to Munich to study with Ludwig Thuille.
            </p>
          </div>
        </div>

        {/* Biographical Narrative Continued */}
        <div className="font-serif text-stone-800 text-lg sm:text-xl leading-relaxed space-y-6 mt-4 text-left">
          <p>
            Hadley eventually composed five symphonies, alongside overtures, suites and symphonic poems, including <em>Salome</em>, <em>The Culprit Fay</em> and <em>The Ocean</em>. His music remained rooted in the Romantic tradition, with an emphasis on melody, colour and dramatic expression.
          </p>

          <p>
            Hadley conducted the Seattle Symphony from 1909 to 1911 and became the first conductor of the San Francisco Symphony, serving until 1915. A committed advocate for American composers, he subsequently founded the Manhattan Symphony Orchestra and helped establish the Berkshire Music Festival in 1934. He married the soprano Inez Barbour in 1918. His extensive output also included operas, choral works, chamber music and songs. He died in New York on 6 September 1937, aged sixty-five.
          </p>
        </div>

        {/* Work Page 1 — Symphony No. 1 in D minor, Op. 25, "Youth and Life" */}
        <section
          id="hadley-symphony-1"
          className="mt-14 pt-8 border-t-2 border-stone-300/70 scroll-mt-20"
        >
          <div className="text-center mb-8 pb-6 border-b border-stone-200">
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-stone-900 mb-6">
              Symphony No. 1 in D minor, Op. 25, <em>Youth and Life</em>
            </h2>

            <div className="font-serif text-stone-800 text-lg sm:text-xl leading-relaxed space-y-6 text-left mb-8">
              <p>
                Hadley was just 26 when Anton Seidl conducted the premiere of his First Symphony, <em>Youth and Life</em>, at Chickering Hall in New York on 15 December 1897. The premiere came early in his career; it attracted attention for its energy and assured orchestral writing.
              </p>
            </div>

            {/* Embedded YouTube Recording */}
            <FramedYouTubePlayer
              player={symphonyPlayer}
              iframeId="hadley-symphony-1-youtube-player"
              title="Henry Kimball Hadley - Symphony No. 1 in D minor, Op. 25, Youth and Life"
              caption={
                <>
                  Henry Kimball Hadley — <em>Symphony No. 1 in D minor, Op. 25, Youth and Life</em> (1897)
                </>
              }
            />

            {/* Interactive Movement Timestamp Buttons */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              {HADLEY_SYMPHONY_MOVEMENTS.map((mov) => (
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

          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <ScoreSnippetTrigger
              src={symphonyCoverSrc}
              alt="Symphony No. 1, Youth and Life — opening of the Finale manuscript score"
              buttonLabel="SCORE SNIPPET"
              modalTitle="Manuscript score excerpt"
              modalSubtitle={
                <>
                  Symphony No. 1, &ldquo;Youth and Life&rdquo; &mdash; opening of the Finale
                </>
              }
            />
            <button
              type="button"
              onClick={() => setIsProgrammeNoteOpen(true)}
              className="inline-flex items-center gap-2.5 px-6 py-3 bg-white hover:bg-amber-50/70 border border-stone-300 hover:border-amber-800/60 rounded-lg shadow-xs hover:shadow-sm font-serif text-base sm:text-lg font-semibold text-amber-900 hover:text-amber-950 transition-all cursor-pointer group"
            >
              <BookOpen className="w-5 h-5 text-amber-800 shrink-0" />
              <span className="underline decoration-amber-800/40 underline-offset-4 group-hover:decoration-amber-900">
                Programme note by the composer
              </span>
            </button>
          </div>
        </section>

        {/* Work Page 2 — Symphonic Fantasia in E-flat major, Op. 46 */}
        <section
          id="hadley-symphonic-fantasia"
          className="mt-12 pt-8 border-t-2 border-stone-300/70 scroll-mt-20"
        >
          <div className="text-center mb-8 pb-6 border-b border-stone-200">
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-stone-900 mb-6">
              Symphonic Fantasia in E-flat major, Op. 46
            </h2>

            <div className="font-serif text-stone-800 text-lg sm:text-xl leading-relaxed space-y-6 text-left mb-8">
              <p>
                Henry Kimball Hadley&rsquo;s <em>Symphonic Fantasia</em> in E-flat major, Op. 46, composed in 1904, belongs to the period between his early symphonies and his growing international career as a conductor. Published by G. Schirmer in 1907, it was dedicated to the conductor Léon Jehin.
              </p>
              <p>
                The work draws on a substantial Romantic orchestra, including expanded woodwind, four horns, four trumpets, trombones, tuba, percussion and harp alongside the strings. These resources illustrate the scale of Hadley&rsquo;s orchestral ambitions beyond the symphony. The title <em>Fantasia</em> suggests freedom of musical development, although it should not be taken as evidence of a particular story or literary programme.
              </p>
            </div>

            {/* Embedded YouTube Recording */}
            <FramedYouTubePlayer
              player={fantasiaPlayer}
              iframeId="hadley-symphonic-fantasia-youtube-player"
              title="Henry Kimball Hadley - Symphonic Fantasia in E-flat major, Op. 46"
              caption={
                <>
                  Henry Kimball Hadley — <em>Symphonic Fantasia in E-flat major, Op. 46</em> (1904)
                </>
              }
            />

          </div>

          {/* Symphonic Fantasia Score Excerpt Popup */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <ScoreSnippetTrigger
              src={fantasiaCoverSrc}
              alt="Symphonic Fantasia in E-flat major, Op. 46 — published score excerpt"
              buttonLabel="SCORE SNIPPET"
              modalTitle="Score excerpt"
              modalSubtitle="Symphonic Fantasia in E-flat major, Op. 46 (G. Schirmer, 1907)"
            />
          </div>
        </section>

        {/* Early Reviews of Symphony No. 1 */}
        <section
          id="hadley-early-reviews"
          className="mt-14 pt-8 border-t-2 border-stone-300/70 scroll-mt-20"
        >
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 text-center mb-8 pb-4 border-b border-stone-200">
            Early reviews of Henry Hadley&rsquo;s First Symphony, <em>Youth and Life</em>
          </h2>

          <div className="font-serif text-stone-800 text-lg sm:text-xl leading-relaxed space-y-6 text-left">
            <p>
              Rupert Hughes praised the symphony&rsquo;s vitality in <em>Contemporary American Composers</em> (pp. 242&ndash;244), writing that it &ldquo;has blood and heart in it&rdquo; and describing Hadley&rsquo;s orchestration as &ldquo;mature, fervent, and certain.&rdquo; Hughes heard a struggle between good and evil in the opening movement, doubt and remorse in the slow movement, exuberance in the scherzo, and ambition and heroism in the finale. He singled out the softly struck death-knell in the slow movement and compared the scherzo&rsquo;s comic fugue to Berlioz&rsquo;s parody in <em>The Damnation of Faust</em>.{' '}
              <a
                href="https://archive.org/details/contemporaryamer00hugh/page/242/mode/2up"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-baseline gap-1 font-semibold text-amber-900 hover:text-amber-950 underline decoration-amber-800/40 hover:decoration-amber-900 underline-offset-4 transition-colors"
              >
                <span>Read Hughes&rsquo;s full account</span>
                <ExternalLink className="w-3.5 h-3.5 self-center shrink-0" />
              </a>
            </p>

            <p>
              The audience applauded after every movement, according to the account in <em>Laurel Winners</em> (pp. 62&ndash;63). Anton Seidl conducted the premiere at Chickering Hall in New York, and Hadley was called back several times at the end. The writer praised the symphony&rsquo;s &ldquo;heroic lines&rdquo; and Hadley&rsquo;s bold handling of its principal motifs.{' '}
              <a
                href="https://archive.org/details/laurelwinnerspor00unse/page/62/mode/2up"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-baseline gap-1 font-semibold text-amber-900 hover:text-amber-950 underline decoration-amber-800/40 hover:decoration-amber-900 underline-offset-4 transition-colors"
              >
                <span>Read the premiere account</span>
                <ExternalLink className="w-3.5 h-3.5 self-center shrink-0" />
              </a>
            </p>

            <p>
              A later assessment in <em>The Art of Music</em> (vol. 4, p. 376) called <em>Youth and Life</em> characteristic of Hadley&rsquo;s &ldquo;buoyancy, the nervous energy, and the imaginative fertility.&rdquo;{' '}
              <a
                href="https://archive.org/details/artofmusiccompre04masouoft/page/376/mode/2up"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-baseline gap-1 font-semibold text-amber-900 hover:text-amber-950 underline decoration-amber-800/40 hover:decoration-amber-900 underline-offset-4 transition-colors"
              >
                <span>Read the survey</span>
                <ExternalLink className="w-3.5 h-3.5 self-center shrink-0" />
              </a>
            </p>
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
            <span>Return to top of Henry Kimball Hadley post</span>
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

        {/* Programme Note Modal */}
        {isProgrammeNoteOpen && (
          <div
            className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 cursor-pointer"
            onClick={() => setIsProgrammeNoteOpen(false)}
          >
            <div
              className="bg-[#FAF8F5] border-2 border-[#765B37] rounded-lg max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden cursor-default"
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="hadley-programme-note-title"
            >
              <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 bg-white border-b border-stone-200 shrink-0">
                <div className="min-w-0">
                  <h3
                    id="hadley-programme-note-title"
                    className="font-serif text-lg sm:text-xl font-bold text-stone-900 leading-snug"
                  >
                    Programme note by the composer
                  </h3>
                  <p className="font-serif italic text-xs sm:text-sm text-stone-600">
                    Symphony No. 1 in D minor, Op. 25, &ldquo;Youth and Life&rdquo; (1897)
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsProgrammeNoteOpen(false)}
                  className="p-1.5 rounded hover:bg-stone-100 text-stone-600 hover:text-stone-900 transition-colors cursor-pointer shrink-0"
                  aria-label="Close programme note"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="overflow-y-auto p-4 sm:p-6">
                <blockquote className="p-5 sm:p-7 bg-white border-l-4 border-amber-800 border-y border-r border-stone-200 rounded-r shadow-xs space-y-4 text-left">
                  <p className="font-serif italic text-base sm:text-lg text-stone-800 leading-relaxed">
                    &ldquo;This symphony, which is scored for the customary full orchestra, was begun in Italy and finished in October, 1897. It bears the dedication, &lsquo;To My Father.&rsquo; The first movement opens boldly with a theme given out by the trombones to which immediately succeeds a dark, menacing motive by the full orchestra, the first three notes of which, with other material, are afterwards used as the principal theme of the Finale. The two subjects are heard in imitation and in conjunction with varied instrumentation for some bars, when they are interrupted by the trombones sounding a fragment of the first Warning motive, and the Symphony soon passes to the first subject of the Allegro, full of happiness, vitality and ever-increasing energy. The Warning motive again appears as the second subject of the Allegro, and these two subjects constantly conflict through the movement, the composer designating them as the Good and the Evil motives. These motives are treated with every variety of orchestral and contrapuntal device, as if struggling with each other for supremacy, until a climax is reached and the character of the second theme (Warning motive) is changed by appearing for the first time in F major, instead of D minor. A heroic ending is at once indicated. A stretto follows victoriously, the Evil motive sounding (always in the trombones) in the major. The Good overcomes the Evil, and a brilliant Presto brings the movement to a close.
                  </p>
                  <p className="font-serif italic text-base sm:text-lg text-stone-800 leading-relaxed">
                    In the second movement, what may be known as the Fate motive is announced by the strings accompanied by soft chords from the wood-wind. Remorse, terror and retribution arising to a passionate climax of despair are depicted. Utter misery and hopeless depression follow in the picture, the death knell finally sounding from the gong. The middle part of this movement introduces a decided contrast to all this, both in treatment and in tone colors. The notes of the Angelus are heard ringing beneath tender harmonies on the muted strings, telling of hope. This grows until the whole orchestra augments the Hope motive. The three notes from the bells continue the same, B, A, D, through thirty-one bars. Later the strings again take up their plaintive prayer, and the harmonies melt almost to a whisper, typifying a spirit of magnanimity and forgiveness. Fate and the bitterness of conscience again assert themselves, however. Hope disappears, and the Andante ends as it began in D minor.
                  </p>
                  <p className="font-serif italic text-base sm:text-lg text-stone-800 leading-relaxed">
                    Irrepressible revelry and abandon fill the third movement (Scherzo). The youth, roused from his melancholy, joins a band of pleasure-seeking students. Merriment and hilarity continue through the movement, as told by the humorous treatment of the strings to which are given, among other things, a short fugue. The music grows softer and softer, as the revellers disperse, and fragments of the original subject, heard as in the distance, end the movement.
                  </p>
                  <p className="font-serif italic text-base sm:text-lg text-stone-800 leading-relaxed">
                    The finale is the heroic movement of the Symphony, and it overflows with strength and vigor, as if new resolutions and new ambitions were felt. The second subject has a suggestion of love, and the movement is in the Sonata form consistently and thoroughly worked out. Toward the end, the old subject of darkness and evil is heard for the last time, its influence gradually weakening until it is overcome. Bits of the Heroic motive form a fitting Coda to the work.&rdquo;
                  </p>
                  <footer className="mt-4 pt-3 border-t border-stone-200 text-xs font-mono uppercase tracking-widest text-amber-900 font-semibold">
                    — Henry Kimball Hadley
                  </footer>
                </blockquote>
              </div>
            </div>
          </div>
        )}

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
                alt="Henry Kimball Hadley archival image"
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
