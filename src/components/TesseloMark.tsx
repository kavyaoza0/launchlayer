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
    </svg>
  );
}

export default TesseloMark;
