import React from 'react';

interface CursorPointerProps {
  size?: number;
}

/** Crisp macOS-style pointing hand cursor matching kf_10 */
export const CursorPointer: React.FC<CursorPointerProps> = ({ size = 64 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        filter: 'drop-shadow(0px 4px 6px rgba(0, 0, 0, 0.35))',
      }}
    >
      <path
        d="M12.2 3.5C11.1 3.5 10.2 4.4 10.2 5.5V15.4L8.4 13.7C7.5 12.9 6.1 13 5.3 13.9C4.6 14.7 4.6 16 5.4 16.8L10.8 22.8C11.9 24.1 13.5 25 15.3 25H21.2C24.2 25 26.5 22.7 26.5 19.7V13.3C26.5 12.2 25.6 11.3 24.5 11.3C24 11.3 23.5 11.5 23.1 11.8C22.8 10.9 22 10.3 21 10.3C20.4 10.3 19.9 10.5 19.5 10.8C19.1 9.9 18.2 9.3 17.2 9.3C16.6 9.3 16 9.5 15.6 9.9V5.5C15.6 4.4 14.7 3.5 13.6 3.5H12.2Z"
        fill="#FFFFFF"
        stroke="#111111"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M15.6 15.5V20.5M19.2 15.5V20.5M22.8 16V20.5"
        stroke="#111111"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
};

