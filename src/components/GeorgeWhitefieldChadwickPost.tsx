import {NewEnglandConservatoryLink} from './NewEnglandConservatoryLink';
import {CompactRecordingPage} from './CompactRecordingPage';
import {ArchiveAudioPlayer} from './ArchiveAudioPlayer';
import React, { useState } from 'react';
import { ArrowUp, ArrowLeft, Play, Volume2, ZoomIn } from 'lucide-react';
import { QuaversIcon } from './QuaversIcon';

import { ScoreSnippetTrigger } from './ScoreSnippetTrigger';




interface SymphonyMovement {
  num: number;
  label: string;
  timeStr: string;
  time: number;
}

const CHADWICK_SYMPHONY_MOVEMENTS: SymphonyMovement[] = [
  { num: 1, label: '1st mov', timeStr: '00:00', time: 0 },
  { num: 2, label: '2nd mov', timeStr: '14:06', time: 846.13225 },
  { num: 3, label: '3rd mov', timeStr: '20:41', time: 1241.182063 },
  { num: 4, label: '4th mov', timeStr: '30:01', time: 1801.717584 },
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
  const portraitSrc = `${import.meta.env.BASE_URL}assets/aistudio/chadwick_portrait.webp?v=1`;
  const symphonyCoverSrc = `${import.meta.env.BASE_URL}assets/aistudio/snippet_e0c9c32b.jpg`;



  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <CompactRecordingPage><article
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
          

          <div className="flex-1 min-w-0 w-full flex flex-col gap-5">
            {/* Audio Realisation Work-Page Selector */}
            <p className="font-serif text-stone-800 text-lg sm:text-xl leading-relaxed text-left first-letter:text-5xl first-letter:font-bold first-letter:text-stone-900 first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none">
              George Whitefield Chadwick was an American composer, organist and teacher who helped shape Boston&rsquo;s musical life in the late Romantic era. Born in Lowell, Massachusetts, he studied with Carl Reinecke and Salomon Jadassohn in Leipzig and with Josef Rheinberger in Munich. He returned to Boston in 1880 and became director of the <NewEnglandConservatoryLink/> in 1897.
            </p>
          </div>
        </div>

        {/* Biographical Narrative Continued */}
        <div className="font-serif text-stone-800 text-lg sm:text-xl leading-relaxed space-y-6 mt-4 text-left">
          <p>
            Chadwick wrote three symphonies, five string quartets, operas and choral music. His orchestral works include the overture <em>Rip Van Winkle</em>, <em>Symphonic Sketches</em>, and the tone poem <em>Tam O&rsquo;Shanter</em>. In these works, he brought the orchestral techniques he learned in Germany to subjects ranging from American folklore to Robert Burns.
          </p>
        </div>

        {/* Work Page — Symphony No. 1 in C major */}
        <section data-work-about={0} data-work-movements={["Lento – Allegro molto e sostenuto","Allegro molto vivace","Adagio molto espressivo","Finale: Allegro moderato"]}
          id="chadwick-symphony-1"
          className="mt-14 pt-8 border-t-2 border-stone-300/70 scroll-mt-20"
        >
          <div className="text-center mb-8 pb-6 border-b border-stone-200">

            <div className="font-serif text-stone-800 text-lg sm:text-xl leading-relaxed space-y-6 text-left mb-8">
              <p>
                Chadwick completed his First Symphony in November 1881, little more than a year after returning from Germany. He conducted the Harvard Musical Association orchestra in the premiere at the Boston Museum on 23 February 1882. The four-movement work is an early example of how he brought his German training to Boston&rsquo;s concert life.
              </p>
            </div>

            {/* Internet Archive audio recording */}
            <ArchiveAudioPlayer title="Symphony No. 1 in C major (1882)" src="https://archive.org/download/chadwick-symphony-no-1/Chadwick%20Symphony%20No%201.mp3" showBack movements={CHADWICK_SYMPHONY_MOVEMENTS} />

            {/* Interactive Movement Timestamp Buttons */}


          </div>

          {/* Symphony No. 1 Manuscript Score Excerpt Popup */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <ScoreSnippetTrigger
              src={symphonyCoverSrc}
              alt="George Whitefield Chadwick, Symphony No. 1 in C major — manuscript score excerpt"
              buttonLabel="SCORE SNIPPET"
              modalTitle="Manuscript score excerpt"
              modalSubtitle="Symphony No. 1 in C major"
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
    </article></CompactRecordingPage>
  );
};
