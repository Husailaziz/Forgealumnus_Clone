import React from 'react';

interface ForgeLogoProps {
  variant?: 'key' | 'wordmark-light' | 'wordmark-dark';
  height?: number;
}

export const ForgeLogo: React.FC<ForgeLogoProps> = ({
  variant = 'wordmark-light',
  height = 34,
}) => {
  if (variant === 'key') {
    return (
      <svg
        width={height}
        height={height}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Forge Alumnus Key Logo"
      >
        <circle cx="32" cy="18" r="10" stroke="#e53935" strokeWidth="5" />
        <path
          d="M32 28V54M32 42H43M32 50H40"
          stroke="#e53935"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  const textColor = variant === 'wordmark-light' ? '#ffffff' : '#023363';
  const subColor = variant === 'wordmark-light' ? 'rgba(255,255,255,0.72)' : '#555b6d';

  return (
    <div className="d-inline-flex align-items-center gap-2">
      <svg
        width={height}
        height={height}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="32" cy="18" r="9.5" stroke="#e53935" strokeWidth="4.8" />
        <path
          d="M32 27.5V54M32 42H43M32 50H40"
          stroke="#e53935"
          strokeWidth="4.8"
          strokeLinecap="round"
        />
      </svg>
      <div className="brand-text lh-1">
        <div
          style={{
            color: textColor,
            fontWeight: 700,
            fontSize: `${Math.round(height * 0.44)}px`,
            letterSpacing: '0.03em',
          }}
        >
          FORGE ALUMNUS
        </div>
        <div
          style={{
            color: subColor,
            fontSize: `${Math.max(8, Math.round(height * 0.24))}px`,
            letterSpacing: '0.04em',
            marginTop: '3px',
          }}
        >
          Accelerating Futures
        </div>
      </div>
    </div>
  );
};
