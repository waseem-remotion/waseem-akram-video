import {brand} from '../theme';
import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {BackgroundGrid} from '../components/BackgroundGrid';
import {DISPLAY_FONT, BODY_FONT} from '../fonts';

const stack = [
  {id:'nextjs', label:'Next.js', color:brand.mint},
  {id:'react', label:'React', color:brand.mint},
  {id:'typescript', label:'TypeScript', color:brand.softMint},
  {id:'nodejs', label:'Node.js', color:brand.softMint},
  {id:'tailwindcss', label:'Tailwind CSS', color:brand.mint},
  {id:'postgresql', label:'PostgreSQL', color:brand.softMint},
  {id:'docker', label:'Docker', color:brand.mint},
  {id:'mongodb', label:'MongoDB', color:brand.softMint},
];
export const Scene2_OrbitIcons: React.FC = () => {
  const frame = useCurrentFrame();
  const entrance = interpolate(frame,[0,7],[0,1],{extrapolateRight:'clamp'});
  return <AbsoluteFill style={{background:brand.pine}}>
    <BackgroundGrid opacity={0.16}/>
    <div style={{position:'absolute',top:270,left:50,width:980,height:900,background:`radial-gradient(ellipse,${brand.emerald}24,transparent 65%)`}}/>
    <div style={{position:'absolute',top:672,left:0,width:'100%',textAlign:'center',fontFamily:DISPLAY_FONT,fontSize:166,lineHeight:1,letterSpacing:-2,color:brand.mint,textShadow:`0 0 30px ${brand.emerald}55,0 0 90px ${brand.emerald}33`,opacity:entrance,transform:`scale(${0.9+entrance*.1})`}}>DEVELOPMENT</div>
    {stack.map((app,i)=>{
      const angle=i/stack.length*Math.PI*2+frame*.026-Math.PI/2;
      const depth=(Math.sin(angle)+1)/2;
      return <div key={app.id} style={{position:'absolute',left:540+Math.cos(angle)*375*entrance,top:740+Math.sin(angle)*270*entrance,transform:`translate(-50%,-50%) scale(${.62+depth*.5})`,opacity:entrance*(.35+depth*.65),zIndex:depth>.65?2:0,display:'flex',flexDirection:'column',alignItems:'center',gap:14}}>
        <div style={{width:112,height:112,borderRadius:24,background:brand.deepGreen,border:`1px solid ${app.color}66`,boxShadow:`0 0 28px ${app.color}22`,display:'grid',placeItems:'center'}}><Img src={staticFile(`stack-icons/${app.id}.svg`)} style={{width:75,height:75,filter:'invert(1)',opacity:.95}}/></div>
        <span style={{fontFamily:BODY_FONT,fontSize:21,fontWeight:600,color:app.color,whiteSpace:'nowrap'}}>{app.label}</span>
      </div>;
    })}
  </AbsoluteFill>;
};
