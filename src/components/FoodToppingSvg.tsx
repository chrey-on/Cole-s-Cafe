import React from 'react';

export type ToppingVisualKind =
  | 'chocolates'
  | 'marshmallows'
  | 'glaze'
  | 'cream'
  | 'foam'
  | 'caramel'
  | 'honey'
  | 'cocoa'
  | 'dust'
  | 'cinnamon'
  | 'graham'
  | 'cookies'
  | 'brownie'
  | 'icecream'
  | 'butter'
  | 'boba'
  | 'jelly'
  | 'buko'
  | 'cheese'
  | 'ube'
  | 'sago'
  | 'wafer'
  | 'mango'
  | 'lychee'
  | 'blueberry'
  | 'banana'
  | 'orange'
  | 'honeydew'
  | 'apple'
  | 'toyomansi'
  | 'garlicbits'
  | 'mayo'
  | 'vinegar'
  | 'sweetsauce'
  | 'garlicrice'
  | 'calamansi'
  | 'cheesepowder'
  | 'chicharon'
  | 'egg'
  | 'peanut';

interface FoodToppingSvgProps {
  kind: ToppingVisualKind;
  className?: string;
}

const INK = '#4a3222';

export const FoodToppingSvg: React.FC<FoodToppingSvgProps> = ({ kind, className = 'w-5 h-5' }) => {
  switch (kind) {
    case 'chocolates':
      return (
        <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
          <g transform="rotate(-12 14 14)">
            <rect x="6" y="4" width="16" height="20" rx="3" fill="#6b3e26" stroke={INK} strokeWidth="2" />
            <line x1="14" y1="5" x2="14" y2="23" stroke="#4a2816" strokeWidth="1.5" />
            <line x1="7" y1="11" x2="21" y2="11" stroke="#4a2816" strokeWidth="1.5" />
            <line x1="7" y1="17" x2="21" y2="17" stroke="#4a2816" strokeWidth="1.5" />
            <path d="M 6 15 L 22 15 L 22 24 L 6 24 Z" fill="#e11d48" stroke={INK} strokeWidth="1.6" />
          </g>
        </svg>
      );
    case 'marshmallows':
      return (
        <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
          <rect x="4" y="10" width="11" height="10" rx="4" fill="#fffaf2" stroke={INK} strokeWidth="1.8" />
          <rect x="13" y="8" width="11" height="10" rx="4" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
          <rect x="9" y="14" width="11" height="9" rx="4" fill="#fef3c7" stroke={INK} strokeWidth="1.8" />
        </svg>
      );
    case 'glaze':
    case 'cream':
    case 'foam':
      return (
        <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
          <path
            d="M 5 19 C 5 14 9 12 11 11 C 12 7 15 5 15 5 C 16 8 18 10 20 12 C 23 13 24 16 23 19 C 22 22 6 22 5 19 Z"
            fill="#fffbeb"
            stroke={INK}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path d="M 11 15 Q 15 17 19 15" fill="none" stroke="#e7d3b8" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'caramel':
    case 'honey':
      return (
        <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
          <path
            d="M 14 4 C 14 4 22 13 22 18 A 8 8 0 1 1 6 18 C 6 13 14 4 14 4 Z"
            fill={kind === 'caramel' ? '#d97706' : '#fbbf24'}
            stroke={INK}
            strokeWidth="1.8"
          />
          <circle cx="11" cy="17" r="2" fill="#fef3c7" opacity="0.8" />
        </svg>
      );
    case 'cocoa':
    case 'dust':
      return (
        <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
          <circle cx="10" cy="15" r="3" fill={kind === 'dust' ? '#65a30d' : '#78350f'} stroke={INK} strokeWidth="1.2" />
          <circle cx="17" cy="11" r="2.6" fill={kind === 'dust' ? '#4d7c0f' : '#5c280a'} stroke={INK} strokeWidth="1.2" />
          <circle cx="18" cy="18" r="2.8" fill={kind === 'dust' ? '#84cc16' : '#92400e'} stroke={INK} strokeWidth="1.2" />
          <circle cx="13" cy="20" r="2" fill={kind === 'dust' ? '#65a30d' : '#78350f'} />
        </svg>
      );
    case 'cinnamon':
      return (
        <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
          <g transform="rotate(-24 14 14)">
            <rect x="6" y="10" width="16" height="8" rx="3.5" fill="#9a3412" stroke={INK} strokeWidth="1.8" />
            <circle cx="8" cy="14" r="2.2" fill="#fde68a" />
          </g>
        </svg>
      );
    case 'graham':
    case 'cookies':
      return (
        <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
          <circle cx="14" cy="14" r="9" fill="#d97706" stroke={INK} strokeWidth="1.8" />
          <circle cx="11" cy="11" r="1.6" fill="#4a2816" />
          <circle cx="17" cy="12" r="1.5" fill="#4a2816" />
          <circle cx="13" cy="17" r="1.6" fill="#4a2816" />
        </svg>
      );
    case 'brownie':
      return (
        <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
          <polygon points="5,13 13,7 23,11 15,17" fill="#78350f" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
          <polygon points="5,13 15,17 15,23 5,19" fill="#5c280a" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
          <polygon points="15,17 23,11 23,17 15,23" fill="#451a03" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );
    case 'icecream':
      return (
        <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
          <circle cx="14" cy="15" r="8.5" fill="#fffbeb" stroke={INK} strokeWidth="1.8" />
          <path d="M 7 18 Q 14 21 21 18" fill="none" stroke="#fde68a" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="14" cy="6.5" r="3" fill="#ef4444" stroke={INK} strokeWidth="1.4" />
        </svg>
      );
    case 'butter':
    case 'cheese':
      return (
        <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
          <rect x="6" y="9" width="16" height="11" rx="3" fill="#fde047" stroke={INK} strokeWidth="1.8" />
          <rect x="9" y="11" width="10" height="3" rx="1.5" fill="#fef9c3" opacity="0.8" />
        </svg>
      );
    case 'boba':
    case 'sago':
      return (
        <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
          <circle cx="10" cy="17" r="4" fill={kind === 'sago' ? '#fffaf2' : '#292524'} stroke={INK} strokeWidth="1.5" />
          <circle cx="18" cy="17" r="4" fill={kind === 'sago' ? '#fffaf2' : '#292524'} stroke={INK} strokeWidth="1.5" />
          <circle cx="14" cy="11" r="4" fill={kind === 'sago' ? '#ffffff' : '#44403c'} stroke={INK} strokeWidth="1.5" />
        </svg>
      );
    case 'jelly':
      return (
        <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
          <rect x="6" y="10" width="9" height="9" rx="2" fill="#451a03" stroke={INK} strokeWidth="1.6" />
          <rect x="13" y="8" width="9" height="9" rx="2" fill="#78350f" stroke={INK} strokeWidth="1.6" />
        </svg>
      );
    case 'buko':
      return (
        <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
          <path d="M 6 16 Q 14 8 22 14 Q 14 14 6 20 Z" fill="#ffffff" stroke={INK} strokeWidth="1.6" />
          <path d="M 8 20 Q 15 14 23 19 Q 15 19 8 23 Z" fill="#f8fafc" stroke={INK} strokeWidth="1.6" />
        </svg>
      );
    case 'ube':
      return (
        <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
          <circle cx="14" cy="15" r="8" fill="#a855f7" stroke={INK} strokeWidth="1.8" />
          <circle cx="11" cy="12" r="2.2" fill="#e9d5ff" opacity="0.7" />
        </svg>
      );
    case 'wafer':
      return (
        <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
          <g transform="rotate(20 14 14)">
            <rect x="9" y="4" width="10" height="20" rx="2" fill="#f59e0b" stroke={INK} strokeWidth="1.8" />
            <line x1="10" y1="9" x2="18" y2="13" stroke="#b45309" strokeWidth="1.4" />
            <line x1="10" y1="15" x2="18" y2="19" stroke="#b45309" strokeWidth="1.4" />
          </g>
        </svg>
      );
    case 'mango':
      return (
        <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
          <rect x="5" y="10" width="10" height="10" rx="2.5" fill="#fbbf24" stroke={INK} strokeWidth="1.6" />
          <rect x="13" y="8" width="10" height="10" rx="2.5" fill="#f59e0b" stroke={INK} strokeWidth="1.6" />
        </svg>
      );
    case 'lychee':
      return (
        <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
          <circle cx="14" cy="14" r="8.5" fill="#fff1f2" stroke={INK} strokeWidth="1.8" />
          <circle cx="14" cy="14" r="3.5" fill="#fb7185" opacity="0.55" />
        </svg>
      );
    case 'blueberry':
      return (
        <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
          <circle cx="11" cy="16" r="5.5" fill="#3b82f6" stroke={INK} strokeWidth="1.6" />
          <circle cx="18" cy="13" r="5.5" fill="#2563eb" stroke={INK} strokeWidth="1.6" />
          <circle cx="18" cy="10.5" r="1.6" fill="#1e3a8a" />
        </svg>
      );
    case 'banana':
      return (
        <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
          <ellipse cx="14" cy="14" rx="8.5" ry="6.5" fill="#fef08a" stroke={INK} strokeWidth="1.8" />
          <circle cx="14" cy="14" r="1.4" fill="#ca8a04" />
        </svg>
      );
    case 'orange':
      return (
        <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
          <path d="M 5 17 A 9 9 0 0 1 23 17 Z" fill="#fb923c" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
          <line x1="14" y1="17" x2="10" y2="11" stroke="#fff7ed" strokeWidth="1.3" />
          <line x1="14" y1="17" x2="18" y2="11" stroke="#fff7ed" strokeWidth="1.3" />
        </svg>
      );
    case 'honeydew':
      return (
        <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
          <rect x="6" y="9" width="10" height="10" rx="2.5" fill="#86efac" stroke={INK} strokeWidth="1.6" />
          <rect x="13" y="11" width="9" height="9" rx="2.5" fill="#4ade80" stroke={INK} strokeWidth="1.6" />
        </svg>
      );
    case 'apple':
      return (
        <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
          <path d="M 8 20 Q 5 10 14 8 Q 23 10 20 20 Q 14 23 8 20 Z" fill="#ef4444" stroke={INK} strokeWidth="1.8" />
          <path d="M 10 18 Q 9 11 14 10 Q 19 11 18 18 Q 14 20 10 18 Z" fill="#fef9c3" />
        </svg>
      );
    case 'toyomansi':
    case 'vinegar':
    case 'sweetsauce':
      return (
        <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
          <ellipse cx="14" cy="17" rx="9" ry="5.5" fill="#fffaf2" stroke={INK} strokeWidth="1.7" />
          <ellipse
            cx="14"
            cy="16.5"
            rx="6.5"
            ry="3.5"
            fill={kind === 'vinegar' ? '#fef3c7' : kind === 'sweetsauce' ? '#92400e' : '#451a03'}
          />
        </svg>
      );
    case 'garlicbits':
      return (
        <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
          <circle cx="9.5" cy="16" r="3" fill="#d97706" stroke={INK} strokeWidth="1.2" />
          <circle cx="16.5" cy="11.5" r="2.8" fill="#b45309" stroke={INK} strokeWidth="1.2" />
          <circle cx="17.5" cy="18.5" r="2.8" fill="#fbbf24" stroke={INK} strokeWidth="1.2" />
          <rect x="11" y="9" width="5" height="2.4" rx="1" fill="#16a34a" />
        </svg>
      );
    case 'mayo':
      return (
        <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
          <path
            d="M 6 19 C 6 14 10 12 12 11 C 13 7 15 6 15 6 C 16 9 18 11 20 12 C 23 13 23 16 22 19 C 21 22 7 22 6 19 Z"
            fill="#fef9c3"
            stroke={INK}
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path d="M 11 16 Q 15 18 18 16" fill="none" stroke="#eab308" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case 'garlicrice':
      return (
        <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
          <path d="M 5 19 Q 7 9 14 9 Q 21 9 23 19 Z" fill="#fffbeb" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="11" cy="14" r="1.3" fill="#d97706" />
          <circle cx="16" cy="13" r="1.3" fill="#b45309" />
          <circle cx="14" cy="16" r="1.2" fill="#d97706" />
        </svg>
      );
    case 'calamansi':
      return (
        <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
          <circle cx="14" cy="14" r="8.5" fill="#16a34a" stroke={INK} strokeWidth="1.8" />
          <circle cx="14" cy="14" r="5.5" fill="#bef264" />
          <line x1="14" y1="8.5" x2="14" y2="19.5" stroke="#4d7c0f" strokeWidth="1.2" />
          <line x1="8.5" y1="14" x2="19.5" y2="14" stroke="#4d7c0f" strokeWidth="1.2" />
        </svg>
      );
    case 'cheesepowder':
    case 'peanut':
      return (
        <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
          <circle cx="10" cy="15" r="3.2" fill={kind === 'peanut' ? '#b45309' : '#f97316'} stroke={INK} strokeWidth="1.2" />
          <circle cx="17" cy="11" r="2.8" fill={kind === 'peanut' ? '#92400e' : '#fb923c'} stroke={INK} strokeWidth="1.2" />
          <circle cx="18" cy="18" r="3" fill={kind === 'peanut' ? '#d97706' : '#f97316'} stroke={INK} strokeWidth="1.2" />
        </svg>
      );
    case 'chicharon':
      return (
        <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
          <path d="M 6 17 Q 10 9 18 11 Q 23 13 21 19 Q 13 22 6 17 Z" fill="#fbbf24" stroke={INK} strokeWidth="1.8" />
          <circle cx="12" cy="15" r="1.4" fill="#92400e" />
          <circle cx="17" cy="15" r="1.4" fill="#92400e" />
        </svg>
      );
    case 'egg':
      return (
        <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
          <ellipse cx="14" cy="15" rx="9" ry="7" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
          <circle cx="14" cy="14.5" r="4" fill="#fbbf24" stroke="#d97706" strokeWidth="1.2" />
        </svg>
      );
  }
};
