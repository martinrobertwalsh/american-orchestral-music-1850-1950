import {withoutSymphonyKeysInText} from '../utils/symphonyTitleText';
import {withoutSymphonyKey} from '../utils/symphonyTitle.mjs';
import React, { useEffect, useState } from 'react';
import { Music, X } from 'lucide-react';

export interface ScoreSnippetTriggerProps {
  src: string;
  alt: string;
  buttonLabel?: string;
  modalTitle?: string;
  modalSubtitle?: React.ReactNode;
}

export const ScoreSnippetTrigger: React.FC<ScoreSnippetTriggerProps> = ({
  src,
  alt,
  buttonLabel = 'SCORE SNIPPET',
  modalTitle = 'Score Snippet',
  modalSubtitle,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center gap-2.5 px-6 py-3 bg-white hover:bg-amber-50/70 border border-stone-300 hover:border-amber-800/60 rounded-lg shadow-xs hover:shadow-sm font-serif text-base sm:text-lg font-semibold text-amber-900 hover:text-amber-950 transition-all cursor-pointer group"
      >
        <Music className="w-5 h-5 text-amber-800 shrink-0" />
        <span className="underline decoration-amber-800/40 underline-offset-4 group-hover:decoration-amber-900">
          {buttonLabel}
        </span>
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 cursor-pointer"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="bg-[#FAF8F5] border-2 border-[#765B37] rounded-lg max-w-4xl w-full max-h-[92vh] flex flex-col shadow-2xl overflow-hidden cursor-default text-left"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={modalTitle}
          >
            <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 bg-white border-b border-stone-200 shrink-0">
              <div className="min-w-0">
                <h3 className="font-serif text-lg sm:text-xl font-bold text-stone-900 leading-snug">
                  {modalTitle}
                </h3>
                {modalSubtitle && (
                  <p className="font-serif italic text-xs sm:text-sm text-stone-600">
                    {withoutSymphonyKeysInText(modalSubtitle)}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1.5 -mr-1.5 rounded text-stone-600 hover:text-amber-800 transition-colors cursor-pointer shrink-0"
                aria-label="Close score excerpt"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-y-auto p-3 sm:p-5 bg-[#FAF8F5]">
              <div className="bg-white p-2 sm:p-3 rounded border border-stone-200 shadow-2xs">
                <img
                  src={src}
                  alt={withoutSymphonyKey(alt)}
                  className="w-full h-auto max-h-[76vh] object-contain mx-auto block"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

