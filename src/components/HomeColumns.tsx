import React from 'react';
import { ARCHIVE_ARTICLES } from './ArchiveTab';
import { TO_FOLLOW_ARTICLES } from './ToFollowTab';

interface HomeColumnsProps {
  onOpenFeatured: () => void;
  onOpenArchive: () => void;
  onOpenToFollow: () => void;
}

export const HomeColumns: React.FC<HomeColumnsProps> = ({
  onOpenFeatured,
  onOpenArchive,
  onOpenToFollow,
}) => {
  return (
    <section
      aria-label="Home Overview"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10"
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 lg:gap-8 items-stretch">
        {/* 1. Featured Post — whole column clickable */}
        <button
          type="button"
          onClick={onOpenFeatured}
          className="group flex flex-col text-left bg-white border border-stone-200/90 hover:border-amber-900/50 rounded-xl p-5 sm:p-6 shadow-[0_14px_32px_-6px_rgba(28,25,23,0.22),0_4px_12px_-2px_rgba(28,25,23,0.12)] transition-colors cursor-pointer h-full"
          title="Open Featured Post: Henry Kimball Hadley"
        >
          <div className="flex items-baseline justify-between gap-2 border-b border-stone-200 pb-2.5 mb-4 w-full">
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 group-hover:text-amber-900 transition-colors tracking-tight">
              Featured Post
            </h2>
            <span className="font-serif text-xs sm:text-sm font-semibold text-amber-900 group-hover:text-amber-950 no-underline transition-colors whitespace-nowrap shrink-0">
              Read article
            </span>
          </div>

          {/* Portrait + Name & Dates */}
          <div className="flex items-start gap-4 sm:gap-5 w-full">
            <div className="w-28 sm:w-32 aspect-3/4 shrink-0 overflow-hidden rounded border border-stone-300/90 group-hover:border-amber-800 bg-stone-100 shadow-[0_10px_20px_-4px_rgba(28,25,23,0.38),0_4px_8px_-2px_rgba(28,25,23,0.22)] transition-all">
              <img
                src={`${import.meta.env.BASE_URL}assets/aistudio/hadley_portrait.webp?v=1`}
                alt="Henry Kimball Hadley (1871–1937)"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top filter grayscale contrast-105 group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            <div className="min-w-0 flex-1 pt-0.5">
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 group-hover:text-amber-900 transition-colors leading-snug">
                Henry Kimball Hadley
              </h3>
              <p className="font-serif text-sm sm:text-base text-stone-500 tabular-nums mt-1">
                1871–1937
              </p>
              <p className="font-serif italic text-xs sm:text-sm text-amber-900/90 mt-1.5 leading-snug">
                Symphony No. 1, &ldquo;Youth and Life&rdquo; &middot; Symphonic Fantasia
              </p>
            </div>
          </div>

          {/* Opening Paragraph */}
          <div className="mt-5 pt-4 border-t border-stone-200/70 w-full font-serif text-sm sm:text-[15px] text-stone-600 leading-relaxed">
            <p>
              Henry Kimball Hadley (1871–1937) was an American composer and conductor whose career helped establish orchestral music in the United States. Born in Somerville, Massachusetts, on 20 December 1871, he received his earliest musical training from his father before studying composition with George Whitefield Chadwick. Further studies took him to Vienna, where he worked with Eusebius Mandyczewski, and later to Munich to study with Ludwig Thuille.
            </p>
          </div>
        </button>

        {/* 2. Full Works — whole column clickable */}
        <button
          type="button"
          onClick={onOpenArchive}
          className="group flex flex-col text-left bg-white border border-stone-200/90 hover:border-amber-900/50 rounded-xl p-5 sm:p-6 shadow-[0_14px_32px_-6px_rgba(28,25,23,0.22),0_4px_12px_-2px_rgba(28,25,23,0.12)] transition-colors cursor-pointer h-full"
          title="Open Full Works section"
        >
          <div className="flex items-baseline justify-between gap-2 border-b border-stone-200 pb-2.5 mb-4 w-full">
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 group-hover:text-amber-900 transition-colors tracking-tight">
              Full Works{' '}
              <span className="font-normal text-stone-500 text-base sm:text-lg">
                &ndash; all complete works
              </span>
            </h2>
            <span className="font-serif text-xs sm:text-sm font-semibold text-amber-900 group-hover:text-amber-950 no-underline transition-colors whitespace-nowrap shrink-0">
              View all ({ARCHIVE_ARTICLES.length})
            </span>
          </div>

          <div className="space-y-3.5 w-full">
            {ARCHIVE_ARTICLES.slice(0, 3).map((article) => (
              <div
                key={article.id}
                className="w-full bg-[#FAF8F5]/75 border border-stone-200/80 group-hover:border-amber-900/30 rounded-lg p-3.5 transition-colors flex items-center gap-4"
              >
                <div className="w-16 sm:w-[70px] aspect-3/4 shrink-0 overflow-hidden rounded border border-stone-300/90 group-hover:border-amber-800 bg-stone-100 shadow-[0_10px_20px_-4px_rgba(28,25,23,0.45),0_4px_8px_-2px_rgba(28,25,23,0.28)] transition-all">
                  {article.image ? (
                    <img
                      src={article.image}
                      alt={`${article.name} (${article.dates})`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top filter grayscale contrast-105 group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-b from-stone-100 to-stone-200/80 flex flex-col items-center justify-center p-1 text-center">
                      <span className="font-serif text-base sm:text-lg font-bold tracking-widest text-stone-700">
                        {article.name
                          .split(' ')
                          .map((part) => part.replace(/^[^A-Za-zÀ-ÖØ-öø-ÿ]+/, '')[0] || '')
                          .join('')}
                      </span>
                    </div>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="font-serif text-lg sm:text-xl font-bold text-stone-900 group-hover:text-amber-900 transition-colors leading-snug truncate">
                    {article.name}
                  </div>
                  <p className="font-serif text-sm text-stone-500 tabular-nums mt-0.5">
                    {article.dates}
                  </p>
                  {article.notableWork && (
                    <p className="font-serif italic text-xs sm:text-sm text-amber-900/90 mt-1 leading-snug line-clamp-2">
                      {article.notableWork}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </button>

        {/* 3. Samples — whole column clickable */}
        <button
          type="button"
          onClick={onOpenToFollow}
          className="group flex flex-col text-left bg-white border border-stone-200/90 hover:border-amber-900/50 rounded-xl p-5 sm:p-6 shadow-[0_14px_32px_-6px_rgba(28,25,23,0.22),0_4px_12px_-2px_rgba(28,25,23,0.12)] transition-colors cursor-pointer h-full"
          title="Open Samples section"
        >
          <div className="flex items-baseline justify-between gap-2 border-b border-stone-200 pb-2.5 mb-4 w-full">
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 group-hover:text-amber-900 transition-colors tracking-tight">
              Samples{' '}
              <span className="font-normal text-stone-500 text-base sm:text-lg">
                &ndash; for future completion
              </span>
            </h2>
            <span className="font-serif text-xs sm:text-sm font-semibold text-amber-900 group-hover:text-amber-950 no-underline transition-colors whitespace-nowrap shrink-0">
              View all ({TO_FOLLOW_ARTICLES.length})
            </span>
          </div>

          <div className="space-y-3.5 w-full">
            {TO_FOLLOW_ARTICLES.slice(0, 3).map((article) => (
              <div
                key={article.id}
                className="w-full bg-[#FAF8F5]/75 border border-stone-200/80 group-hover:border-amber-900/30 rounded-lg p-3.5 transition-colors flex items-center gap-4"
              >
                <div className="w-16 sm:w-[70px] aspect-3/4 shrink-0 overflow-hidden rounded border border-stone-300/90 group-hover:border-amber-800 bg-stone-100 shadow-[0_10px_20px_-4px_rgba(28,25,23,0.45),0_4px_8px_-2px_rgba(28,25,23,0.28)] transition-all">
                  {article.image ? (
                    <img
                      src={article.image}
                      alt={`${article.name} (${article.dates})`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top filter grayscale contrast-105 group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-b from-stone-100 to-stone-200/80 flex flex-col items-center justify-center p-1 text-center">
                      <span className="font-serif text-base sm:text-lg font-bold tracking-widest text-stone-700">
                        {article.name
                          .split(' ')
                          .map((part) => part.replace(/^[^A-Za-zÀ-ÖØ-öø-ÿ]+/, '')[0] || '')
                          .join('')}
                      </span>
                    </div>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="font-serif text-lg sm:text-xl font-bold text-stone-900 group-hover:text-amber-900 transition-colors leading-snug truncate">
                    {article.name}
                  </div>
                  <p className="font-serif text-sm text-stone-500 tabular-nums mt-0.5">
                    {article.dates}
                  </p>
                  {article.notableWork && (
                    <p className="font-serif italic text-xs sm:text-sm text-amber-900/90 mt-1 leading-snug line-clamp-2">
                      {article.notableWork}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </button>
      </div>
    </section>
  );
};
