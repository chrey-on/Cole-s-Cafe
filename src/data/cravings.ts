import { DISHES, type CategoryId } from './menu';

export interface IanCraving {
  dishId: string;
  dishName: string;
  category: CategoryId;
  toppingId: string;
  toppingLabel: string;
  line: string;
}

const CRAVING_TEMPLATES: { dishId: string; line: string }[] = [
  { dishId: 'kwekkwek', line: 'Craving Kwek-Kwek together, baby!' },
  { dishId: 'sisig', line: 'Let’s share Crispy Sisig tonight!' },
  { dishId: 'boba', line: 'Brown Sugar Boba run for my baby?' },
  { dishId: 'graham', line: 'Extra Mango Graham for Cole!' },
  { dishId: 'tapsilog', line: 'Warm Beef Tapsilog date, baby!' },
  { dishId: 'siomai', line: 'Siomai + chili-garlic craving!' },
  { dishId: 'matcha', line: 'Cozy Matcha Latte break, baby.' },
  { dishId: 'adobo', line: 'Comfort Adobo bowl for you!' },
  { dishId: 'fishball', line: 'Street food Fishball & Kikiam!' },
  { dishId: 'sinigang', line: 'Warm Sinigang hug in a bowl!' },
  { dishId: 'cinnamon', line: 'Warm Cinnamon Roll pause, baby!' },
  { dishId: 'dirtyicecream', line: 'Sorbetes cone date with me!' }
];

export function pickNextCraving(excludeDishId?: string): IanCraving {
  const pool = CRAVING_TEMPLATES.filter((c) => c.dishId !== excludeDishId);
  const chosen = pool[Math.floor(Math.random() * pool.length)] || CRAVING_TEMPLATES[0];
  const dish = DISHES.find((d) => d.id === chosen.dishId) || DISHES[0];
  const top = dish.toppings[0];
  return {
    dishId: dish.id,
    dishName: dish.name,
    category: dish.category,
    toppingId: top.id,
    toppingLabel: top.label,
    line: chosen.line
  };
}
