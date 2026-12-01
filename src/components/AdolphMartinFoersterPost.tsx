import React from 'react';
const AmericanSamplePost=React.lazy(()=>import('./AmericanSamplePost').then(module=>({default:module.AmericanSamplePost})));
export interface AdolphMartinFoersterPostProps {onBack?:()=>void;isFeatured?:boolean;}
export const AdolphMartinFoersterPost:React.FC<AdolphMartinFoersterPostProps>=({onBack})=><AmericanSamplePost name="Adolph Martin Foerster" dates="1854–1927" work="The Falconer" workDate="by 1893" videoId="wyTpFM7uWp8" onBack={onBack}/>;

