import React from 'react';
import {AmericanSamplePost} from './AmericanSamplePost';
export interface EdnaFridaPietschPostProps {onBack?:()=>void;isFeatured?:boolean;}
export const EdnaFridaPietschPost:React.FC<EdnaFridaPietschPostProps>=({onBack})=><AmericanSamplePost name="Edna Frida Pietsch" dates="1894–1982" work="Symphony in A major" workDate="Undated" scoreNote={"Symphony in A Major by ‘Bobdonrica’ was rehearsed some years ago - but never performed - due to the death of the conductor. This accounts for the blue pencil markings in the score."} videoId="wRZSXh4h2kg" onBack={onBack}/>;
