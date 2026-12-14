import {brand} from '../theme';
import React from 'react';
import {AbsoluteFill, Img, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {KineticText} from '../components/KineticText';
import {DISPLAY_FONT} from '../fonts';

const Brand: React.FC<{handle: string; dark?: boolean; size?: number}> = ({handle, dark = false, size = 118}) => {
  const split = handle.lastIndexOf('.');
  return <div style={{fontFamily: DISPLAY_FONT, fontSize: size, fontWeight: 400, lineHeight: 1.05, letterSpacing: -1.5, color: dark ? brand.pine : brand.mint, whiteSpace: 'nowrap'}}>
    {split >= 0 ? <>{handle.slice(0, split)}<span style={{color: dark ? brand.forest : brand.mint}}>{handle.slice(split)}</span></> : handle}
  </div>;
};
export const Scene6_Outro: React.FC<{handle?: string}> = ({handle = 'WASEEMAKRAM.DEV'}) => {
  const frame = useCurrentFrame();
  const flash = frame >= 24 && frame < 58;
  const backgrounds = [brand.forest, brand.emerald, brand.mint, brand.softMint];
  const flashIndex = Math.floor((frame - 24) / 2) % backgrounds.length;
  const lightFlash = flash && flashIndex >= 2;
  const finalEntrance = interpolate(frame, [89, 99], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return <AbsoluteFill style={{background: flash ? backgrounds[flashIndex] : brand.pine}}>
    {frame < 60 && <>
      <div style={{position: 'absolute', top: 300, left: 55, right: 55, display: 'flex', justifyContent: 'center'}}><Brand handle={handle} dark={lightFlash}/></div>
      <div style={{position: 'absolute', top: 645, left: 140, width: 800, height: 800, borderRadius: '50%', border: `3px dashed ${lightFlash ? `${brand.pine}88` : `${brand.mint}99`}`, background: `radial-gradient(circle, ${brand.emerald}25, transparent 65%)`}}/>
      <Img src={staticFile('Confident Man in Black Blazer.png')} style={{position: 'absolute', bottom: -260, left: 30, width: 1020, height: 1530, objectFit: 'contain', transformOrigin:'center bottom', filter: `blur(${interpolate(frame, [0, 7], [12, 0], {extrapolateRight: 'clamp'})}px)`, transform: `scale(${interpolate(frame, [0, 12], [0.96, 1], {extrapolateRight: 'clamp'})})`}}/>
    </>}
    <Sequence from={60} durationInFrames={14}><KineticText text="GET" fontSize={265} top={740}/></Sequence>
    <Sequence from={74} durationInFrames={15}><KineticText text="READY" fontSize={250} top={740} color={brand.softMint} glow={false}/></Sequence>
    {frame >= 89 && <div style={{position: 'absolute', top: 730, left: 70, right: 70, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 28, opacity: finalEntrance, transform: `translateY(${(1 - finalEntrance) * 25}px) scale(${0.94 + finalEntrance * .06})`}}>
      <div style={{position: 'relative', width: 230, height: 230, borderRadius: '50%', border: `3px solid ${brand.mint}`, boxShadow: `0 0 28px ${brand.mint}55, 0 0 75px ${brand.mint}22`, background: `radial-gradient(circle, ${brand.forest}, ${brand.pine})`, overflow: 'hidden'}}><Img src={staticFile('Confident Man in Black Blazer.png')} style={{position: 'absolute', width: 265, height: 398, top: 0, left: -18}}/></div>
      <Brand handle={handle} size={109}/>
      <div style={{width: 330 * finalEntrance, height: 4, background: brand.mint, boxShadow: `0 0 24px ${brand.mint}88`}}/>
    </div>}
  </AbsoluteFill>;
};
