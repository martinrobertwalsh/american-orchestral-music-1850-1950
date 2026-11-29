import {VictorKolarPost} from './VictorKolarPost';
import React, { useState, useEffect, useRef } from 'react';
import { EdnaFridaPietschPost } from './EdnaFridaPietschPost';
import { AdolphMartinFoersterPost } from './AdolphMartinFoersterPost';
import { CardsCarousel, CarouselCard } from './CardsCarousel';
import { trackPage } from '../lib/analytics';

export interface ToFollowArticle {
  id: string;
  name: string;
  dates: string;
  image: string;
  quote: string;
  notableWork: string;
  tags: string[];
}

export const TO_FOLLOW_ARTICLES: ToFollowArticle[] = [
  {id:'kolar',name:'Victor Kolar',dates:'1888–1957',image:`${import.meta.env.BASE_URL}assets/aistudio/victor_kolar_portrait.webp`,quote:'“Americana — Opening”',notableWork:'Americana (Sample)',tags:['Victor Kolar','Americana']},
  {
    id: 'pietsch',
    name: 'Edna Frida Pietsch',
    dates: '1894–1982',
    image: `${import.meta.env.BASE_URL}assets/aistudio/pietsch_portrait.webp?v=1`,
    quote: '“Symphony in A major — Opening of 1st movement”',
    notableWork: 'Symphony in A major (Sample)',
    tags: [
      'Edna Frida Pietsch',
      'Symphony in A major',
      'Milwaukee',
      'Wisconsin Conservatory of Music',
      'Chicago Symphony Orchestra',
      'Late Romantic'
    ]
  },
  {
    id: 'foerster',
    name: 'Adolph Martin Foerster',
    dates: '1854–1927',
    image: `${import.meta.env.BASE_URL}assets/aistudio/foerster_portrait.webp?v=1`,
    quote: '“The Falconer — Opening”',
    notableWork: 'The Falconer (Sample)',
    tags: [
      'Adolph Martin Foerster',
      'Pittsburgh',
      'Leipzig Conservatory',
      'Thusnelda',
      'The Falconer',
      'Festival March',
      'Late Romantic'
    ]
  }
];

export interface ToFollowTabProps {
  initialArticleId?: string | null;
}

export const ToFollowTab: React.FC<ToFollowTabProps> = ({ initialArticleId = null }) => {
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(initialArticleId);
  const lastTrackedIdRef = useRef<string | null>(null);

  useEffect(() => {
    if (!selectedArticleId) {
      lastTrackedIdRef.current = null;
      return;
    }
    if (lastTrackedIdRef.current === selectedArticleId) return;
    lastTrackedIdRef.current = selectedArticleId;
    const article = TO_FOLLOW_ARTICLES.find((a) => a.id === selectedArticleId);
    const title = article
      ? `${article.name} (${article.dates}) — Forgotten Composers`
      : `${selectedArticleId} — Forgotten Composers`;
    trackPage(`/to-follow/${selectedArticleId}`, title);
  }, [selectedArticleId]);

  // Convert to CarouselCard items
  const toFollowCards: CarouselCard[] = TO_FOLLOW_ARTICLES.map((a) => ({
    ...a,
    category: 'to-follow'
  }));

  const handleBackToCarousel = () => {
    setSelectedArticleId(null);
    window.scrollTo({ top: 380, behavior: 'smooth' });
  };

  // Selected Article Views
  if (selectedArticleId === 'kolar') return <VictorKolarPost onBack={handleBackToCarousel} />;
  if (selectedArticleId === 'pietsch') {
    return <EdnaFridaPietschPost onBack={handleBackToCarousel} />;
  }
  if (selectedArticleId === 'foerster') {
    return <AdolphMartinFoersterPost onBack={handleBackToCarousel} />;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header bar: Centred title on the page */}
      <div className="border-b border-stone-200/80 pb-4 text-center">
        <h2 className="font-serif text-xl sm:text-2xl font-bold tracking-wide text-amber-900">
          SAMPLES <span className="font-normal text-stone-500 text-lg sm:text-xl">&ndash; for consideration</span>
        </h2>
      </div>

      {/* Scrolling Carousel with to-follow cards with centred controls */}
      <CardsCarousel
        cards={toFollowCards}
        centerControls={true}
        onSelectCard={(id) => {
          setSelectedArticleId(id);
          window.scrollTo({ top: 380, behavior: 'smooth' });
        }}
      />
    </div>
  );
};

