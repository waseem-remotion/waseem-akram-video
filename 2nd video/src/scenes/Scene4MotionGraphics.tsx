import React from 'react';
import { AbsoluteFill, Easing, interpolate, OffthreadVideo, staticFile, useCurrentFrame } from 'remotion';
import { GradientTitle } from '../components/GradientTitle';
import { HEADING_FONT } from '../config/fonts';
import { COLORS, PortfolioConfig } from '../config/portfolioConfig';

interface Scene4MotionGraphicsProps {
  config: PortfolioConfig;
  fontFamily: string;
}

const PayflixCardContent: React.FC<{
  frame: number;
  greeting: string;
  fontFamily: string;
}> = ({ frame, greeting, fontFamily }) => {
  // Phase 1: "Hi there, Payflix here" (0..58)
  // Phase 2: Chrome-inspired 4-color circular wipe (34..60)
  // Phase 3: Flat 2D office scene (58..101)
  const wipeScale = interpolate(frame, [34, 43, 60], [2.4, 1.05, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const wipeRotate = interpolate(frame, [34, 60], [-30, 145], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const showWipe = frame >= 34 && frame <= 60;
  const showOffice = frame >= 44;

  // Office animations (start around frame 58..96)
  const lampDrop = interpolate(frame, [62, 72], [-85, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.back(1.2)),
  });
  const officePop = interpolate(frame, [64, 74], [0.2, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.back(1.3)),
  });
  const officeOpacity = interpolate(frame, [62, 68], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const walkX = interpolate(frame, [78, 98], [-35, 58], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const stride = Math.sin(frame * 0.65) * 10;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        backgroundColor: COLORS.cream,
        position: 'relative',
        overflow: 'hidden',
        fontFamily,
      }}
    >
      {/* Phase 1: Greeting text */}
      {!showOffice && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 28,
            fontWeight: 500,
            color: '#231E19',
            letterSpacing: '-0.01em',
          }}
        >
          {greeting}
        </div>
      )}

      {/* Phase 3: Flat 2D Vector Office Scene */}
      {showOffice && (
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 726 412"
          style={{ position: 'absolute', inset: 0 }}
        >
          {/* Left & Right Blue Sky Windows */}
          <g
            style={{
              opacity: officeOpacity,
              transform: `scale(${officePop})`,
              transformOrigin: '363px 206px',
            }}
          >
            {/* Left Window */}
            <rect
              x="148"
              y="112"
              width="126"
              height="92"
              rx="3"
              fill="#7FC4F9"
              stroke="#D5CFC1"
              strokeWidth="4"
            />
            <rect x="148" y="138" width="126" height="8" fill="#FFFFFF" opacity="0.85" />
            <rect x="148" y="160" width="90" height="8" fill="#FFFFFF" opacity="0.7" />
            <circle cx="182" cy="186" r="14" fill="#FFFFFF" opacity="0.9" />
            <circle cx="198" cy="188" r="11" fill="#FFFFFF" opacity="0.9" />

            {/* Right Window */}
            <rect
              x="460"
              y="112"
              width="126"
              height="92"
              rx="3"
              fill="#7FC4F9"
              stroke="#D5CFC1"
              strokeWidth="4"
            />
            <rect x="460" y="138" width="126" height="8" fill="#FFFFFF" opacity="0.85" />
            <rect x="488" y="162" width="98" height="8" fill="#FFFFFF" opacity="0.7" />

            {/* Center Whiteboard Stand */}
            <line x1="312" y1="248" x2="312" y2="316" stroke="#8B877E" strokeWidth="4" />
            <line x1="414" y1="248" x2="414" y2="316" stroke="#8B877E" strokeWidth="4" />
            <line x1="296" y1="274" x2="430" y2="274" stroke="#A7A399" strokeWidth="4" />
            <rect
              x="284"
              y="120"
              width="158"
              height="128"
              rx="4"
              fill="#E5E1D6"
              stroke="#7A766E"
              strokeWidth="4"
            />

            {/* Floor Line */}
            <line x1="210" y1="318" x2="520" y2="318" stroke="#9C978C" strokeWidth="2.5" />

            {/* Left Plant (Green-themed flowers in Red Pot) */}
            <path d="M266 286 L256 254 M266 286 L276 252" stroke="#4D8C3B" strokeWidth="3" />
            <circle cx="256" cy="248" r="10" fill="#DAF1DE" />
            <circle cx="276" cy="246" r="9" fill="#20836F" />
            <polygon points="252,286 280,286 276,318 256,318" fill="#D93D28" />

            {/* Right Plant (Green Cactus in Blue Pot) */}
            <rect x="454" y="210" width="22" height="76" rx="11" fill="#46A15A" />
            <path
              d="M454 252 H442 V234"
              stroke="#46A15A"
              strokeWidth="12"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M476 244 H488 V226"
              stroke="#46A15A"
              strokeWidth="11"
              strokeLinecap="round"
              fill="none"
            />
            <polygon points="446,284 484,284 479,318 451,318" fill="#3B6CD8" />
          </g>

          {/* Hanging Pendant Lamps */}
          <g transform={`translate(0, ${lampDrop})`}>
            <line x1="242" y1="0" x2="242" y2="92" stroke="#222222" strokeWidth="2.5" />
            <path d="M222 104 C222 90, 262 90, 262 104 Z" fill="#181818" />
            <line x1="386" y1="0" x2="386" y2="92" stroke="#222222" strokeWidth="2.5" />
            <path d="M366 104 C366 90, 406 90, 406 104 Z" fill="#181818" />
          </g>

          {/* Flat Vector Character Walking In from Left */}
          <g transform={`translate(${walkX}, 116)`}>
            {/* Head */}
            <circle cx="26" cy="18" r="12" fill="#E8B899" />
            <path d="M16 14 C16 6, 36 6, 36 16 Z" fill="#1D1D22" />
            {/* Torso (white shirt) */}
            <rect x="14" y="32" width="24" height="62" rx="8" fill="#FFFFFF" stroke="#DCD8CE" strokeWidth="2" />
            {/* Back Leg */}
            <line
              x1="22"
              y1="92"
              x2={14 - stride}
              y2="196"
              stroke="#1E2756"
              strokeWidth="11"
              strokeLinecap="round"
            />
            {/* Front Leg */}
            <line
              x1="30"
              y1="92"
              x2={38 + stride}
              y2="196"
              stroke="#283576"
              strokeWidth="11"
              strokeLinecap="round"
            />
            {/* Swinging Arm */}
            <line
              x1="26"
              y1="42"
              x2={26 - stride * 0.8}
              y2="92"
              stroke="#E8B899"
              strokeWidth="7"
              strokeLinecap="round"
            />
          </g>
        </svg>
      )}

      {/* Phase 2: Chrome-style 4-color circular wipe overlay */}
      {showWipe && wipeScale > 0.01 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            pointerEvents: 'none',
          }}
        >
          <svg
            width="460"
            height="460"
            viewBox="0 0 200 200"
            style={{
              transform: `scale(${wipeScale}) rotate(${wipeRotate}deg)`,
            }}
          >
            {/* Red upper-left arc */}
            <path
              d="M100 100 L100 8 A92 92 0 0 1 186 68 Z"
              fill="#EA4335"
            />
            {/* Green-theme left arc */}
            <path
              d="M100 100 L22 52 A92 92 0 0 1 100 8 Z"
              fill="#20836F"
            />
            {/* Green bottom-left arc */}
            <path
              d="M100 100 L96 192 A92 92 0 0 1 22 52 Z"
              fill="#34A853"
            />
            {/* Blue right arc */}
            <path
              d="M100 100 L186 68 A92 92 0 0 1 96 192 Z"
              fill="#4285F4"
            />
            {/* Center cream hole */}
            <circle cx="100" cy="100" r="46" fill={COLORS.cream} />
            {/* Small center red dot during collapse */}
            {frame >= 44 && <circle cx="100" cy="100" r="24" fill="#EA4335" />}
          </svg>
        </div>
      )}
    </div>
  );
};

const UberCardContent: React.FC<{
  frame: number;
  words: [string, string, string];
  brand: string;
  fontFamily: string;
}> = ({ frame, words, brand, fontFamily }) => {
  // 0..5: "Secure" + black arc
  // 6..20: "Reliable" on black + white arc
  // 21..46: "Cheap" + strike-through + growing black circle
  // 47..101: Black->White fade + "Uber" + red location pin
  const isPhaseSecure = frame <= 5;
  const isPhaseReliable = frame >= 6 && frame <= 20;
  const isPhaseCheap = frame >= 21 && frame <= 46;
  const isPhaseUber = frame >= 47;

  // Stroke animations
  const reliableArcProgress = interpolate(frame, [6, 20], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cheapStrikeProgress = interpolate(frame, [22, 29], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const blackDotRadius = interpolate(frame, [40, 46], [0, 500], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.quad),
  });

  // Uber phase bg interpolation: black (47..71) -> white (72..84)
  const whiteMix = interpolate(frame, [71, 84], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const uberBg = `rgb(${Math.round(whiteMix * 255)}, ${Math.round(
    whiteMix * 255
  )}, ${Math.round(whiteMix * 255)})`;

  const uberOp = interpolate(frame, [60, 68], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const uberTrack = interpolate(frame, [60, 71], [20, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const pinScale = interpolate(frame, [91, 96], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.back(2)),
  });

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
        fontFamily,
        backgroundColor: isPhaseReliable
          ? '#000000'
          : isPhaseUber
            ? uberBg
            : '#FFFFFF',
      }}
    >
      {/* "Secure" */}
      {isPhaseSecure && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span
            style={{
              fontSize: 38,
              fontWeight: 800,
              color: '#0A0A0A',
              letterSpacing: '-0.02em',
            }}
          >
            {words[0]}
          </span>
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 714 403"
            style={{ position: 'absolute', inset: 0 }}
          >
            <path
              d="M350 220 C410 340, 290 360, 240 315"
              stroke="#0A0A0A"
              strokeWidth="16"
              strokeLinecap="round"
              fill="none"
            />
          </svg>
        </div>
      )}

      {/* "Reliable" */}
      {isPhaseReliable && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span
            style={{
              fontSize: 40,
              fontWeight: 800,
              color: '#FFFFFF',
              letterSpacing: '-0.02em',
            }}
          >
            {words[1]}
          </span>
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 714 403"
            style={{ position: 'absolute', inset: 0 }}
          >
            <path
              d="M60 280 C50 385, 210 390, 295 270"
              stroke="#FFFFFF"
              strokeWidth="22"
              strokeLinecap="round"
              fill="none"
              strokeDasharray="420"
              strokeDashoffset={420 * (1 - reliableArcProgress)}
            />
          </svg>
        </div>
      )}

      {/* "Cheap" + black brush strike + growing black circle */}
      {isPhaseCheap && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span
            style={{
              fontSize: 40,
              fontWeight: 800,
              color: '#0A0A0A',
              letterSpacing: '-0.02em',
            }}
          >
            {words[2]}
          </span>
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 714 403"
            style={{ position: 'absolute', inset: 0 }}
          >
            <line
              x1="275"
              y1="205"
              x2={275 + 170 * cheapStrikeProgress}
              y2="198"
              stroke="#0A0A0A"
              strokeWidth="18"
              strokeLinecap="round"
            />
            {blackDotRadius > 0 && (
              <circle cx="357" cy="201" r={blackDotRadius} fill="#000000" />
            )}
          </svg>
        </div>
      )}

      {/* "Uber" Badge + Red Pin */}
      {isPhaseUber && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 28,
          }}
        >
          <div
            style={{
              width: 90,
              height: 90,
              borderRadius: 16,
              backgroundColor: '#0B0B0D',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: uberOp,
              boxShadow:
                whiteMix > 0.5 ? '0 8px 20px rgba(0,0,0,0.18)' : 'none',
            }}
          >
            <span
              style={{
                color: '#FFFFFF',
                fontSize: 30,
                fontWeight: 500,
                letterSpacing: `${uberTrack}px`,
                marginRight: `-${uberTrack}px`,
              }}
            >
              {brand}
            </span>
          </div>

          {frame >= 91 && (
            <svg
              width="52"
              height="66"
              viewBox="0 0 24 30"
              fill="none"
              style={{
                transform: `scale(${pinScale})`,
              }}
            >
              <path
                d="M12 1.5C6.75 1.5 2.5 5.75 2.5 11C2.5 18.1 12 28.5 12 28.5C12 28.5 21.5 18.1 21.5 11C21.5 5.75 17.25 1.5 12 1.5ZM12 14.5C10.07 14.5 8.5 12.93 8.5 11C8.5 9.07 10.07 7.5 12 7.5C13.93 7.5 15.5 9.07 15.5 11C15.5 12.93 13.93 14.5 12 14.5Z"
                fill={COLORS.uberRed}
              />
            </svg>
          )}
        </div>
      )}
    </div>
  );
};

export const Scene4MotionGraphics: React.FC<Scene4MotionGraphicsProps> = ({
  config,
  fontFamily,
}) => {
  // Local frame 0 = global frame 258
  const frame = useCurrentFrame();

  // Drop-ins from top (right enters slightly before left, matching F258..F267)
  const rightDrop = interpolate(frame, [0, 7], [-520, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const leftDrop = interpolate(frame, [2, 9], [-580, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Exit upward out of frame (local 92..100 => F350..F358)
  const exitY = interpolate(frame, [92, 100], [0, -1180], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.cubic),
  });

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <AbsoluteFill style={{ transform: `translateY(${exitY}px)` }}>
        {/* Title */}
        <div
          style={{
            position: 'absolute',
            top: 98,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <GradientTitle
            text={config.motionGraphicsTitle}
            startFrame={6}
            staggerFrames={4}
            fontSize={82}
            fontFamily={HEADING_FONT}
          />
        </div>

        {/* Left 16:9 Card (Payflix -> Chrome Wipe -> 2D Office) */}
        <div
          style={{
            position: 'absolute',
            left: 154,
            top: 280,
            width: 726,
            height: 700,
            borderRadius: 28,
            overflow: 'hidden',
            transform: `translateY(${leftDrop}px)`,
            boxShadow: '0 18px 44px rgba(0, 0, 0, 0.22)',
          }}
        >
          <OffthreadVideo src={staticFile(config.personalClips[0])} muted style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top'}} />
        </div>

        {/* Right 16:9 Card (Secure -> Reliable -> Cheap -> Uber) */}
        <div
          style={{
            position: 'absolute',
            left: 1024,
            top: 280,
            width: 714,
            height: 700,
            borderRadius: 28,
            overflow: 'hidden',
            transform: `translateY(${rightDrop}px)`,
            boxShadow: '0 18px 44px rgba(0, 0, 0, 0.22)',
          }}
        >
          <OffthreadVideo src={staticFile(config.personalClips[1])} muted style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top'}} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

