import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';

// The outgoing scene stays underneath while the next one grows from the exact
// canvas centre. A frame-driven clip keeps seeking and exported frames stable.
export const CenterExpand: React.FC<React.PropsWithChildren<{duration?:number}>> = ({children,duration=12}) => {
  const frame=useCurrentFrame();
  const {width,height}=useVideoConfig();
  const progress=interpolate(frame,[0,duration],[0,1],{
    extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.bezier(.65,0,.25,1),
  });
  const radius=Math.hypot(width/2,height/2)+4;
  return <AbsoluteFill style={{clipPath:progress>=1?'none':`circle(${progress*radius}px at 50% 50%)`,transform:`scale(${.88+.12*progress})`,transformOrigin:'50% 50%'}}>{children}</AbsoluteFill>;
};
