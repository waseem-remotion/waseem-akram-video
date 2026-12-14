import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';

interface GoldBackdropProps {
  /** Subtle animated drift of the radial highlights */
  animate?: boolean;
}

export const GoldBackdrop: React.FC<GoldBackdropProps> = ({ animate = true }) => {
  const frame = useCurrentFrame();

  const shiftX = animate ? Math.sin(frame * 0.025) * 7 : 0;
  const shiftY = animate ? Math.cos(frame * 0.021) * 6 : 0;
  const brightShift = animate
    ? interpolate(Math.sin(frame * 0.032), [-1, 1], [66, 78])
    : 72;
  const glowPulse = animate
    ? interpolate(Math.sin(frame * 0.045), [-1, 1], [0.72, 1])
    : 0.86;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#051F20',
        overflow: 'hidden',
      }}
    >
      {/* Multi-layered soft green ambient gradient */}
      <AbsoluteFill
        style={{
          background: `
            radial-gradient(ellipse 38% 48% at ${brightShift}% ${78 - shiftY}%, rgba(218, 241, 222, ${0.68 * glowPulse}) 0%, rgba(200, 226, 214, ${0.38 * glowPulse}) 22%, rgba(32, 131, 111, 0.24) 48%, rgba(5, 31, 32, 0) 76%),
            radial-gradient(ellipse 72% 78% at ${25 + shiftX}% ${34 + shiftY}%, rgba(32, 131, 111, 0.92) 0%, rgba(22, 80, 57, 0.62) 38%, rgba(11, 45, 38, 0.24) 62%, rgba(5, 31, 32, 0) 80%),
            radial-gradient(ellipse 52% 62% at 92% 5%, rgba(0, 0, 0, 0.88) 0%, rgba(5, 31, 32, 0.7) 44%, rgba(5, 31, 32, 0) 78%),
            radial-gradient(ellipse 48% 55% at 4% 96%, rgba(0, 0, 0, 0.78) 0%, rgba(5, 31, 32, 0.32) 54%, rgba(5, 31, 32, 0) 80%),
            linear-gradient(128deg, #000000 0%, #051F20 22%, #0B2D26 48%, #165039 72%, #051F20 100%)
          `,
        }}
      />

      {/* Two soft moving light pools create depth without introducing extra colors. */}
      <div
        style={{
          position: 'absolute',
          left: `${54 + shiftX * 0.7}%`,
          top: `${58 - shiftY * 0.8}%`,
          width: 720,
          height: 420,
          borderRadius: '50%',
          transform: 'translate(-50%, -50%) rotate(-18deg)',
          background: 'rgba(32, 131, 111, 0.28)',
          filter: 'blur(105px)',
          mixBlendMode: 'screen',
          opacity: glowPulse,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: `${brightShift}%`,
          top: `${86 - shiftY}%`,
          width: 520,
          height: 260,
          borderRadius: '50%',
          transform: 'translate(-50%, -50%) rotate(-12deg)',
          background: 'rgba(218, 241, 222, 0.2)',
          filter: 'blur(90px)',
          mixBlendMode: 'screen',
          opacity: glowPulse,
        }}
      />

      {/* Directional shade and edge vignette keep the centre luminous. */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(112deg, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0) 38%, rgba(218,241,222,0.07) 62%, rgba(0,0,0,0.34) 100%), radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0) 34%, rgba(0,0,0,0.54) 118%)',
        }}
      />

      {/* Subtle fine grain texture via SVG turbulence filter */}
      <svg
        width="100%"
        height="100%"
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.095,
          mixBlendMode: 'soft-light',
          pointerEvents: 'none',
        }}
      >
        <filter id="gold-film-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves="3"
            seed={12}
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#gold-film-grain)" />
      </svg>
    </AbsoluteFill>
  );
};

