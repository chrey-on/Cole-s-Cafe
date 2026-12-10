export type DecorId = 'fairyLights' | 'hangingPlant' | 'plushie' | 'neonHeart';

export interface CafeDecorItem {
  id: DecorId;
  name: string;
  reqStars: number;
  description: string;
}

export const CAFE_DECOR: CafeDecorItem[] = [
  { id: 'fairyLights', name: 'Warm Fairy Lights', reqStars: 4, description: 'Golden glow along the top beam' },
  { id: 'hangingPlant', name: 'Hanging Pothos', reqStars: 6, description: 'Leafy green corner vine' },
  { id: 'plushie', name: 'Mini Nailong Plush', reqStars: 9, description: 'Tiny counter buddy' },
  { id: 'neonHeart', name: 'Cozy Heart Sign', reqStars: 12, description: 'Soft pink wall glow' }
];
