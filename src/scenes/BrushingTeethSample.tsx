import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, interpolate} from 'remotion';
import {Character} from '../components/Character';

const Scene: React.FC<{title:string;subtitle:string;bg:string}> = ({title,subtitle,bg}) => {
 const f=useCurrentFrame();
 const opacity=interpolate(f,[0,15],[0,1],{extrapolateRight:'clamp'});
 return <AbsoluteFill style={{background:bg,justifyContent:'center',alignItems:'center',fontFamily:'Arial,sans-serif',opacity}}>
  <svg width="100%" height="100%" viewBox="0 0 1920 1080">
   <rect width="1920" height="1080" fill="none"/>
   <text x="960" y="125" textAnchor="middle" fontSize="76" fontWeight="bold" fill="#3d3852">{title}</text>
   <Character kind="boy" name="نینی" x={700} scale={0.78}/>
   <Character kind="girl" name="دوست نینی" x={1220} scale={0.78}/>
   <text x="960" y="1010" textAnchor="middle" fontSize="42" fill="#3d3852">{subtitle}</text>
  </svg>
 </AbsoluteFill>;
};

export const BrushingTeethSample: React.FC = () => <AbsoluteFill>
 <Sequence from={0} durationInFrames={210}><Scene title="وقت مسواک!" subtitle="سلام دوست من؛ آماده‌ای دندان‌هایمان را تمیز کنیم؟" bg="#c9f3ff"/></Sequence>
 <Sequence from={210} durationInFrames={210}><Scene title="یک نخود خمیر دندان" subtitle="کمی خمیر دندان روی مسواک بگذار." bg="#fff0c2"/></Sequence>
 <Sequence from={420} durationInFrames={210}><Scene title="آرام و دایره‌ای" subtitle="روی دندان‌ها را آرام و با حوصله مسواک بزن." bg="#d9f7d5"/></Sequence>
 <Sequence from={630} durationInFrames={210}><Scene title="همه طرف دندان‌ها" subtitle="سطح بیرونی، داخلی و روی دندان‌ها را فراموش نکن!" bg="#f9dff2"/></Sequence>
 <Sequence from={840} durationInFrames={210}><Scene title="آفرین قهرمان!" subtitle="در پایان دهانت را آبکشی کن و لبخند بزن." bg="#d9e5ff"/></Sequence>
</AbsoluteFill>;
