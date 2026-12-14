import {brand} from '../theme';
import React from 'react';
import {AbsoluteFill, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {BackgroundGrid} from '../components/BackgroundGrid';
import {BODY_FONT} from '../fonts';

const projects = [
  {id: 'veyra', name: 'VEYRA', col: 0, row: 0, start: 8},
  {id: 'avenor', name: 'AVENOR', col: 1, row: 0, start: 26},
  {id: 'monivo', name: 'MONIVO', col: 0, row: 1, start: 44},
  {id: 'nortera', name: 'NORTERA', col: 1, row: 1, start: 17},
  {id: 'orvane', name: 'ORVANE', col: 0, row: 2, start: 35},
  {id: 'relayvo', name: 'RELAYVO', col: 1, row: 2, start: 53},
];

// Recordings come from the actual local projects; their scrolling is baked into
// the clips so exported frames do not depend on dev servers or live iframes.
export const Scene3_PhoneGrid: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const zoom = interpolate(frame, [0, 18, 64, 81], [0.88, 1, 1, 1.08], {extrapolateRight: 'clamp'});
  return <AbsoluteFill style={{background: brand.pine, fontFamily: BODY_FONT}}>
    <BackgroundGrid opacity={0.17}/>
    <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 45%, ${brand.mint}0b, transparent 65%)`}}/>
    <div style={{position: 'absolute', left: 88, top: 210, width: 904, height: 1492, transform: `perspective(2000px) rotateX(${(1 - Math.min(frame / 18, 1)) * 8}deg) scale(${zoom})`}}>
      {projects.map((project) => {
        if (frame < project.start) return null;
        const age = frame-project.start;
        const entrance = spring({frame:age,fps,config:{damping:14,stiffness:220,mass:.65}});
        const opacity = interpolate(age,[0,3],[0,1],{extrapolateRight:'clamp'});
        const blur = interpolate(age,[0,7],[6,0],{extrapolateRight:'clamp'});
        return <div key={project.id} style={{position: 'absolute', left: project.col * 468, top: project.row * 506, width: 436, height: 480, boxSizing: 'border-box', borderRadius: 17, overflow: 'hidden', opacity, transform: `translate(${(1-entrance)*(project.col===0?-70:70)}px, ${(1-entrance)*(project.row-1)*60}px) scale(${.18+.82*entrance})`, filter:`blur(${blur}px)`, transformOrigin:'center', background: brand.deepGreen, border: `1px solid ${brand.softMint}38`, boxShadow: `0 18px 38px ${brand.pine}aa`}}>
          <div style={{height: 22, display: 'flex', alignItems: 'center', gap: 4, paddingLeft: 10, background: brand.deepGreen}}>{[0,1,2].map(dot => <span key={dot} style={{width: 4, height: 4, borderRadius: '50%', background: brand.emerald}}/>)}</div>
          <div style={{width: 434, height: 432, overflow: 'hidden', background: brand.softMint}}><Sequence from={project.start} layout="none"><OffthreadVideo src={staticFile(`projects/${project.id}.mp4`)} muted style={{display: 'block', width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'left top'}}/></Sequence></div>
          <div style={{height: 24, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 11px', fontSize: 11, letterSpacing: 1.4, fontWeight: 650, color: brand.mint}}><span>{project.name}</span><span style={{width: 5, height: 5, background: brand.mint, borderRadius: '50%', boxShadow: `0 0 7px ${brand.mint}77`}}/></div>
        </div>;
      })}
    </div>
  </AbsoluteFill>;
};
