import React from 'react';
const AmericanSamplePost=React.lazy(()=>import('./AmericanSamplePost').then(module=>({default:module.AmericanSamplePost})));
export interface EdnaFridaPietschPostProps {onBack?:()=>void;isFeatured?:boolean;}
export const EdnaFridaPietschPost:React.FC<EdnaFridaPietschPostProps>=({onBack})=><AmericanSamplePost name="Edna Frida Pietsch" dates="1894–1982" work="Symphony in A major" workDate="Undated" scoreNote={"Symphony in A Major by ‘Bobdonrica’ was rehearsed some years ago - but never performed - due to the death of the conductor."} audioSrc="https://archive.org/download/pietsch-symphony-sample/1st%20movPIETSCH%20sample.mp3" onBack={onBack}/>;


