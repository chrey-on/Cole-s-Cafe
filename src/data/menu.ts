export type CategoryId = 'bakery' | 'chilled' | 'drinks' | 'fruit';
export type PrepStyle = 'warm' | 'layer' | 'pour' | 'toss';

export interface ToppingOption {
  id: string;
  label: string;
  color: string;
  emoji: string;
}

export interface MenuDish {
  id: string;
  category: CategoryId;
  name: string;
  subtitle: string;
  sprite: string;
  prepStyle: PrepStyle;
  isWarm: boolean;
  pourColor: string;
  actionLabel: string;
  finishLabel: string;
  toppings: ToppingOption[];
}

export const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: 'bakery', label: 'Bakery' },
  { id: 'chilled', label: 'Chilled' },
  { id: 'drinks', label: 'Drinks' },
  { id: 'fruit', label: 'Fruit' }
];

export const DISHES: MenuDish[] = [
  // BAKERY
  {
    id: 'cinnamon',
    category: 'bakery',
    name: 'Cinnamon Roll',
    subtitle: 'Warm swirl & cream glaze',
    sprite: './assets/dish-cinnamon.png',
    prepStyle: 'warm',
    isWarm: true,
    pourColor: '#fffbeb',
    actionLabel: 'Warm Up',
    finishLabel: 'Plate Warm',
    toppings: [
      { id: 'chocolates', label: 'Chocolates', color: '#6b3e26', emoji: '🍫' },
      { id: 'glaze', label: 'Cream Glaze', color: '#fffbeb', emoji: '🥛' },
      { id: 'banana', label: 'Banana', color: '#fde047', emoji: '🍌' },
      { id: 'icecream', label: 'Ice Cream', color: '#fef3c7', emoji: '🍨' }
    ]
  },
  {
    id: 'bread',
    category: 'bakery',
    name: 'Warm Bread',
    subtitle: 'Soft brioche & butter',
    sprite: './assets/dish-bread.png',
    prepStyle: 'warm',
    isWarm: true,
    pourColor: '#fde047',
    actionLabel: 'Toast Warm',
    finishLabel: 'Plate Warm',
    toppings: [
      { id: 'blueberry', label: 'Blueberry', color: '#60a5fa', emoji: '🫐' },
      { id: 'chocolates', label: 'Chocolates', color: '#6b3e26', emoji: '🍫' },
      { id: 'honey', label: 'Honey', color: '#f59e0b', emoji: '🍯' },
      { id: 'butter', label: 'Extra Butter', color: '#fef08a', emoji: '🧈' }
    ]
  },
  {
    id: 'brownie',
    category: 'bakery',
    name: 'Brownie & Cookies',
    subtitle: 'Fudgy square & crisp cookie',
    sprite: './assets/dish-brownie.png',
    prepStyle: 'warm',
    isWarm: true,
    pourColor: '#5c280a',
    actionLabel: 'Warm Bake',
    finishLabel: 'Plate Warm',
    toppings: [
      { id: 'chocolates', label: 'Chocolates', color: '#6b3e26', emoji: '🍫' },
      { id: 'icecream', label: 'Ice Cream', color: '#fff1f2', emoji: '🍨' },
      { id: 'banana', label: 'Banana', color: '#fde047', emoji: '🍌' },
      { id: 'caramel', label: 'Caramel', color: '#d97706', emoji: '🍮' }
    ]
  },

  // CHILLED DESSERTS
  {
    id: 'graham',
    category: 'chilled',
    name: 'Mango Graham',
    subtitle: 'Layered cream, mango & graham',
    sprite: './assets/dish-graham.png',
    prepStyle: 'layer',
    isWarm: false,
    pourColor: '#fbbf24',
    actionLabel: 'Layer & Chill',
    finishLabel: 'Gentle Jiggle',
    toppings: [
      { id: 'mango', label: 'Extra Mango', color: '#f59e0b', emoji: '🥭' },
      { id: 'graham', label: 'Graham Crumbs', color: '#d97706', emoji: '🍪' },
      { id: 'cream', label: 'Sweet Cream', color: '#fffbeb', emoji: '🥛' },
      { id: 'chocolates', label: 'Chocolates', color: '#6b3e26', emoji: '🍫' }
    ]
  },
  {
    id: 'flan',
    category: 'chilled',
    name: 'Leche Flan',
    subtitle: 'Silky custard & amber caramel',
    sprite: './assets/dish-flan.png',
    prepStyle: 'layer',
    isWarm: false,
    pourColor: '#b45309',
    actionLabel: 'Chill Custard',
    finishLabel: 'Gentle Jiggle',
    toppings: [
      { id: 'caramel', label: 'Caramel', color: '#b45309', emoji: '🍯' },
      { id: 'mango', label: 'Mango Cubes', color: '#f59e0b', emoji: '🥭' },
      { id: 'icecream', label: 'Ice Cream', color: '#fffbeb', emoji: '🍨' },
      { id: 'blueberry', label: 'Blueberry', color: '#60a5fa', emoji: '🫐' }
    ]
  },
  {
    id: 'buko',
    category: 'chilled',
    name: 'Buko Pandan Salad',
    subtitle: 'Creamy pandan, buko & fruit',
    sprite: './assets/dish-buko.png',
    prepStyle: 'layer',
    isWarm: false,
    pourColor: '#4ade80',
    actionLabel: 'Layer & Chill',
    finishLabel: 'Gentle Jiggle',
    toppings: [
      { id: 'buko', label: 'Buko Strips', color: '#ffffff', emoji: '🥥' },
      { id: 'lychee', label: 'Lychee', color: '#fbcfe8', emoji: '🍒' },
      { id: 'honeydew', label: 'Honeydew', color: '#86efac', emoji: '🍈' },
      { id: 'cream', label: 'Sweet Cream', color: '#fffbeb', emoji: '🥛' }
    ]
  },
  {
    id: 'tiramisu',
    category: 'chilled',
    name: 'Coffee Jelly Tiramisu',
    subtitle: 'Espresso jelly & cocoa cream',
    sprite: './assets/dish-tiramisu.png',
    prepStyle: 'layer',
    isWarm: false,
    pourColor: '#78350f',
    actionLabel: 'Layer & Chill',
    finishLabel: 'Gentle Jiggle',
    toppings: [
      { id: 'cocoa', label: 'Cocoa Dust', color: '#5c280a', emoji: '🍫' },
      { id: 'jelly', label: 'Coffee Jelly', color: '#292524', emoji: '☕' },
      { id: 'cream', label: 'Mascarpone', color: '#fffbeb', emoji: '🥛' },
      { id: 'cookies', label: 'Cookie Bits', color: '#d97706', emoji: '🍪' }
    ]
  },

  // DRINKS & SCOOPS
  {
    id: 'matcha',
    category: 'drinks',
    name: 'Matcha Latte',
    subtitle: 'Earthy matcha & creamy milk',
    sprite: './assets/dish-matcha.png',
    prepStyle: 'pour',
    isWarm: true,
    pourColor: '#65a30d',
    actionLabel: 'Pour Matcha',
    finishLabel: 'Swirl Gently',
    toppings: [
      { id: 'foam', label: 'Oat Foam', color: '#fffbeb', emoji: '☁️' },
      { id: 'dust', label: 'Matcha Dust', color: '#4d7c0f', emoji: '🍵' },
      { id: 'honey', label: 'Honey', color: '#f59e0b', emoji: '🍯' },
      { id: 'icecream', label: 'Ice Cream', color: '#fef3c7', emoji: '🍨' }
    ]
  },
  {
    id: 'chocolate',
    category: 'drinks',
    name: 'Hot Chocolate',
    subtitle: 'Rich melted chocolate comfort',
    sprite: './assets/dish-chocolate.png',
    prepStyle: 'pour',
    isWarm: true,
    pourColor: '#78350f',
    actionLabel: 'Pour Cocoa',
    finishLabel: 'Swirl Gently',
    toppings: [
      { id: 'marshmallows', label: 'Marshmallows', color: '#ffffff', emoji: '☁️' },
      { id: 'chocolates', label: 'Chocolates', color: '#5c280a', emoji: '🍫' },
      { id: 'cinnamon', label: 'Cinnamon', color: '#9a3412', emoji: '✨' },
      { id: 'cream', label: 'Whipped Cream', color: '#fffbeb', emoji: '🍦' }
    ]
  },
  {
    id: 'icecream',
    category: 'drinks',
    name: 'Ice Cream Parfait',
    subtitle: 'Chilled scoops & sweet drizzle',
    sprite: './assets/dish-icecream.png',
    prepStyle: 'pour',
    isWarm: false,
    pourColor: '#f472b6',
    actionLabel: 'Scoop & Layer',
    finishLabel: 'Swirl Gently',
    toppings: [
      { id: 'brownie', label: 'Brownie Bits', color: '#5c280a', emoji: '🟫' },
      { id: 'chocolates', label: 'Chocolates', color: '#6b3e26', emoji: '🍫' },
      { id: 'mango', label: 'Mango', color: '#f59e0b', emoji: '🥭' },
      { id: 'blueberry', label: 'Blueberry', color: '#60a5fa', emoji: '🫐' }
    ]
  },

  // FRESH FRUIT BOWL
  {
    id: 'fruitbowl',
    category: 'fruit',
    name: 'Comfort Fruit Bowl',
    subtitle: 'Pick any of your 7 favorites',
    sprite: './assets/dish-fruitbowl.png',
    prepStyle: 'toss',
    isWarm: false,
    pourColor: '#fde68a',
    actionLabel: 'Toss & Drizzle',
    finishLabel: 'Toss Bowl',
    toppings: [
      { id: 'mango', label: 'Mango', color: '#f59e0b', emoji: '🥭' },
      { id: 'lychee', label: 'Lychee', color: '#fbcfe8', emoji: '🍒' },
      { id: 'blueberry', label: 'Blueberry', color: '#3b82f6', emoji: '🫐' },
      { id: 'banana', label: 'Banana', color: '#fde047', emoji: '🍌' },
      { id: 'orange', label: 'Orange', color: '#fb923c', emoji: '🍊' },
      { id: 'honeydew', label: 'Honeydew', color: '#86efac', emoji: '🍈' },
      { id: 'apple', label: 'Apple', color: '#ef4444', emoji: '🍎' }
    ]
  }
];
