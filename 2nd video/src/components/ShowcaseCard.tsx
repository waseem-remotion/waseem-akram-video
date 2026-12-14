import React from 'react';
import { OffthreadVideo, staticFile } from 'remotion';

interface ShowcaseCardProps {
  clipSrc: string;
  x: number;
  y: number;
  width: number;
  height: number;
  borderRadius?: number;
  /** Y offset added to resting y (for drop-in / exit animations) */
  offsetY?: number;
}

export const ShowcaseCard: React.FC<ShowcaseCardProps> = ({
  clipSrc,
  x,
  y,
  width,
  height,
  borderRadius = 40,
  offsetY = 0,
}) => {
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width,
        height,
        borderRadius,
        overflow: 'hidden',
        transform: `translateY(${offsetY}px)`,
        boxShadow: '0 22px 52px rgba(0, 0, 0, 0.22)',
        backgroundColor: '#0B2D26',
      }}
    >
      <OffthreadVideo
        muted
        src={staticFile(clipSrc)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center top',
        }}
      />
    </div>
  );
};

