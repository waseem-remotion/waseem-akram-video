import React from 'react';
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { CursorPointer } from '../components/CursorPointer';
import { HEADING_FONT } from '../config/fonts';
import { PortfolioConfig } from '../config/portfolioConfig';

interface Scene7SocialCardProps {
  config: PortfolioConfig;
  fontFamily: string;
}

export const Scene7SocialCard: React.FC<Scene7SocialCardProps> = ({
  config,
  fontFamily,
}) => {
  // Local frame 0 = global frame 578 (duration 230 -> F578..F807)
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 1. Card pop-in scale (local 0..16 => F578..F594)
  const popSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 170, mass: 0.7 },
  });
  const cardScale = interpolate(popSpring, [0, 1], [0.05, 1]);
  const cardOpacity = interpolate(frame, [0, 3], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 2. Profile content staggered reveal (local 18..72 => F596..F650)
  const logoScale = interpolate(frame, [20, 25], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.back(1.5)),
  });
  const handleOp = interpolate(frame, [21, 26], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const nameOp = interpolate(frame, [23, 29], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const statsLabelsOp = interpolate(frame, [19, 25], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Action buttons expand horizontally (local 31..48 => F609..F626)
  const btnScaleX = interpolate(frame, [31, 48], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const btnTextOp = interpolate(frame, [48, 53], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 3. Hand cursor movement & Hire Now click (local 92..153 => F670..F731)
  const cursorVisible = frame >= 92;
  const cursorX = interpolate(frame, [92, 102, 112], [1180, 920, 685], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const cursorY = interpolate(frame, [92, 102, 112], [790, 690, 636], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  const isHovering = frame >= 110 && frame < 132;
  const isFollowing = frame >= 132; // F710 click!

  // Click press dip at local 130..135
  const clickDip = interpolate(frame, [130, 132, 136], [1, 0.94, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const followScale = isHovering ? 1.03 : isFollowing ? clickDip : 1;

  // 4. 3D Y-axis Card Flip (local 154..186 => F732..F764)
  const flipDeg = interpolate(frame, [154, 186], [0, 180], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  // 5. Upwork-safe backside call to action.
  const outroTextOp = interpolate(frame, [205, 214], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const cardSurfaceStyle: React.CSSProperties = {
    position: 'absolute',
    inset: 0,
    borderRadius: 48,
    backfaceVisibility: 'hidden',
    WebkitBackfaceVisibility: 'hidden',
    background:
      'radial-gradient(ellipse 85% 85% at 50% 42%, #0B2D26 0%, #051F20 68%, #000000 100%)',
    border: '2px solid rgba(255, 255, 255, 0.1)',
    boxShadow: '0 28px 70px rgba(0, 0, 0, 0.45)',
    overflow: 'hidden',
  };

  return (
    <AbsoluteFill
      style={{
        fontFamily,
        perspective: 2400,
      }}
    >
      {/* Card Positioning Container (matches kf_09 exact bounds scaled 1.875x) */}
      <div
        style={{
          position: 'absolute',
          left: 354,
          top: 188,
          width: 1320,
          height: 742,
          opacity: cardOpacity,
          transform: `scale(${cardScale}) rotateY(${flipDeg}deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* FRONT FACE */}
        <div style={cardSurfaceStyle}>
          {/* Client portrait */}
          <div
            style={{
              position: 'absolute',
              left: 60,
              top: 156,
              width: 416,
              height: 416,
              borderRadius: '50%',
              overflow: 'hidden',
              boxSizing: 'border-box',
              background:
                'radial-gradient(circle at 28% 22%, #DAF1DE 0%, #20836F 30%, #165039 62%, #051F20 100%)',
              transform: `scale(${logoScale})`,
              boxShadow: '0 12px 34px rgba(0, 0, 0, 0.38)',
            }}
          >
            <Img
              src={staticFile(config.portraitSrc)}
              style={{
                position: 'absolute',
                left: '50%',
                top: 15,
                width: 430,
                height: 645,
                transform: 'translateX(-50%)',
                objectFit: 'contain',
              }}
            />
          </div>

          {/* Handle header */}
          <div
            style={{
              position: 'absolute',
              left: 586,
              top: 92,
              display: 'flex',
              alignItems: 'center',
              fontSize: 56,
              fontWeight: 700,
              color: '#FFFFFF',
              letterSpacing: '-0.02em',
              opacity: handleOp,
            }}
          >
            {config.socialHandle}
          </div>

          {/* Display Name */}
          <div
            style={{
              position: 'absolute',
              left: 586,
              top: 210,
              fontFamily: HEADING_FONT,
              fontSize: 48,
              fontWeight: 500,
              color: '#DAF1DE',
              letterSpacing: '0.01em',
              opacity: nameOp,
            }}
          >
            {config.socialName}
          </div>

          <div
            style={{
              position: 'absolute',
              left: 586,
              top: 278,
              color: '#C8E2D6',
              fontSize: 27,
              fontWeight: 500,
              opacity: nameOp,
            }}
          >
            Full-Stack Developer &amp; Web Experience Specialist
          </div>

          {/* Service specialties instead of social-media counters */}
          <div
            style={{
              position: 'absolute',
              left: 586,
              top: 354,
              display: 'flex',
              gap: 16,
              color: '#FFFFFF',
              opacity: statsLabelsOp,
            }}
          >
            {['Next.js', 'React', 'Node.js'].map((skill) => (
              <div
                key={skill}
                style={{
                  padding: '18px 23px',
                  borderRadius: 999,
                  border: '2px solid rgba(255,255,255,0.16)',
                  backgroundColor: 'rgba(255,255,255,0.07)',
                  fontSize: 26,
                  fontWeight: 600,
                  whiteSpace: 'nowrap',
                }}
              >
                {skill}
              </div>
            ))}
          </div>

          {/* Compact Upwork actions */}
          <div
            style={{
              position: 'absolute',
              left: 586,
              top: 562,
              display: 'flex',
              gap: 22,
            }}
          >
            {/* Hire Now -> Request Sent */}
            <div
              style={{
                width: 310,
                height: 94,
                borderRadius: 18,
                backgroundColor: isFollowing
                  ? '#165039'
                  : isHovering
                    ? '#165039'
                    : '#20836F',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transform: `scaleX(${btnScaleX}) scale(${followScale})`,
                transformOrigin: 'center center',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.25)',
              }}
            >
              <span
                style={{
                  opacity: btnTextOp,
                  fontFamily: HEADING_FONT,
                  color: '#FFFFFF',
                  fontSize: 54,
                  fontWeight: 600,
                  letterSpacing: '0.01em',
                }}
              >
                {isFollowing ? config.followingLabel : config.followLabel}
              </span>
            </div>

            {/* View Profile */}
            <div
              style={{
                width: 310,
                height: 94,
                borderRadius: 18,
                backgroundColor: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transform: `scaleX(${btnScaleX})`,
                transformOrigin: 'center center',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.25)',
              }}
            >
              <span
                style={{
                  opacity: btnTextOp,
                  fontFamily: HEADING_FONT,
                  color: '#111111',
                  fontSize: 54,
                  fontWeight: 600,
                  letterSpacing: '0.01em',
                }}
              >
                {config.messageLabel}
              </span>
            </div>
          </div>

          {/* Interactive Hand Cursor */}
          {cursorVisible && (
            <div
              style={{
                position: 'absolute',
                left: cursorX,
                top: cursorY,
                transform: `scale(${clickDip})`,
                pointerEvents: 'none',
              }}
            >
              <CursorPointer size={84} />
            </div>
          )}
        </div>

        {/* BACK FACE (revealed after 3D Y-axis flip) */}
        <div
          style={{
            ...cardSurfaceStyle,
            transform: 'rotateY(180deg)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span
            style={{
              opacity: outroTextOp,
              fontFamily: HEADING_FONT,
              color: '#FFFFFF',
              fontSize: 88,
              fontWeight: 500,
              letterSpacing: '0.01em',
            }}
          >
            {config.outroHandle}
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

