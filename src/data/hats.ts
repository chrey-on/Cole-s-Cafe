export type HatId = 'chef' | 'berry' | 'frog' | 'bow';

export interface DogHat {
  id: HatId;
  name: string;
  reqStars: number;
}

export const HATS: DogHat[] = [
  { id: 'chef', name: 'Chef Hat', reqStars: 0 },
  { id: 'berry', name: 'Berry Beret', reqStars: 1 },
  { id: 'frog', name: 'Frog Hat', reqStars: 2 },
  { id: 'bow', name: 'Cozy Bow', reqStars: 3 }
];
