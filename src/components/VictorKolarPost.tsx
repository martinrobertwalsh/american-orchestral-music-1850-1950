import React from 'react';
const AmericanSamplePost=React.lazy(()=>import('./AmericanSamplePost').then(module=>({default:module.AmericanSamplePost})));
export function VictorKolarPost({onBack}:{onBack:()=>void}){return <AmericanSamplePost name="Victor Kolar" dates="1888–1957" work="Americana" movements={["Andante molto placido","Allegro","Molto moderato, ben ritmato","Allegro moderato"]} workDate="1912" audioSrc="https://archive.org/download/kolar-americana-sample/Kolar%20Americana%20sample.mp3" onBack={onBack}/>;}

