import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';
import { GradientTitle } from '../components/GradientTitle';
import { ShowcaseCard } from '../components/ShowcaseCard';
import { PortfolioConfig } from '../config/portfolioConfig';

interface Scene5UGCProps {
  config: PortfolioConfig;
  fontFamily: string;
}

export const Scene5UGC: React.FC<Scene5UGCProps> = ({
  config,
  fontFamily,
}) => {
  const frame = useCurrentFrame();

  const cardY = interpolate(frame, [0, 23], [-1050, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.back(1.2)),
  });

  const cloudProgress = interpolate(frame, [84, 101], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const cloudTranslateY = interpolate(cloudProgress, [0, 1], [1150, -320]);

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <div
        style={{
          position: 'absolute',
          top: 66,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <GradientTitle
          text={config.ugcTitle}
          startFrame={12}
          staggerFrames={4}
          fontSize={82}
          fontFamily={fontFamily}
        />
      </div>

      <ShowcaseCard
        clipSrc={config.ugcClip}
        x={755}
        y={250}
        width={410}
        height={730}
        borderRadius={42}
        offsetY={cardY}
      />

      {cloudProgress > 0 && (
        <div
          style={{
            position: 'absolute',
            left: '-15%',
            right: '-15%',
            top: 0,
            height: 1700,
            transform: `translateY(${cloudTranslateY}px)`,
            pointerEvents: 'none',
            background: `
              radial-gradient(ellipse 60% 35% at 50% 28%, rgba(215, 255, 85, 0.96) 0%, rgba(166, 220, 62, 0.85) 55%, rgba(166, 220, 62, 0) 100%),
              linear-gradient(180deg, rgba(215, 255, 85, 0) 0%, rgba(166, 220, 62, 0.88) 25%, #165039 52%, #051F20 100%)
            `,
            filter: 'blur(18px)',
          }}
        />
      )}
    </AbsoluteFill>
  );
};
