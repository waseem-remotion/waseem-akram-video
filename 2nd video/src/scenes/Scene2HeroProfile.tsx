import React from 'react';
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import { PortfolioConfig } from '../config/portfolioConfig';
import { HEADING_FONT } from '../config/fonts';

interface Scene2HeroProfileProps {
  config: PortfolioConfig;
  fontFamily: string;
}

export const Scene2HeroProfile: React.FC<Scene2HeroProfileProps> = ({
  config,
  fontFamily,
}) => {
  // Local frame 0 = global frame 59
  const frame = useCurrentFrame();

  // Solid white canvas once iris completes (F62 = local 3)
  const bgOpacity = frame >= 3 ? 1 : 0;

  // Portrait drop-in (local 0..7 => F59..F66)
  const avatarScale = interpolate(frame, [0, 7], [0.1, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.back(1.1)),
  });
  const avatarY = interpolate(frame, [0, 7], [-430, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const avatarOpacity = interpolate(frame, [0, 2], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Top Pill Badge (local 3..7 => F62..F66)
  const pillScaleX = interpolate(frame, [3, 7], [0.05, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const pillOpacity = interpolate(frame, [3, 4], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const pillTextOpacity = interpolate(frame, [5, 7], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Greeting words reveal in three beats (local 12..24 => F71..F83)
  const greetingWords = config.heroGreeting.split(' ');
  const word1Op = interpolate(frame, [12, 15], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const word2Op = interpolate(frame, [16, 19], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const word3Op = interpolate(frame, [20, 24], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Vertical role dividers & role text (local 8..24 => F67..F83)
  const dividersOp = interpolate(frame, [8, 10], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const role1Op = interpolate(frame, [17, 20], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const role2Op = interpolate(frame, [19, 22], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const role3Op = interpolate(frame, [21, 24], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // CTA pill button (local 8..25 => F67..F84)
  const ctaScaleX = interpolate(frame, [8, 14], [0.04, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const ctaOpacity = interpolate(frame, [8, 9], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const ctaTextOp = interpolate(frame, [12, 19], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const circlePopScale = interpolate(frame, [21, 25], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.back(1.8)),
  });

  // Arrow shoot transition (local 101..122 => F160..F181)
  const arrowShootY = interpolate(frame, [101, 122], [0, -960], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.quad),
  });
  const whiteCircleShrink = interpolate(frame, [102, 108], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const arrowVisible = frame >= 21 && frame <= 123;

  // Entire scene slides downward out (local 113..126 => F172..F185)
  const sceneExitY = interpolate(frame, [113, 126], [0, 1180], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.cubic),
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: bgOpacity ? '#FFFFFF' : 'transparent',
        fontFamily,
        overflow: 'hidden',
      }}
    >
      <AbsoluteFill
        style={{
          transform: `translateY(${sceneExitY}px)`,
        }}
      >
        {/* Left portrait with a soft, natural green studio gradient */}
        <div
          style={{
            position: 'absolute',
            left: 55,
            top: 150,
            width: 720,
            height: 720,
            borderRadius: '50%',
            overflow: 'hidden',
            boxSizing: 'border-box',
            background:
              'radial-gradient(circle at 28% 22%, #DAF1DE 0%, #20836F 30%, #165039 62%, #051F20 100%)',
            opacity: avatarOpacity,
            transform: `translateY(${avatarY}px) scale(${avatarScale})`,
            boxShadow: '0 14px 40px rgba(43, 77, 20, 0.2)',
          }}
        >
          <Img
            src={staticFile(config.portraitSrc)}
            style={{
              position: 'absolute',
              left: '50%',
              top: 25,
              width: 740,
              height: 1110,
              transform: 'translateX(-50%)',
              objectFit: 'contain',
            }}
          />
        </div>

        {/* Top Pill Badge */}
        <div
          style={{
            position: 'absolute',
            left: 815,
            top: 225,
            height: 100,
            borderRadius: 999,
            border: '3.5px solid #111111',
            backgroundColor: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            paddingLeft: 30,
            paddingRight: 42,
            gap: 18,
            opacity: pillOpacity,
            transform: `scaleX(${pillScaleX})`,
            transformOrigin: 'center center',
            boxSizing: 'border-box',
          }}
        >
          {/* 5-point black star */}
          <svg
            width="50"
            height="50"
            viewBox="0 0 24 24"
            fill="#0A0A0A"
            style={{ opacity: pillTextOpacity, flexShrink: 0 }}
          >
            <path d="M12 2.2l2.92 5.91 6.53.95-4.72 4.6 1.11 6.5L12 17.08l-5.84 3.08 1.11-6.5-4.72-4.6 6.53-.95L12 2.2z" />
          </svg>
          <span
            style={{
              opacity: pillTextOpacity,
              fontFamily: HEADING_FONT,
              fontSize: 42,
              fontWeight: 500,
              color: '#111111',
              letterSpacing: '0.01em',
              whiteSpace: 'nowrap',
            }}
          >
            {config.heroBadgeText}
          </span>
        </div>

        {/* Main greeting */}
        <div
          style={{
            position: 'absolute',
            left: 800,
            top: 380,
            display: 'flex',
            alignItems: 'baseline',
            gap: 24,
            fontSize: 84,
            fontWeight: 800,
            letterSpacing: '-0.03em',
            color: '#0A0A0A',
            lineHeight: 1.05,
            whiteSpace: 'nowrap',
          }}
        >
          <span style={{ opacity: word1Op }}>{greetingWords[0] ?? ''}</span>
          <span style={{ opacity: word2Op }}>{greetingWords[1] ?? ''}</span>
          <span style={{ opacity: word3Op }}>
            {greetingWords.slice(2).join(' ')}
          </span>
        </div>

        {/* Roles Line */}
        <div
          style={{
            position: 'absolute',
            left: 805,
            top: 510,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            fontSize: 28,
            fontWeight: 500,
            color: '#1A1A1A',
            letterSpacing: '-0.015em',
            whiteSpace: 'nowrap',
          }}
        >
          <span style={{ opacity: role1Op }}>{config.heroRoles[0]}</span>
          <span
            style={{
              opacity: dividersOp,
              display: 'inline-block',
              width: 4,
              height: 36,
              backgroundColor: '#111111',
              borderRadius: 2,
            }}
          />
          <span style={{ opacity: role2Op }}>{config.heroRoles[1]}</span>
          <span
            style={{
              opacity: dividersOp,
              display: 'inline-block',
              width: 4,
              height: 36,
              backgroundColor: '#111111',
              borderRadius: 2,
            }}
          />
          <span style={{ opacity: role3Op }}>{config.heroRoles[2]}</span>
        </div>

        {/* Black CTA Pill Button */}
        <div
          style={{
            position: 'absolute',
            left: 1105,
            top: 755,
            width: 576,
            height: 128,
            borderRadius: 999,
            backgroundColor: '#0A0A0A',
            boxShadow: '0 18px 42px rgba(0, 0, 0, 0.28)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingLeft: 48,
            paddingRight: 22,
            boxSizing: 'border-box',
            opacity: ctaOpacity,
            transform: `scaleX(${ctaScaleX})`,
            transformOrigin: 'center center',
          }}
        >
          <span
            style={{
              opacity: ctaTextOp,
              fontFamily: HEADING_FONT,
              color: '#FFFFFF',
              fontSize: 72,
              fontWeight: 660,
              letterSpacing: '0.01em',
              whiteSpace: 'nowrap',
            }}
          >
            {config.heroCtaText}
          </span>

          {/* White circle container (shrinks when arrow shoots out) */}
          <div
            style={{
              width: 84,
              height: 84,
              borderRadius: '50%',
              backgroundColor: '#FFFFFF',
              transform: `scale(${circlePopScale * whiteCircleShrink})`,
              flexShrink: 0,
            }}
          />
        </div>

        {/* Independent Upward Arrow Layer so it shoots out across the text */}
        {arrowVisible && (
          <div
            style={{
              position: 'absolute',
              left: 1575,
              top: 777,
              width: 84,
              height: 84,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: `translateY(${arrowShootY}px) scale(${circlePopScale})`,
              pointerEvents: 'none',
            }}
          >
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 19V5M12 5L6 11M12 5L18 11"
                stroke="#0A0A0A"
                strokeWidth="3.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

