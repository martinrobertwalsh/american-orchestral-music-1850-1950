import React from 'react';
import {AmericanSamplePost} from './AmericanSamplePost';
export interface EdnaFridaPietschPostProps {onBack?:()=>void;isFeatured?:boolean;}
export const EdnaFridaPietschPost:React.FC<EdnaFridaPietschPostProps>=({onBack})=><AmericanSamplePost name="Edna Frida Pietsch" dates="1894–1982" work="Symphony in A major" videoId="wRZSXh4h2kg" onBack={onBack}/>;
