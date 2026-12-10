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
  if (hatId === 'sprout') {
    return (
      <svg viewBox="0 0 64 44" className={className} aria-label="Tiny Sprout">
        <path d="M 32 38 Q 32 22 32 18" fill="none" stroke="#15803d" strokeWidth="4" strokeLinecap="round" />
        <path d="M 32 22 Q 16 10 14 22 Q 22 28 32 22 Z" fill="#4ade80" stroke="#4a3222" strokeWidth="3" strokeLinejoin="round" />
        <path d="M 32 20 Q 48 8 50 20 Q 42 26 32 20 Z" fill="#86efac" stroke="#4a3222" strokeWidth="3" strokeLinejoin="round" />
      </svg>
    );
  }
  if (hatId === 'shades') {
    return (
      <svg viewBox="0 0 64 34" className={className} aria-label="Cozy Shades">
        <rect x="6" y="10" width="22" height="14" rx="5" fill="#1c1917" stroke="#4a3222" strokeWidth="3" />
        <rect x="36" y="10" width="22" height="14" rx="5" fill="#1c1917" stroke="#4a3222" strokeWidth="3" />
        <line x1="28" y1="15" x2="36" y2="15" stroke="#4a3222" strokeWidth="3.5" />
        <line x1="11" y1="14" x2="18" y2="14" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
        <line x1="41" y1="14" x2="48" y2="14" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
      </svg>
    );
  }
  if (hatId === 'bunny') {
    return (
      <svg viewBox="0 0 64 48" className={className} aria-label="Bunny Ears">
        <ellipse cx="22" cy="22" rx="8" ry="18" transform="rotate(-10 22 22)" fill="#fffaf2" stroke="#4a3222" strokeWidth="3" />
        <ellipse cx="22" cy="23" rx="4" ry="12" transform="rotate(-10 22 23)" fill="#fbcfe8" />
        <ellipse cx="42" cy="22" rx="8" ry="18" transform="rotate(10 42 22)" fill="#fffaf2" stroke="#4a3222" strokeWidth="3" />
        <ellipse cx="42" cy="23" rx="4" ry="12" transform="rotate(10 42 23)" fill="#fbcfe8" />
      </svg>
    );
  }
  if (hatId === 'crown') {
    return (
      <svg viewBox="0 0 64 42" className={className} aria-label="Royal Crown">
        <polygon
          points="10,34 14,12 25,22 32,8 39,22 50,12 54,34"
          fill="#fbbf24"
          stroke="#4a3222"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <circle cx="32" cy="24" r="3.5" fill="#fb7185" stroke="#4a3222" strokeWidth="2" />
        <circle cx="20" cy="26" r="2.8" fill="#60a5fa" stroke="#4a3222" strokeWidth="2" />
        <circle cx="44" cy="26" r="2.8" fill="#60a5fa" stroke="#4a3222" strokeWidth="2" />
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
