import {brand} from '../theme';
import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {DISPLAY_FONT} from '../fonts';

interface KineticTextProps {
  text: string;
  fontSize?: number;
  color?: string;
  glow?: boolean;
  top?: number;
  style?: React.CSSProperties;
}

export const KineticText: React.FC<KineticTextProps> = ({
  text, fontSize = 250, color = brand.mint, glow = true, top = 500, style = {},
}) => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 3, 6], [0.86, 1.035, 1], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div style={{
        position: 'absolute', top, left: 50, right: 50,
        textAlign: 'center', fontFamily: DISPLAY_FONT, fontWeight: 400,
        fontSize, lineHeight: 1, letterSpacing: '-1px', whiteSpace: 'pre-line',
        textTransform: 'uppercase', color,
        transform: `translateY(${interpolate(frame, [0, 5], [18, 0], {extrapolateRight: 'clamp'})}px) scale(${enter})`,
        opacity: interpolate(frame, [0, 2], [0.25, 1], {extrapolateRight: 'clamp'}),
        filter: `blur(${interpolate(frame, [0, 4], [7, 0], {extrapolateRight: 'clamp'})}px)`,
        textShadow: glow ? `0 0 24px ${brand.emerald}4d, 0 0 85px ${brand.emerald}33` : 'none',
        ...style,
      }}>{text}</div>
    </AbsoluteFill>
  );
};
