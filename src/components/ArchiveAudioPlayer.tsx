import React,{useEffect,useRef,useState} from 'react';
import {Volume2} from 'lucide-react';
import {pauseOtherAudios} from '../utils/audioFade';
import {registerNavigationPlayer} from '../utils/navigationAudioFade';

/** Direct Internet Archive audio, with native controls and the site's exit fade. */
export function ArchiveAudioPlayer({className='',title,src}:{className?:string;title:string;src:string}){
 const audio=useRef<HTMLAudioElement>(null);
 const [loading,setLoading]=useState(false),[error,setError]=useState('');
 useEffect(()=>registerNavigationPlayer(()=>({
  isPlaying:!!audio.current&&!audio.current.paused,
  isBuffering:false,isMuted:audio.current?.muted??false,
  volume:(audio.current?.volume??1)*100,
  pause:()=>audio.current?.pause(),
  setUserVolume:value=>{if(audio.current)audio.current.volume=Math.max(0,Math.min(1,value/100));}
 })),[]);
 const toggle=()=>{
  const element=audio.current;if(!element)return;
  if(!element.paused){element.pause();return;}
  setError('');setLoading(true);pauseOtherAudios(element);
  if(element.error)element.load();
  element.play().catch(()=>{setLoading(false);setError('Playback could not start. Please try again.');});
 };
 return <div className={`archive-audio-player w-full max-w-md text-left ${className}`}>
  <div className="rounded-lg border border-[#b08a36] bg-white p-3.5 sm:p-4">
   <h2 className="font-serif text-lg tracking-wider text-amber-900 mb-2">AUDIO REALISATION ♫</h2>
   <button type="button" onClick={toggle} className="w-full flex items-center justify-between gap-3 rounded border border-stone-300 bg-[#FAF8F5] p-3 text-left font-serif text-lg cursor-pointer" aria-label={`Play or pause ${title}`}>
    <span>{title}</span><span className="flex items-center gap-2 shrink-0"><span role="status" className="text-xs text-amber-900">{loading?'LOADING…':''}</span><Volume2 size={18}/></span>
   </button>
   <audio ref={audio} src={src} preload="metadata" controls aria-label={title} className="w-full mt-3" onPlay={()=>pauseOtherAudios(audio.current)} onPlaying={()=>setLoading(false)} onWaiting={()=>setLoading(true)} onPause={()=>setLoading(false)} onEnded={()=>setLoading(false)} onError={()=>{setLoading(false);setError('Recording unavailable. Please try again shortly.');}}/>
   {error&&<p role="alert" className="mt-2 text-sm text-amber-900">{error} <button type="button" onClick={toggle} className="underline cursor-pointer">Retry</button></p>}
  </div>
 </div>;
}
