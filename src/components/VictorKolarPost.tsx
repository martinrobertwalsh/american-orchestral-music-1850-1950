import React from 'react';
import {ArrowLeft} from 'lucide-react';
import {FramedYouTubePlayer} from './FramedYouTubePlayer';
import {useYouTubeWorkPlayer} from '../utils/youtubePlayer';
export function VictorKolarPost({onBack}:{onBack:()=>void}){
 const player=useYouTubeWorkPlayer('3eqyGqr59Bc');
 return <article className="w-full bg-[#FAF8F5] py-12 px-4 sm:px-6 lg:px-8"><div className="max-w-4xl mx-auto"><header className="text-center mb-8 pb-6 border-b border-stone-200"><h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold">Victor Kolar (1888–1957)</h1></header><figure className="w-40 sm:w-44 md:w-48 mx-auto p-2.5 bg-white border-2 border-stone-300 rounded shadow-md"><img src={`${import.meta.env.BASE_URL}assets/aistudio/victor_kolar_portrait.webp`} alt="Victor Kolar" className="w-full h-auto"/><figcaption className="mt-2 text-center font-serif font-bold">Victor Kolar</figcaption></figure><section className="mt-10 text-center"><h2 className="font-serif text-2xl sm:text-3xl font-bold mb-3">Americana</h2><p className="font-serif text-lg mb-6">Sample — Opening</p><FramedYouTubePlayer player={player} iframeId="kolar-americana-player" title="Victor Kolar — Americana sample" caption="Americana — opening sample" aspectClassName="aspect-square"/></section><div className="mt-12 text-center"><button type="button" onClick={onBack} className="inline-flex items-center gap-2 px-5 py-2.5 bg-stone-900 text-stone-100 rounded-lg font-serif text-sm font-semibold cursor-pointer"><ArrowLeft className="w-4 h-4 text-amber-300"/>Back to Samples</button></div></div></article>;
}
