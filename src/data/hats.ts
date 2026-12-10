export type HatId =
  | 'chef'
  | 'berry'
  | 'frog'
  | 'bow'
  | 'sprout'
  | 'shades'
  | 'bunny'
  | 'crown';

export interface DogHat {
  id: HatId;
  name: string;
  reqStars: number;
}

export const HATS: DogHat[] = [
  { id: 'chef', name: 'Chef Hat', reqStars: 0 },
  { id: 'berry', name: 'Berry Beret', reqStars: 1 },
  { id: 'frog', name: 'Frog Hat', reqStars: 2 },
  { id: 'bow', name: 'Cozy Bow', reqStars: 3 },
  { id: 'sprout', name: 'Tiny Sprout', reqStars: 5 },
  { id: 'shades', name: 'Cozy Shades', reqStars: 7 },
  { id: 'bunny', name: 'Bunny Ears', reqStars: 10 },
  { id: 'crown', name: 'Royal Crown', reqStars: 14 }
];
