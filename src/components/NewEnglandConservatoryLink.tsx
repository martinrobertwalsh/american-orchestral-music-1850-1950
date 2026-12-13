import React, {useRef} from 'react';
import {X} from 'lucide-react';

export function NewEnglandConservatoryLink(){
 const dialog=useRef<HTMLDialogElement>(null);
 const image=import.meta.env.BASE_URL+'assets/new-england-conservatory.png';
 return <><a href={image} aria-haspopup="dialog" className="text-amber-900 underline underline-offset-4 hover:text-amber-700" onClick={event=>{event.preventDefault();dialog.current?.showModal();}}>New England Conservatory</a><dialog ref={dialog} aria-labelledby="new-england-conservatory-title" className="m-auto w-[calc(100%-2rem)] max-w-[526px] max-h-[90dvh] overflow-y-auto rounded-lg border border-[#bda77e] bg-[#FAF8F5] p-0 text-stone-900 shadow-2xl backdrop:bg-stone-950/75" onKeyDown={event=>{if(event.key==='Escape'){event.preventDefault();event.stopPropagation();dialog.current?.close();}}} onClick={event=>{if(event.target===event.currentTarget){const bounds=event.currentTarget.getBoundingClientRect();if(event.clientX<bounds.left||event.clientX>bounds.right||event.clientY<bounds.top||event.clientY>bounds.bottom)dialog.current?.close();}}}>
 <div className="flex items-center justify-between gap-4 border-b border-stone-200 px-4 py-3"><h3 id="new-england-conservatory-title" className="font-serif text-xl">New England Conservatory</h3><button autoFocus type="button" aria-label="Close New England Conservatory photograph" onClick={()=>dialog.current?.close()} className="cursor-pointer rounded p-2 hover:bg-stone-100"><X className="size-6"/></button></div>
 <figure className="m-0 p-3"><img width={500} height={296} src={image} alt="Historic New England Conservatory ensemble photograph" className="mx-auto max-h-[72dvh] w-auto max-w-full object-contain"/><figcaption className="pt-2 text-center font-serif text-base">New England Conservatory</figcaption></figure>
 </dialog></>;
}
