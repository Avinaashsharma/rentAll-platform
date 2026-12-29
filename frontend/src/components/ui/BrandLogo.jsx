import React, { useId } from 'react';

const BrandLogo = ({ className = 'h-7 w-7' }) => {
  const id = useId();
  const bgId = `${id}-bg`;
  const legId = `${id}-leg`;
  const clipId = `${id}-clip`;
  const shineId = `${id}-shine`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 40 40"
      fill="none"
      className={className}
      role="img"
      aria-label="RentAll Platform logo"
    >
      <defs>
        <linearGradient id={bgId} x1="4" y1="2" x2="36" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#090d16" />
        </linearGradient>
        <linearGradient id={legId} x1="17" y1="23" x2="29" y2="31" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fb923c" />
          <stop offset="100%" stopColor="#ea580c" />
        </linearGradient>
        <linearGradient id={shineId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="50%" stopColor="#ffffff" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <clipPath id={clipId}>
          <rect width="40" height="40" rx="10" />
        </clipPath>
      </defs>
      <rect width="40" height="40" rx="10" fill={`url(#${bgId})`} />
      <rect
        x="0.75"
        y="0.75"
        width="38.5"
        height="38.5"
        rx="9.25"
        stroke="#ffffff"
        strokeOpacity="0.14"
        strokeWidth="1.5"
      />
      {/* Stylized R stem + bowl */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M11.5 10.6C11.5 9.72 12.22 9 13.1 9H22.25A6.25 6.25 0 0 1 22.25 21.5H15.8V29.4C15.8 30.28 15.08 31 14.2 31H13.1C12.22 31 11.5 30.28 11.5 29.4V10.6ZM15.8 13H22.15A2.25 2.25 0 0 1 22.15 17.5H15.8V13Z"
        fill="#ffffff"
      />
      {/* Dynamic orange forward leg */}
      <path
        d="M18.3 23.5H22.4C22.9 23.5 23.4 23.75 23.7 24.15L28.25 29.75C28.75 30.35 28.32 31 27.55 31H23.55C23.05 31 22.58 30.76 22.28 30.36L17.6 24.75C17.1 24.15 17.53 23.5 18.3 23.5Z"
        fill={`url(#${legId})`}
      />
      {/* Diagonal shine sweep */}
      <g clipPath={`url(#${clipId})`} className="print:hidden motion-reduce:hidden">
        <g>
          <rect x="0" y="-8" width="16" height="56" transform="skewX(-20)" fill={`url(#${shineId})`} />
          <animateTransform
            attributeName="transform"
            type="translate"
            values="-28 0; 64 0; 64 0"
            keyTimes="0; 0.35; 1"
            calcMode="spline"
            keySplines="0.4 0 0.2 1; 0 0 1 1"
            dur="3.4s"
            repeatCount="indefinite"
          />
        </g>
      </g>
    </svg>
  );
};

export default BrandLogo;
