import {brand} from '../theme';
import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {BackgroundGrid} from '../components/BackgroundGrid';
import {BODY_FONT} from '../fonts';
import {timing} from '../timing';

const Cursor: React.FC<{style?: React.CSSProperties}> = ({style}) => <svg viewBox="0 0 32 40" width="42" height="52" style={style}><path d="M3 2 L29 24 L18 25 L23 36 L16 39 L11 27 L3 34Z" fill={brand.mint} stroke={brand.pine} strokeWidth="2"/></svg>;

export const Scene4_WebsiteSearch: React.FC<{url?: string}> = ({url = 'waseemakram.dev'}) => {
  const frame = useCurrentFrame();
  const count = Math.floor(interpolate(frame, [4, 31], [0, url.length], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  const reveal = interpolate(frame, [timing.heroReveal, timing.heroReveal+14], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const siteFrame = frame-timing.heroReveal;
  const cursorProgress = interpolate(siteFrame,[18,60],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.out(Easing.cubic)});
  const cursorX = 500+(921-500)*cursorProgress;
  const cursorY = 514+(35-514)*cursorProgress;
  const hovered = cursorX>=876 && cursorX<=958 && cursorY>=15 && cursorY<=51;
  const clickPulse = interpolate(frame,[timing.hireClick,timing.hireClick+8],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  return <AbsoluteFill style={{background: brand.pine, fontFamily: BODY_FONT}}>
    <BackgroundGrid opacity={0.15}/>
    <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 44%, ${brand.emerald}20, transparent 53%)`}}/>
    {frame < 51 && <>
      <AbsoluteFill style={{opacity:.075,filter:'blur(7px)',pointerEvents:'none'}}><Img src={staticFile('projects/waseem-portrait-9x16.jpg')} style={{width:'100%',height:'100%',objectFit:'cover'}}/></AbsoluteFill>
      <div style={{position: 'absolute', left: 110, top: 830, width: 860, height: 100, borderRadius: 60, border: `2px solid ${brand.mint}`, background: `${brand.deepGreen}dd`, boxShadow: `0 0 26px ${brand.emerald}55, 0 0 85px ${brand.emerald}33`, display: 'flex', alignItems: 'center', padding: '0 22px', gap: 18, boxSizing: 'border-box', opacity: 1 - reveal}}>
        <svg width="31" height="31" viewBox="0 0 24 24" fill="none" stroke={brand.mint} strokeWidth="2"><circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/></svg>
        <div style={{flex: 1, fontSize: 42, fontWeight: 650, letterSpacing: -1}}><span style={{color: brand.mint}}>{url.slice(0, count)}</span>{frame < 34 && <span style={{color: brand.mint}}>|</span>}</div>
        <div style={{width: 65, height: 65, borderRadius: '50%', background: brand.emerald, display: 'grid', placeItems: 'center', transform: `scale(${frame >= 36 && frame < 40 ? 0.88 : 1})`}}><svg width="30" height="30" viewBox="0 0 24 24" stroke={brand.mint} fill="none" strokeWidth="3"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></div>
        {frame > 30 && <Cursor style={{position: 'absolute', right: 10, bottom: -30}}/>}
      </div>
    </>}
    {frame >= timing.heroReveal && <div style={{position: 'absolute', top: 570, left: 40, width: 1000, height: 757, boxSizing: 'border-box', borderRadius: 23, background: brand.deepGreen, border: `2px solid ${brand.emerald}`, boxShadow: `0 0 50px ${brand.emerald}2a, 0 30px 65px ${brand.pine}aa`, opacity: reveal, overflow: 'hidden',
      transform: `perspective(1600px) rotateY(${(1 - reveal) * -25}deg) rotateZ(${(1 - reveal) * -6}deg) scale(${0.78 + reveal * 0.22})`, transformOrigin: '50% 50%'}}>
      <div style={{height: 60, display: 'flex', alignItems: 'center', gap: 10, color: brand.softMint, fontSize: 19, background: brand.deepGreen, padding: '0 24px'}}>
        {[0,1,2].map((i) => <div key={i} style={{width: 10, height: 10, borderRadius: '50%', background: brand.emerald}}/>)}
        <span style={{marginLeft: 42, fontWeight: 600}}>{url}</span>
      </div>
      <div style={{height: 694, width: 1000, overflow: 'hidden', position: 'relative'}}>
        <div style={{width:1000,height:694,position:'relative'}}>
          <Img src={staticFile('projects/waseem-stable.jpg')} style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover'}}/>
          <Img src={staticFile('projects/waseem-stable-hover.jpg')} style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover',opacity:hovered?1:0}}/>
          <Cursor style={{position:'absolute',left:cursorX,top:cursorY,width:26,height:33,transformOrigin:'top left',transform:`scale(${frame >= timing.hireClick ? 0.82 : 1})`,pointerEvents:'none'}}/>
          {frame>=timing.hireClick&&<div style={{position:'absolute',left:876,top:15,width:82,height:36,boxSizing:'border-box',borderRadius:7,border:`2px solid ${brand.mint}`,boxShadow:`0 0 15px ${brand.mint}99`,transform:`scale(${1+clickPulse*.3})`,opacity:1-clickPulse,pointerEvents:'none'}}/>}
        </div>
      </div>
    </div>}
  </AbsoluteFill>;
};
