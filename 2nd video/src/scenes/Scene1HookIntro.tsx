import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';
import { GoldBackdrop } from '../components/GoldBackdrop';
import { HEADING_FONT } from '../config/fonts';
import { PortfolioConfig } from '../config/portfolioConfig';

interface Scene1HookIntroProps {
  config: PortfolioConfig;
  fontFamily: string;
}

export const Scene1HookIntro: React.FC<Scene1HookIntroProps> = ({
  config,
  fontFamily,
}) => {
  const frame = useCurrentFrame();

  // Side circles slide inward (F6..F16)
  const circleSlide = interpolate(frame, [6, 16], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const leftCircleX = interpolate(circleSlide, [0, 1], [-860, -470]);
  const rightCircleX = interpolate(circleSlide, [0, 1], [-860, -470]);

  // "Looking for a" typewriter reveal (F6..F22)
  const topText = config.hookTopText;
  const charsVisible = Math.floor(
    interpolate(frame, [6, 22], [0, topText.length], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );
  const shownTopText = topText.slice(0, charsVisible);

  // "Video" fade & scale (F26..F30)
  const word1Opacity = interpolate(frame, [26, 30], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const word1Scale = interpolate(frame, [26, 30], [0.92, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // "editor" fade & slight slide (F32..F35)
  const word2Base = config.hookMainWord2.replace(/\?$/, '');
  const hasQuestion = config.hookMainWord2.endsWith('?');
  const word2Opacity = interpolate(frame, [32, 35], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const word2X = interpolate(frame, [32, 35], [-16, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // "?" pop (F34..F36)
  const qOpacity = interpolate(frame, [34, 36], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const qScale = interpolate(frame, [34, 37], [0.6, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.back(2)),
  });

  // White circle iris wipe from bottom-center (F49..F62)
  const wipeProgress = interpolate(frame, [49, 62], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const wipeDiameter = wipeProgress * 2900;

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <GoldBackdrop />

      {/* Left framing translucent green sphere */}
      <div
        style={{
          position: 'absolute',
          left: leftCircleX,
          top: '50%',
          width: 840,
          height: 840,
          marginTop: -420,
          borderRadius: '50%',
          background:
            'radial-gradient(circle at 72% 48%, rgba(32, 131, 111, 0.74) 0%, rgba(22, 80, 57, 0.92) 70%, rgba(5, 31, 32, 0.98) 100%)',
          border: '2px solid rgba(218, 241, 222, 0.42)',
          boxShadow: '12px 0 42px rgba(0, 0, 0, 0.28)',
        }}
      />

      {/* Right framing translucent green sphere */}
      <div
        style={{
          position: 'absolute',
          right: rightCircleX,
          top: '50%',
          width: 840,
          height: 840,
          marginTop: -420,
          borderRadius: '50%',
          background:
            'radial-gradient(circle at 28% 48%, rgba(32, 131, 111, 0.74) 0%, rgba(22, 80, 57, 0.92) 70%, rgba(5, 31, 32, 0.98) 100%)',
          border: '2px solid rgba(218, 241, 222, 0.42)',
          boxShadow: '-12px 0 42px rgba(0, 0, 0, 0.28)',
        }}
      />

      {/* Center Hook Copy */}
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          fontFamily,
          color: '#FFFFFF',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            transform: 'translateY(-6px)',
          }}
        >
          {/* Small top line "Looking for a" — Frunchy Sage */}
          <div
            style={{
              fontFamily: HEADING_FONT,
              fontSize: 72,
              fontWeight: 500,
              letterSpacing: '0.02em',
              minHeight: 48,
              transform: 'translate(-22px, 14px)',
              textShadow: '0 2px 12px rgba(0,0,0,0.18)',
            }}
          >
            {shownTopText}
          </div>

          {/* Bold main line "Full-Stack developer?" — Be Vietnam Pro */}
          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              fontSize: 95,
              lineHeight: 1,
              letterSpacing: '-0.02em',
              textShadow: '0 6px 24px rgba(0,0,0,0.18)',
            }}
          >
            <span
              style={{
                fontWeight: 900,
                opacity: word1Opacity,
                transform: `scale(${word1Scale})`,
                display: 'inline-block',
                marginRight: 18,
              }}
            >
              {config.hookMainWord1}
            </span>
            <span
              style={{
                fontWeight: 800,
                opacity: word2Opacity,
                transform: `translateX(${word2X}px)`,
                display: 'inline-block',
              }}
            >
              {word2Base}
            </span>
            {hasQuestion && (
              <span
                style={{
                  fontWeight: 900,
                  opacity: qOpacity,
                  transform: `scale(${qScale})`,
                  display: 'inline-block',
                  marginLeft: 4,
                }}
              >
                ?
              </span>
            )}
          </div>
        </div>
      </AbsoluteFill>

      {/* Bottom-center white circle iris transition */}
      {wipeDiameter > 0 && (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '104%',
            width: wipeDiameter,
            height: wipeDiameter,
            marginLeft: -wipeDiameter / 2,
            marginTop: -wipeDiameter / 2,
            borderRadius: '50%',
            backgroundColor: '#FFFFFF',
          }}
        />
      )}
    </AbsoluteFill>
  );
};

