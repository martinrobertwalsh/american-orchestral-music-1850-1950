import React, { useState, useEffect, useRef } from 'react';
import { GeorgeWhitefieldChadwickPost } from './GeorgeWhitefieldChadwickPost';
import { AdolfWeidigPost } from './AdolfWeidigPost';
import { LudwigBonvinPost } from './LudwigBonvinPost';
import { CardsCarousel, CarouselCard } from './CardsCarousel';
import { trackPage } from '../lib/analytics';

export interface ArchiveArticle {
  id: string;
  name: string;
  dates: string;
  image: string;
  quote: string;
  notableWork: string;
  tags: string[];
}

export const ARCHIVE_ARTICLES: ArchiveArticle[] = [
  {
    id: 'chadwick',
    name: 'George Whitefield Chadwick',
    dates: '1854–1931',
    image: `${import.meta.env.BASE_URL}assets/aistudio/chadwick_portrait.webp?v=1`,
    quote: '“Symphony No. 1 in C major”',
    notableWork: 'Symphony No. 1 in C major (1882)',
    tags: [
      'George Whitefield Chadwick',
      'Symphony No. 1',
      'Rip Van Winkle',
      'Symphonic Sketches',
      'Tam O’Shanter',
      'Boston',
      'New England Conservatory'
    ]
  },
  {
    id: 'weidig',
    name: 'Adolf Weidig',
    dates: '1867–1931',
    image: `${import.meta.env.BASE_URL}assets/aistudio/weidig_portrait.webp?v=1`,
    quote: '“Symphony in E-flat major (1890)”',
    notableWork: 'Symphony in E-flat major (1890)',
    tags: [
      'Adolf Weidig',
      'Symphony in E-flat major',
      'Semiramis',
      'Three Episodes',
      'Chicago Symphony Orchestra',
      'American Conservatory of Music'
    ]
  },
  {
    id: 'bonvin',
    name: 'Ludwig Bonvin',
    dates: '1850–1939',
    image: `${import.meta.env.BASE_URL}assets/aistudio/bonvin_portrait.webp?v=1`,
    quote: '“Symphony in G minor (1902)”',
    notableWork: 'Symphony in G minor (1902)',
    tags: [
      'Ludwig Bonvin',
      'Symphony in G minor',
      'Canisius College',
      'Buffalo',
      'Gregorian chant',
      'Late Romantic'
    ]
  }
];

export interface ArchiveTabProps {
  initialArticleId?: string | null;
}

export const ArchiveTab: React.FC<ArchiveTabProps> = ({ initialArticleId = null }) => {
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(initialArticleId);
  const lastTrackedIdRef = useRef<string | null>(null);

  useEffect(() => {
    if (!selectedArticleId) {
      lastTrackedIdRef.current = null;
      return;
    }
    if (lastTrackedIdRef.current === selectedArticleId) return;
    lastTrackedIdRef.current = selectedArticleId;
    const article = ARCHIVE_ARTICLES.find((a) => a.id === selectedArticleId);
    const title = article
      ? `${article.name} (${article.dates}) — Forgotten Composers`
      : `${selectedArticleId} — Forgotten Composers`;
    trackPage(`/archive/${selectedArticleId}`, title);
  }, [selectedArticleId]);

  // Convert to CarouselCard items
  const archiveCards: CarouselCard[] = ARCHIVE_ARTICLES.map((a) => ({
    ...a,
    category: 'archive'
  }));

  const handleBackToCarousel = () => {
    setSelectedArticleId(null);
    window.scrollTo({ top: 380, behavior: 'smooth' });
  };

  // Selected Article Views
  if (selectedArticleId === 'chadwick') {
    return <GeorgeWhitefieldChadwickPost onBack={handleBackToCarousel} />;
  }
  if (selectedArticleId === 'weidig') {
    return <AdolfWeidigPost onBack={handleBackToCarousel} />;
  }
  if (selectedArticleId === 'bonvin') {
    return <LudwigBonvinPost onBack={handleBackToCarousel} />;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header bar: Centred title on the page */}
      <div className="border-b border-stone-200/80 pb-4 text-center">
        <h2 className="font-serif text-2xl sm:text-3xl font-bold tracking-wide text-amber-900">
          ARCHIVE <span className="font-normal text-stone-500 text-xl sm:text-2xl">– all complete works</span>
        </h2>
      </div>

      {/* Scrolling Carousel with archive cards */}
      <CardsCarousel
        cards={archiveCards}
        centerControls={true}
        showAlphaIndex={true}
        alphaIndexTitle="Archive Composers (A–Z)"
        onSelectCard={(id) => {
          setSelectedArticleId(id);
          window.scrollTo({ top: 380, behavior: 'smooth' });
        }}
      />
    </div>
  );
};
