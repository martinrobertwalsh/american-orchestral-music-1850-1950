const ArthurShepherdPost=React.lazy(()=>import('./ArthurShepherdPost').then(module=>({default:module.ArthurShepherdPost})));
const HenryKimballHadleyPost=React.lazy(()=>import('./HenryKimballHadleyPost').then(module=>({default:module.HenryKimballHadleyPost})));
import React, { useState, useEffect, useRef } from 'react';
const GeorgeWhitefieldChadwickPost=React.lazy(()=>import('./GeorgeWhitefieldChadwickPost').then(module=>({default:module.GeorgeWhitefieldChadwickPost})));
const AdolfWeidigPost=React.lazy(()=>import('./AdolfWeidigPost').then(module=>({default:module.AdolfWeidigPost})));
const LudwigBonvinPost=React.lazy(()=>import('./LudwigBonvinPost').then(module=>({default:module.LudwigBonvinPost})));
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
 {id:'arthur-shepherd',name:'Arthur Shepherd',dates:'1880–1958',image:import.meta.env.BASE_URL+'assets/aistudio/arthur-shepherd.webp',quote:'',notableWork:'Overture to a Drama (1919)',tags:['Arthur Shepherd','Overture to a Drama','Cleveland']},
 {id:'hadley',name:'Henry Kimball Hadley',dates:'1871–1937',image:import.meta.env.BASE_URL+'assets/aistudio/hadley_portrait.webp?v=1',quote:'',notableWork:'Symphony No. 1 — Youth and Life (1897) · Symphonic Fantasia (1904)',tags:['Henry Kimball Hadley']},
  {
    id: 'chadwick',
    name: 'George Whitefield Chadwick',
    dates: '1854–1931',
    image: `${import.meta.env.BASE_URL}assets/aistudio/chadwick_portrait.webp?v=1`,
    quote: '“Symphony No. 1 in C major”',
    notableWork: 'Symphony No. 1 (1882)',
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
    notableWork: 'Symphony (1890)',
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
    notableWork: 'Symphony (1902)',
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

 if(selectedArticleId==='arthur-shepherd')return <ArthurShepherdPost/>;
 if(selectedArticleId==='hadley')return <HenryKimballHadleyPost onBack={handleBackToCarousel}/>;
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
    <div className="w-full min-w-0">
      {/* Scrolling Carousel with archive cards */}
      <CardsCarousel
        cards={archiveCards}
        centerControls={true}
        showAlphaIndex={true}
        alphaIndexTitle="Full Works Composers (A–Z)"
        onSelectCard={(id) => {
          setSelectedArticleId(id);
          window.scrollTo({ top: 380, behavior: 'smooth' });
        }}
      />
    </div>
  );
};
