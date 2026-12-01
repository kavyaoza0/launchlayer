import { useId } from 'react';

interface TesseloMarkProps {
  className?: string;
}

/**
 * Signature folded-ribbon "T" brand mark shared across navigation and footer lockups.
 */
export function TesseloMark({ className = 'h-5 w-auto' }: TesseloMarkProps) {
  const uid = useId().replace(/:/g, '');
  const leftId = `tm-left-${uid}`;
  const rightId = `tm-right-${uid}`;
  const foldId = `tm-fold-${uid}`;

  return (
    <svg
      viewBox="0 0 180 136"
      aria-hidden="true"
      className={className}
      fill="none"
    >
      <defs>
        <linearGradient id={leftId} x1="12%" y1="15%" x2="92%" y2="85%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="56%" stopColor="#E4EEF9" />
          <stop offset="100%" stopColor="#9ABCE2" />
        </linearGradient>
        <linearGradient id={rightId} x1="92%" y1="10%" x2="22%" y2="95%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="36%" stopColor="#DCE9F9" />
          <stop offset="70%" stopColor="#B8D2EF" />
          <stop offset="100%" stopColor="#EEF5FF" />
        </linearGradient>
        <linearGradient id={foldId} x1="25%" y1="10%" x2="85%" y2="85%">
          <stop offset="0%" stopColor="#071122" stopOpacity="0.64" />
          <stop offset="48%" stopColor="#172A4A" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#F0F6FF" stopOpacity="0" />
        </linearGradient>
      </defs>

      <path
        d="M 16 54 L 42 20 H 92 C 80 25, 72 37, 70 54 H 16 Z"
        fill={`url(#${leftId})`}
      />
      <path
        d="M 110 20 H 162 L 136 54 H 114 C 109 54, 106 57, 106 64 V 82 C 106 102, 92 116, 74 124 V 58 C 74 36, 90 20, 110 20 Z"
        fill={`url(#${rightId})`}
      />
      <path
        d="M 110 20 C 90 20, 74 36, 74 58 V 86 C 84 68, 96 58, 114 54 H 118 C 104 42, 102 28, 110 20 Z"
        fill={`url(#${foldId})`}
      />
      <path
        d="M 110 20.5 H 161 M 74.5 58 C 74.5 36.5, 90 20.5, 110 20.5"
        stroke="rgba(255,255,255,0.45)"
        strokeWidth="0.9"
      />
    </svg>
  );
}

/**
 * Geometric "T ☰ S S E L O" vector wordmark matching the refresh intro animation.
 */
export function TesseloWordmark({ className = 'h-3.5 w-auto' }: TesseloMarkProps) {
  return (
    <svg
      viewBox="0 0 348 46"
      aria-hidden="true"
      className={className}
      fill="none"
    >
      {/* T */}
      <g stroke="#F4F8FF" strokeWidth="3.1" strokeLinecap="square">
        <path d="M 2 10 H 34" />
        <path d="M 18 10 V 36" />
      </g>

      {/* ☰ (Three-bar geometric E) */}
      <g stroke="#F4F8FF" strokeWidth="3.1" strokeLinecap="square">
        <path d="M 58 10 H 86" />
        <path d="M 58 23 H 86" />
        <path d="M 58 36 H 86" />
      </g>

      {/* S */}
      <path
        d="M 137 14.5 C 136 10.5, 130.5 9.2, 124 9.2 C 116.5 9.2, 111.5 12, 111.5 16 C 111.5 20.5, 117 21.8, 124.5 22.8 C 132.5 23.8, 138 25.5, 138 30.2 C 138 34.4, 132 36.8, 124 36.8 C 116.5 36.8, 111 34.2, 110 30.2"
        stroke="#F4F8FF"
        strokeWidth="3.1"
        strokeLinecap="round"
      />

      {/* S */}
      <path
        d="M 189 14.5 C 188 10.5, 182.5 9.2, 176 9.2 C 168.5 9.2, 163.5 12, 163.5 16 C 163.5 20.5, 169 21.8, 176.5 22.8 C 184.5 23.8, 190 25.5, 190 30.2 C 190 34.4, 184 36.8, 176 36.8 C 168.5 36.8, 163 34.2, 162 30.2"
        stroke="#F4F8FF"
        strokeWidth="3.1"
        strokeLinecap="round"
      />

      {/* E */}
      <g stroke="#F4F8FF" strokeWidth="3.1" strokeLinecap="square">
        <path d="M 240 10 H 214 V 36 H 240" />
        <path d="M 214 23 H 236" />
      </g>

      {/* L */}
      <path
        d="M 264 9.5 V 36 H 289"
        stroke="#F4F8FF"
        strokeWidth="3.1"
        strokeLinecap="square"
      />

      {/* O */}
      <ellipse
        cx="329.5"
        cy="23"
        rx="16.5"
        ry="13.8"
        stroke="#F4F8FF"
        strokeWidth="3.1"
      />
    </svg>
  );
}

export default TesseloMark;
