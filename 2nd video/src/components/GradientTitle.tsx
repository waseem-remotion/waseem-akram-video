import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { HEADING_FONT } from '../config/fonts';

interface GradientTitleProps {
  text: string;
  /** Local frame when the first word begins revealing */
  startFrame: number;
  /** Frames between each word reveal */
  staggerFrames?: number;
  fontSize?: number;
  fontFamily?: string;
}

export const GradientTitle: React.FC<GradientTitleProps> = ({
  text,
  startFrame,
  staggerFrames = 4,
  fontSize = 86,
  fontFamily = HEADING_FONT,
}) => {
  const frame = useCurrentFrame();
  const words = text.split(' ');

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '0.28em',
        fontFamily,
        fontSize,
        fontWeight: 500,
        letterSpacing: '0.01em',
        lineHeight: 1.1,
      }}
    >
      {words.map((word, idx) => {
        const wordStart = startFrame + idx * staggerFrames;
        const opacity = interpolate(frame, [wordStart, wordStart + 5], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.out(Easing.cubic),
        });
        const translateY = interpolate(
          frame,
          [wordStart, wordStart + 5],
          [16, 0],
          {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.out(Easing.cubic),
          }
        );

        // Uniform bright sage-mint gradient matching word 1 across all words
        const wordBg = 'linear-gradient(90deg, #DAF1DE 0%, #C8E2D6 100%)';

        return (
          <span
            key={`${word}-${idx}`}
            style={{
              opacity,
              transform: `translateY(${translateY}px)`,
              display: 'inline-block',
              backgroundImage: wordBg,
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};

