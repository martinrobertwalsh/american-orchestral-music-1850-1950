import React,{useState} from 'react';
import {CompactRecordingPage} from './CompactRecordingPage';
import {ArchiveAudioPlayer} from './ArchiveAudioPlayer';
import {ArchivalImageModal} from './ArchivalImageModal';
const asset=(file:string)=>import.meta.env.BASE_URL+'assets/aistudio/'+file;
export function ArthurShepherdPost(){const [snippet,setSnippet]=useState(false);return <CompactRecordingPage><article id="arthur-shepherd-post" className="w-full bg-[#FAF8F5] text-stone-900 py-12 px-4 sm:px-6 lg:px-8">
<h1 className="font-serif text-3xl">Arthur Shepherd (1880–1958)</h1>
<section className="font-serif text-lg leading-relaxed space-y-4">
<p>Arthur Shepherd was an American composer, conductor and teacher, born in Paris, Idaho, in 1880. He studied at the New England Conservatory in Boston, then began his professional career in Salt Lake City as a pianist, teacher and conductor. He later returned to Boston to teach at the conservatory.</p>
<p>After serving as an army bandleader in France during the First World War, Shepherd moved to Cleveland in 1920. He became assistant conductor of the Cleveland Orchestra under Nikolai Sokoloff and edited its programme books. He subsequently taught at Western Reserve University, where he headed the music department, retiring from teaching in 1950.</p>
<p>His music combines a grounding in European concert traditions with an interest in American subjects. His output includes the symphony <strong>Horizons</strong>, overtures, chamber music, songs and choral works. Shepherd died in Cleveland in January 1958.</p>
<p className="text-sm">Biographical source: <a href="https://clevelandartsprize.org/artists/arthur-shepherd/" target="_blank" rel="noreferrer">Cleveland Arts Prize</a>.</p>
</section>
<ArchiveAudioPlayer title="Arthur Shepherd - Overture to a Drama (1919)" src="https://archive.org/download/shepherd-overture-to-a-drama/Shepherd%20Overture%20to%20a%20Drama.mp3" showBack/>
<section data-work-about={0} className="font-serif text-lg leading-relaxed space-y-4">
<h2>Overture to a Drama (1919)</h2>
<button type="button" onClick={()=>setSnippet(true)}>♫ Score snippets</button>
<p><strong>Overture to a Drama</strong> dates from 1919, around the end of Shepherd’s wartime service and shortly before his move to Cleveland. Baker’s Biographical Dictionary lists a Cleveland performance on 27 March 1924. The supplied printed score bears a 1925 copyright notice from C. C. Birchard &amp; Company.</p>
<p>The score begins Allegro energico. Its opening pages bring together rapid woodwind and harp figures, sustained lower strings and a prominent horn entry. The large orchestra includes expanded woodwind and brass, percussion and two harps. These pages introduce the overture’s energetic orchestral character without identifying a particular play or dramatic narrative.</p>
<p className="text-sm">Work details: <a href="https://www.encyclopedia.com/arts/dictionaries-thesauruses-pictures-and-press-releases/shepherd-arthur" target="_blank" rel="noreferrer">Baker’s Biographical Dictionary of Musicians</a> and the supplied score.</p>
</section>
{snippet&&<ArchivalImageModal src={asset('shepherd-overture-score.webp')} title="Overture to a Drama — opening score pages" alt="Opening score pages of Arthur Shepherd’s overture" onClose={()=>setSnippet(false)}/>}
</article></CompactRecordingPage>;}
