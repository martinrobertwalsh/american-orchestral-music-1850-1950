import React from 'react';
import {AmericanSamplePost} from './AmericanSamplePost';
export interface AdolphMartinFoersterPostProps {onBack?:()=>void;isFeatured?:boolean;}
export const AdolphMartinFoersterPost:React.FC<AdolphMartinFoersterPostProps>=({onBack})=><AmericanSamplePost name="Adolph Martin Foerster" dates="1854–1927" work="The Falconer, Op. 31" workDate="by 1893" videoId="wyTpFM7uWp8" onBack={onBack}/>;

