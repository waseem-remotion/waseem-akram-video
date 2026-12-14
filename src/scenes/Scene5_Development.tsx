import {brand} from '../theme';
import React from 'react';
import {AbsoluteFill, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {DeveloperWorkbench} from '../components/DeveloperWorkbench';
import {BODY_FONT, DISPLAY_FONT} from '../fonts';
import {timing} from '../timing';
import {DeployTerminal} from '../components/DeployTerminal';

const BrowserBar: React.FC<{label:string}> = ({label})=><div style={{height:45,display:'flex',alignItems:'center',gap:8,padding:'0 18px',boxSizing:'border-box',background:brand.deepGreen,fontFamily:BODY_FONT,fontSize:17,color:brand.softMint}}>{[0,1,2].map(i=><span key={i} style={{width:8,height:8,borderRadius:'50%',background:brand.emerald}}/>)}<span style={{marginLeft:22}}>{label}</span></div>;

export const Scene5_Development: React.FC = () => {
  const frame=useCurrentFrame();
  const phase=frame<timing.responsiveStart?'code':frame<timing.responsiveEnd?'responsive':'ship';
  const headline=phase==='code'?'CODE.':phase==='responsive'?'RESPONSIVE.':'READY TO SHIP.';
  const local=phase==='code'?frame:phase==='responsive'?frame-timing.responsiveStart:frame-timing.responsiveEnd;
  const arrive=interpolate(local,[0,5],[.94,1],{extrapolateRight:'clamp'});
  return <AbsoluteFill style={{background:brand.pine,fontFamily:BODY_FONT}}>
    <div style={{opacity:.24}}><DeveloperWorkbench/></div>
    <div style={{position:'absolute',inset:0,background:`radial-gradient(ellipse at 50% 55%,${brand.emerald}12,transparent 60%)`}}/>
    {phase!=='code'&&<div style={{position:'absolute',top:430,left:45,right:45,textAlign:'center',fontFamily:DISPLAY_FONT,fontSize:154,lineHeight:1,letterSpacing:-1,color:brand.mint,textShadow:`0 0 35px ${brand.emerald}30`,transform:`scale(${arrive})`}}>{headline}</div>}
    {phase==='code'&&<AbsoluteFill style={{transform:`scale(${1.04-frame*.0006})`,background:brand.pine}}>
      <OffthreadVideo src={staticFile('From Klickpin.com- 51 Clever Street Style Looks-pin-id-1007469379122701118.mp4')} trimBefore={180} muted style={{width:'100%',height:'100%',objectFit:'cover'}}/>
      <AbsoluteFill style={{background:`linear-gradient(0deg,${brand.pine}88,transparent 35%,transparent 80%,${brand.pine}55)`}}/>
    </AbsoluteFill>}
    {phase==='responsive'&&<div style={{position:'absolute',left:60,top:730,width:960,height:850,transform:`perspective(1600px) rotateY(-5deg) scale(${arrive})`}}>
      <div style={{position:'absolute',left:0,top:0,width:890,height:665,border:`2px solid ${brand.emerald}`,borderRadius:22,overflow:'hidden',background:brand.deepGreen,boxShadow:`0 25px 80px ${brand.pine}aa`}}><BrowserBar label="Vertora — Design Studio"/><Sequence from={timing.responsiveStart} layout="none"><OffthreadVideo src={staticFile('projects/vertora-opening-desktop.mp4')} muted style={{display:'block',width:890,height:618,objectFit:'contain'}}/></Sequence></div>
      <div style={{position:'absolute',left:20,top:245,width:340,height:489,border:`6px solid ${brand.forest}`,borderRadius:23,background:brand.deepGreen,overflow:'hidden',boxShadow:`0 20px 60px ${brand.pine}bb`}}><Sequence from={timing.responsiveStart} layout="none"><OffthreadVideo src={staticFile('projects/vertora-opening-tablet.mp4')} muted style={{display:'block',width:'100%',height:'100%',objectFit:'contain'}}/></Sequence></div>
      <div style={{position:'absolute',left:685,top:240,width:230,height:498,border:`6px solid ${brand.forest}`,borderRadius:30,background:brand.deepGreen,overflow:'hidden',boxShadow:`0 20px 60px ${brand.pine}cc`}}><Sequence from={timing.responsiveStart} layout="none"><OffthreadVideo src={staticFile('projects/vertora-opening-mobile.mp4')} muted style={{display:'block',width:'100%',height:'100%',objectFit:'contain'}}/></Sequence></div>
      <div style={{position:'absolute',top:790,left:10,color:brand.softMint,fontSize:23,letterSpacing:3}}>DESKTOP　 /　 TABLET　 /　 MOBILE</div>
    </div>}
    {phase==='ship'&&<div style={{position:'absolute',left:95,top:770,width:890,height:500,boxSizing:'border-box',background:brand.deepGreen,border:`1px solid ${brand.emerald}`,borderRadius:20,overflow:'hidden',transform:`perspective(1400px) rotateY(-5deg) rotateZ(-2deg) scale(${arrive})`,boxShadow:`0 0 70px ${brand.emerald}14`}}>
      <BrowserBar label="terminal — portfolio"/>
      <DeployTerminal frame={local}/>
    </div>}
  </AbsoluteFill>;
};
