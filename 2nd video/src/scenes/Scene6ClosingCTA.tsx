import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';
import { HEADING_FONT } from '../config/fonts';
import { PortfolioConfig } from '../config/portfolioConfig';

interface Scene6ClosingCTAProps {
  config: PortfolioConfig;
  fontFamily: string;
}

export const Scene6ClosingCTA: React.FC<Scene6ClosingCTAProps> = ({
  config,
  fontFamily,
}) => {
  // Local frame 0 = global frame 474
  const frame = useCurrentFrame();

  // Top green brightness settles down into the darker green backdrop (local 0..10 => F474..F484)
  const mistOverlayOp = interpolate(frame, [0, 12], [0.85, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Line 1: "Let's turn that idea into visuals" word-by-word (local 28..50 => F502..F524)
  // Holds cleanly until local 76 (F550)
  const line1Words = config.closingLine1.split(' ');
  const showLine1 = frame >= 28 && frame <= 76;

  // Line 2: "Dm let's talk :)" instant switch at local 77 (F551..F577)
  const showLine2 = frame >= 77;

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily,
        color: '#FFFFFF',
      }}
    >
      {/* Smooth green glow decay from Scene 5's rising cloud wipe */}
      {mistOverlayOp > 0 && (
        <AbsoluteFill
          style={{
            opacity: mistOverlayOp,
            background:
              'linear-gradient(180deg, rgba(215,255,85,0.95) 0%, rgba(166,220,62,0.5) 55%, rgba(62,101,28,0.15) 100%)',
          }}
        />
      )}

      {showLine1 && (
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '0.28em',
            fontFamily: HEADING_FONT,
            fontSize: 64,
            fontWeight: 400,
            letterSpacing: '0.01em',
            textShadow: '0 2px 14px rgba(0,0,0,0.15)',
          }}
        >
          {line1Words.map((word, idx) => {
            const wStart = 28 + idx * 3.5;
            const op = interpolate(frame, [wStart, wStart + 5], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.out(Easing.cubic),
            });
            const y = interpolate(frame, [wStart, wStart + 5], [10, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.out(Easing.cubic),
            });
            return (
              <span
                key={`${word}-${idx}`}
                style={{
                  opacity: op,
                  transform: `translateY(${y}px)`,
                  display: 'inline-block',
                }}
              >
                {word}
              </span>
            );
          })}
        </div>
      )}

      {showLine2 && (
        <div
          style={{
            fontFamily: HEADING_FONT,
            fontSize: 64,
            fontWeight: 400,
            letterSpacing: '0.01em',
            textShadow: '0 2px 14px rgba(0,0,0,0.15)',
          }}
        >
          {config.closingLine2}
        </div>
      )}
    </AbsoluteFill>
  );
};

