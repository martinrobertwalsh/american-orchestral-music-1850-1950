import React from 'react';
const AmericanSamplePost=React.lazy(()=>import('./AmericanSamplePost').then(module=>({default:module.AmericanSamplePost})));
export function VictorKolarPost({onBack}:{onBack:()=>void}){return <AmericanSamplePost name="Victor Kolar" dates="1888–1957" work="Americana" workDate="1912" videoId="cVmR7Pu4qAw" onBack={onBack}/>;}

