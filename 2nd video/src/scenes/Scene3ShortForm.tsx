import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';
import { GradientTitle } from '../components/GradientTitle';
import { ShowcaseCard } from '../components/ShowcaseCard';
import { HEADING_FONT } from '../config/fonts';
import { PortfolioConfig } from '../config/portfolioConfig';

interface Scene3ShortFormProps {
  config: PortfolioConfig;
  fontFamily: string;
}

/**
 * Smooth C1-continuous underdamped drop-and-bounce curve:
 * drops from top (-1040) -> overshoots downward -> rebounds above resting -> settles at 0.
 */
const cascadeDropOffset = (
  frame: number,
  enterFrame: number,
  downPeakFrame: number,
  downOvershootPx: number,
  upPeakFrame: number,
  upReboundPx: number,
  settleFrame: number
): number => {
  if (frame < downPeakFrame) {
    return interpolate(frame, [enterFrame, downPeakFrame], [-1040, downOvershootPx], {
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

export const Scene3ShortForm: React.FC<Scene3ShortFormProps> = ({
  config,
  fontFamily,
}) => {
  // Local frame 0 = global frame 185
  const frame = useCurrentFrame();

  // Staggered underdamped cascading drops matching F204..F229 frame tracking
  const drop1 = cascadeDropOffset(frame, 0, 15, 115, 26, -71, 36);
  const drop2 = cascadeDropOffset(frame, 4, 19, 135, 30.5, -71, 40);

  // Slide entire section down out of frame (local 61..74 => F246..F259)
  const exitY = interpolate(frame, [61, 74], [0, 1180], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.cubic),
  });

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <AbsoluteFill style={{ transform: `translateY(${exitY}px)` }}>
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
            text={config.shortFormTitle}
            startFrame={13}
            staggerFrames={4}
            fontSize={82}
            fontFamily={HEADING_FONT}
          />
        </div>

        {/* Two vertical short-form samples */}
        <ShowcaseCard
          clipSrc={config.shortFormClips[0]}
          x={180}
          y={260}
          width={720}
          height={720}
          borderRadius={42}
          offsetY={drop1}
        />

        <ShowcaseCard
          clipSrc={config.shortFormClips[1]}
          x={1020}
          y={260}
          width={720}
          height={720}
          borderRadius={42}
          offsetY={drop2}
        />

      </AbsoluteFill>
    </AbsoluteFill>
  );
};

