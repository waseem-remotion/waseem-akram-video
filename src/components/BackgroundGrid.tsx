import {brand} from '../theme';
import React from "react";
import { useCurrentFrame } from "remotion";

export const BackgroundGrid: React.FC<{ opacity?: number }> = ({ opacity = 0.35 }) => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: brand.pine,
        backgroundImage: `
          linear-gradient(to right, ${brand.softMint}0d 1px, transparent 1px),
          linear-gradient(to bottom, ${brand.softMint}0d 1px, transparent 1px)
        `,
        backgroundSize: "60px 60px",
        backgroundPosition: `0px ${frame * 0.5}px`,
        opacity,
        pointerEvents: "none",
      }}
    />
  );
};

