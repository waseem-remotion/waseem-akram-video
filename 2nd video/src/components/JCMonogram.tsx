import React from 'react';

interface JCMonogramProps {
  size?: number;
}

/** Isometric geometric JC shield monogram matching kf_09 */
export const JCMonogram: React.FC<JCMonogramProps> = ({ size = 260 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Left side "J" */}
      <path
        d="M89 24L42 52V74L68 58V148L46 134V112L26 123V148L89 186V24Z"
        fill="#0D0D0F"
      />
      {/* J 3D inner bevel */}
      <path
        d="M89 24L96 28V192L26 151V148L89 186V24Z"
        fill="#222226"
      />
      {/* Right side "C" */}
      <path
        d="M111 24L174 60V104L152 91V72L132 60V152L152 140V120L174 132V156L111 192V24Z"
        fill="#0D0D0F"
      />
      {/* C middle bar accent */}
      <path d="M132 102L156 116V134L132 120V102Z" fill="#0D0D0F" />
      {/* Outer isometric bottom chevron */}
      <path
        d="M26 156L100 199L174 156V165L100 208L26 165V156Z"
        fill="#0D0D0F"
      />
    </svg>
  );
};

