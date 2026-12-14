import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';
import { GradientTitle } from '../components/GradientTitle';
import { ShowcaseCard } from '../components/ShowcaseCard';
import { HEADING_FONT } from '../config/fonts';
import { PortfolioConfig } from '../config/portfolioConfig';

interface Scene5PersonalWorksProps {
  config: PortfolioConfig;
  fontFamily: string;
}

const underdampedDropOffset = (
  frame: number,
  enterFrame: number,
  downPeakFrame: number,
  downOvershootPx: number,
  upPeakFrame: number,
  upReboundPx: number,
  settleFrame: number
): number => {
  if (frame < downPeakFrame) {
    return interpolate(frame, [enterFrame, downPeakFrame], [-1020, downOvershootPx], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    });
  }
  if (frame < upPeakFrame) {
    return interpolate(frame, [downPeakFrame, upPeakFrame], [downOvershootPx, upReboundPx], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.sin),
    });
  }
  return interpolate(frame, [upPeakFrame, settleFrame], [upReboundPx, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.sin),
  });
};

export const Scene5PersonalWorks: React.FC<Scene5PersonalWorksProps> = ({
  config,
  fontFamily,
}) => {
  // First portfolio section: two landscape long-form samples.
  const frame = useCurrentFrame();

  // Staggered top drops with authentic underdamped bounce matching F374..F392
  const drop1 = underdampedDropOffset(frame, 3, 14, 118, 23.5, -69, 34);
  const drop2 = underdampedDropOffset(frame, 5, 15.5, 150, 26.5, -69, 34);

  // Smooth fade into the short-form section.
  const sceneOpacity = interpolate(frame, [116, 119], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ overflow: 'hidden', opacity: sceneOpacity }}>
      {/* Section Title */}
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
          text={config.longFormTitle}
          startFrame={19}
          staggerFrames={4}
          fontSize={82}
          fontFamily={HEADING_FONT}
        />
      </div>

      {/* Two wide long-form faceless-video samples */}
      <ShowcaseCard
        clipSrc={config.longFormClips[0]}
        x={180}
        y={260}
        width={720}
        height={720}
        borderRadius={24}
        offsetY={drop1}
      />

      <ShowcaseCard
        clipSrc={config.longFormClips[1]}
        x={1020}
        y={260}
        width={720}
        height={720}
        borderRadius={24}
        offsetY={drop2}
      />

    </AbsoluteFill>
  );
};
