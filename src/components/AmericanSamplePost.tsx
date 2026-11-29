import React from 'react';
import {ArrowLeft} from 'lucide-react';
import {FramedYouTubePlayer} from './FramedYouTubePlayer';
import {useYouTubeWorkPlayer} from '../utils/youtubePlayer';
export function AmericanSamplePost({name,dates,work,workDate,videoId,onBack,scoreNote}:{name:string;dates:string;work:string;workDate?:string;videoId:string;scoreNote?:string;onBack?:()=>void}){
 const player=useYouTubeWorkPlayer(videoId);
 return <article className="w-full bg-[#FAF8F5] py-12 px-4 sm:px-6 lg:px-8"><div className="max-w-4xl mx-auto text-center"><header className="mb-8 pb-6 border-b border-stone-200"><h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold">{name} ({dates})</h1></header><h2 className="font-serif text-2xl sm:text-3xl font-bold mb-6">{work}{workDate&&` (${workDate})`}</h2>{scoreNote&&<blockquote className="max-w-2xl mx-auto mb-8 p-5 sm:p-6 bg-white border-l-4 border-amber-800 border-y border-r border-stone-200 rounded-r text-left"><p className="font-serif text-base sm:text-lg font-semibold mb-3">Note from inside the score:</p><p className="font-serif text-base sm:text-lg italic leading-relaxed">{scoreNote}</p></blockquote>}<FramedYouTubePlayer player={player} iframeId={`sample-${videoId}`} title={`${name} — ${work}`} caption={null} className="max-w-[25.2rem] mx-auto mt-4" aspectClassName="aspect-square"/>{onBack&&<button type="button" onClick={onBack} className="mt-10 inline-flex items-center gap-2 px-5 py-2.5 bg-stone-900 text-stone-100 rounded-lg font-serif text-sm font-semibold cursor-pointer"><ArrowLeft className="w-4 h-4 text-amber-300"/>Back to Samples</button>}</div></article>;
}




