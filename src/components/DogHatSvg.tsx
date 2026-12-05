import React from 'react';
import type { HatId } from '../data/hats';

interface DogHatSvgProps {
  hatId: HatId;
  className?: string;
}

export const DogHatSvg: React.FC<DogHatSvgProps> = ({ hatId, className = '' }) => {
  if (hatId === 'chef') {
    return (
      <svg viewBox="0 0 64 44" className={className} aria-label="Chef Hat">
        <path
          d="M 14 28 C 6 22 10 8 22 10 C 26 2 38 2 42 10 C 54 8 58 22 50 28 Z"
          fill="#ffffff"
          stroke="#4a3222"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <rect x="14" y="27" width="36" height="10" rx="4" fill="#fffbeb" stroke="#4a3222" strokeWidth="3" />
      </svg>
    );
  }
  if (hatId === 'berry') {
    return (
      <svg viewBox="0 0 64 40" className={className} aria-label="Berry Beret">
        <ellipse cx="32" cy="24" rx="26" ry="12" fill="#fb7185" stroke="#4a3222" strokeWidth="3" />
        <path d="M 24 14 Q 32 8 40 14" fill="none" stroke="#4ade80" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="32" cy="11" r="4.5" fill="#4ade80" stroke="#4a3222" strokeWidth="2.5" />
      </svg>
    );
  }
  if (hatId === 'frog') {
    return (
      <svg viewBox="0 0 64 42" className={className} aria-label="Frog Hat">
        <path d="M 10 32 Q 32 10 54 32 Z" fill="#4ade80" stroke="#4a3222" strokeWidth="3" strokeLinejoin="round" />
        <circle cx="18" cy="15" r="8" fill="#4ade80" stroke="#4a3222" strokeWidth="3" />
        <circle cx="46" cy="15" r="8" fill="#4ade80" stroke="#4a3222" strokeWidth="3" />
        <circle cx="18" cy="15" r="3" fill="#4a3222" />
        <circle cx="46" cy="15" r="3" fill="#4a3222" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 40" className={className} aria-label="Cozy Bow">
      <polygon points="10,10 32,20 10,30" fill="#f472b6" stroke="#4a3222" strokeWidth="3" strokeLinejoin="round" />
      <polygon points="54,10 32,20 54,30" fill="#f472b6" stroke="#4a3222" strokeWidth="3" strokeLinejoin="round" />
      <circle cx="32" cy="20" r="6.5" fill="#fbcfe8" stroke="#4a3222" strokeWidth="3" />
    </svg>
  );
};
