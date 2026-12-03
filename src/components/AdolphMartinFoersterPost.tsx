import React from 'react';
const AmericanSamplePost=React.lazy(()=>import('./AmericanSamplePost').then(module=>({default:module.AmericanSamplePost})));
export interface AdolphMartinFoersterPostProps {onBack?:()=>void;isFeatured?:boolean;}
export const AdolphMartinFoersterPost:React.FC<AdolphMartinFoersterPostProps>=({onBack})=><AmericanSamplePost name="Adolph Martin Foerster" dates="1854–1927" work="The Falconer" movements={["Prelude and Part I: Andante con moto","Part II: Moderato andante","Part III: Andante"]} workDate="by 1893" audioSrc="https://archive.org/download/foerster-the-falconer-sample/Foerster%20The%20Falconer%20sample.mp3" onBack={onBack}/>;

