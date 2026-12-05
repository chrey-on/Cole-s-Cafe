export type DogId = 'golden' | 'pom' | 'bully';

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
  lines: string[];
}

export const DOGS: Record<DogId, DogBarista> = {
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

export const DOG_LIST: DogBarista[] = [DOGS.golden, DOGS.pom, DOGS.bully];
