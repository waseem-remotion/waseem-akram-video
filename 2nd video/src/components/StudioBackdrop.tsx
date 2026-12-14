import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';

export const StudioBackdrop: React.FC = () => {
  const frame = useCurrentFrame();
  const drift = interpolate(frame, [0, 300], [0, 40]);
  const pulse = interpolate(Math.sin(frame * 0.027), [-1, 1], [0.78, 1]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#051F20',
        overflow: 'hidden',
      }}
    >
      {/* Subtle soft ambient light */}
      <AbsoluteFill
        style={{
          background:
            `radial-gradient(ellipse 40% 55% at ${72 + Math.sin(frame * 0.018) * 5}% ${76 + Math.cos(frame * 0.02) * 4}%, rgba(218,241,222,${0.28 * pulse}) 0%, rgba(32,131,111,0.18) 38%, rgba(5,31,32,0) 72%), radial-gradient(ellipse 72% 82% at ${24 + Math.sin(frame * 0.014) * 4}% 30%, rgba(32,131,111,0.62) 0%, rgba(22,80,57,0.46) 42%, rgba(11,45,38,0.18) 68%, rgba(5,31,32,0) 82%), linear-gradient(128deg, #000000 0%, #051F20 24%, #0B2D26 52%, #165039 76%, #051F20 100%)`,
        }}
      />

      {/* Faint diagonal window-pane light & shadow streaks matching reference middle scenes */}
      <div
        style={{
          position: 'absolute',
          inset: '-25%',
          transform: `rotate(-24deg) translateX(${drift * 0.4}px)`,
          opacity: 0.2,
          pointerEvents: 'none',
          background: `
            repeating-linear-gradient(
              90deg,
              rgba(218, 241, 222, 0.16) 0px,
              rgba(218, 241, 222, 0.16) 130px,
              rgba(32, 131, 111, 0.04) 130px,
              rgba(32, 131, 111, 0.04) 210px
            )
          `,
          filter: 'blur(26px)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          inset: '-25%',
          transform: `rotate(-24deg) translateY(${-drift * 0.25}px)`,
          opacity: 0.16,
          pointerEvents: 'none',
          background: `
            repeating-linear-gradient(
              0deg,
              rgba(255, 255, 255, 0) 0px,
              rgba(255, 255, 255, 0) 240px,
              rgba(32, 131, 111, 0.22) 240px,
              rgba(32, 131, 111, 0.22) 295px
            )
          `,
          filter: 'blur(20px)',
        }}
      />

      <AbsoluteFill
        style={{
          background:
            'linear-gradient(110deg, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0) 42%, rgba(218,241,222,0.055) 65%, rgba(0,0,0,0.28) 100%), radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 38%, rgba(0,0,0,0.48) 120%)',
        }}
      />
    </AbsoluteFill>
  );
};

