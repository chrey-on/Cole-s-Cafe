export interface ColePhoto {
  id: string;
  src: string;
  title: string;
  caption: string;
  tiltDeg: number;
}

export const COLE_PHOTOS: ColePhoto[] = [
  {
    id: 'cole-1',
    src: './assets/cole-1.jpg',
    title: 'My Favorite View',
    caption: 'Cute mo kahit pouty, mahal. Whenever you feel tired, remember how adored you are.',
    tiltDeg: -5
  },
  {
    id: 'cole-2',
    src: './assets/cole-2.jpg',
    title: 'Always My Baby',
    caption: 'No matter how heavy the day gets, nandito lang ako palagi for you. Pahinga ka na.',
    tiltDeg: 4
  },
  {
    id: 'cole-3',
    src: './assets/cole-3.jpg',
    title: 'Prettiest Smile',
    caption: 'The smile that makes every food run, late-night chat, and quiet day worth it.',
    tiltDeg: -3
  }
];
