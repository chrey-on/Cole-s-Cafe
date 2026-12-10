export type DogId = 'ian' | 'nailong' | 'golden' | 'pom' | 'bully';

export interface HatAnchor {
  topPercent: number;
  leftPercent: number;
  widthPx: number;
  rotateDeg: number;
}

export interface DogBarista {
  id: DogId;
  name: string;
  breed: string;
  role: string;
  sprite: string;
  accentBg: string;
  hatAnchor: HatAnchor;
  isVoiceBarista?: boolean;
  lines: string[];
}

export const DOGS: Record<DogId, DogBarista> = {
  ian: {
    id: 'ian',
    name: 'Ian',
    breed: 'Your Barista',
    role: 'Boyfriend Barista',
    sprite: './assets/barista-ian.png',
    accentBg: '#ffe4e6',
    hatAnchor: { topPercent: -4, leftPercent: 50, widthPx: 40, rotateDeg: -2 },
    isVoiceBarista: true,
    lines: [
      'Hi baby, I miss you.',
      'I love you baby.',
      'Baby, kain ka na!',
      'Always cheering for you, baby.'
    ]
  },
  nailong: {
    id: 'nailong',
    name: 'Nailong',
    breed: 'Milk Dragon',
    role: 'Snack Mascot',
    sprite: './assets/barista-nailong.png',
    accentBg: '#fef08a',
    hatAnchor: { topPercent: 0, leftPercent: 50, widthPx: 38, rotateDeg: 2 },
    lines: [
      '*happy dragon wiggle*',
      'Extra snacks for Cole!',
      'Boba + street food time!',
      'Rawr means I love snacks!'
    ]
  },
  golden: {
    id: 'golden',
    name: 'Sunny',
    breed: 'Golden Retriever',
    role: 'Head Baker',
    sprite: './assets/dog-golden.png',
    accentBg: '#fef3c7',
    hatAnchor: { topPercent: -1, leftPercent: 50, widthPx: 40, rotateDeg: -2 },
    lines: [
      'You got this, Cole!',
      'Take a slow breath.',
      '*happy tail wag*',
      'Proud of you today!'
    ]
  },
  pom: {
    id: 'pom',
    name: 'Mochi',
    breed: 'Pomeranian',
    role: 'Pastry Sous-Chef',
    sprite: './assets/dog-pom.png',
    accentBg: '#ffedd5',
    hatAnchor: { topPercent: 5, leftPercent: 50, widthPx: 36, rotateDeg: 2 },
    lines: [
      'Extra sweet for you!',
      'Fluffy hugs incoming!',
      '*excited paw taps*',
      'You deserve a treat!'
    ]
  },
  bully: {
    id: 'bully',
    name: 'Bruno',
    breed: 'American Bully',
    role: 'Comfort Guardian',
    sprite: './assets/dog-bully.png',
    accentBg: '#e2e8f0',
    hatAnchor: { topPercent: -2, leftPercent: 50, widthPx: 42, rotateDeg: 0 },
    lines: [
      'I got your back, Cole.',
      'No stress allowed here.',
      '*gentle headlean*',
      'Rest easy tonight.'
    ]
  }
};

export const DOG_LIST: DogBarista[] = [
  DOGS.ian,
  DOGS.nailong,
  DOGS.golden,
  DOGS.pom,
  DOGS.bully
];
