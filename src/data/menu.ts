import type { ToppingVisualKind } from '../components/FoodToppingSvg';

export type CategoryId = 'bakery' | 'breads' | 'pinoy' | 'ulam' | 'street' | 'desserts' | 'drinks' | 'fruit';
export type PrepStyle = 'warm' | 'layer' | 'pour' | 'toss';
export type ToppingZone = 'plate' | 'cup' | 'bowl';

export interface ToppingOption {
  id: string;
  label: string;
  color: string;
  visualKind: ToppingVisualKind;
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
  toppingZone: ToppingZone;
  actionLabel: string;
  finishLabel: string;
  toppings: ToppingOption[];
}

export const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: 'bakery', label: 'Bakery' },
  { id: 'breads', label: 'Breads' },
  { id: 'pinoy', label: 'Pinoy Sweets' },
  { id: 'ulam', label: 'Pinoy Ulam' },
  { id: 'street', label: 'Street Food' },
  { id: 'desserts', label: 'Desserts' },
  { id: 'drinks', label: 'Drinks' },
  { id: 'fruit', label: 'Fruits' }
];

const t = (id: string, label: string, color: string, visualKind: ToppingVisualKind): ToppingOption => ({
  id,
  label,
  color,
  visualKind
});

export const DISHES: MenuDish[] = [
  // BAKERY (7)
  {
    id: 'cinnamon', category: 'bakery', name: 'Cinnamon Roll', subtitle: 'Warm swirl & cream glaze',
    sprite: './assets/dish-cinnamon.png', prepStyle: 'warm', isWarm: true, pourColor: '#fffbeb', toppingZone: 'plate',
    actionLabel: 'Warm Up', finishLabel: 'Plate Warm',
    toppings: [t('chocolates', 'Chocolates', '#6b3e26', 'chocolates'), t('glaze', 'Cream Glaze', '#fffbeb', 'glaze'), t('banana', 'Banana', '#fde047', 'banana'), t('icecream', 'Ice Cream', '#fef3c7', 'icecream')]
  },
  {
    id: 'brownie', category: 'bakery', name: 'Brownie & Cookies', subtitle: 'Fudgy square & crisp cookie',
    sprite: './assets/dish-brownie.png', prepStyle: 'warm', isWarm: true, pourColor: '#5c280a', toppingZone: 'plate',
    actionLabel: 'Warm Bake', finishLabel: 'Plate Warm',
    toppings: [t('chocolates', 'Chocolates', '#6b3e26', 'chocolates'), t('icecream', 'Ice Cream', '#fff1f2', 'icecream'), t('banana', 'Banana', '#fde047', 'banana'), t('caramel', 'Caramel', '#d97706', 'caramel')]
  },
  {
    id: 'muffin', category: 'bakery', name: 'Blueberry Muffin', subtitle: 'Soft crumb & juicy berries',
    sprite: './assets/dish-muffin.png', prepStyle: 'warm', isWarm: true, pourColor: '#fde68a', toppingZone: 'plate',
    actionLabel: 'Warm Bake', finishLabel: 'Plate Warm',
    toppings: [t('blueberry', 'Blueberry', '#3b82f6', 'blueberry'), t('butter', 'Warm Butter', '#fde047', 'butter'), t('cream', 'Sweet Cream', '#fffbeb', 'cream'), t('honey', 'Honey', '#f59e0b', 'honey')]
  },
  {
    id: 'donut', category: 'bakery', name: 'Choco Donut', subtitle: 'Glossy chocolate glaze ring',
    sprite: './assets/dish-donut.png', prepStyle: 'warm', isWarm: true, pourColor: '#6b3e26', toppingZone: 'plate',
    actionLabel: 'Glaze Ring', finishLabel: 'Plate Warm',
    toppings: [t('chocolates', 'Chocolates', '#6b3e26', 'chocolates'), t('marshmallows', 'Marshmallows', '#ffffff', 'marshmallows'), t('caramel', 'Caramel', '#d97706', 'caramel'), t('cookies', 'Cookie Bits', '#d97706', 'cookies')]
  },
  {
    id: 'waffle', category: 'bakery', name: 'Crispy Waffle', subtitle: 'Golden pockets & melting butter',
    sprite: './assets/dish-waffle.png', prepStyle: 'warm', isWarm: true, pourColor: '#f59e0b', toppingZone: 'plate',
    actionLabel: 'Toast Crisp', finishLabel: 'Plate Warm',
    toppings: [t('butter', 'Butter', '#fde047', 'butter'), t('icecream', 'Ice Cream', '#fffbeb', 'icecream'), t('banana', 'Banana', '#fef08a', 'banana'), t('honey', 'Maple Honey', '#d97706', 'honey')]
  },
  {
    id: 'pancake', category: 'bakery', name: 'Fluffy Pancakes', subtitle: 'Tall warm stack & syrup',
    sprite: './assets/dish-pancake.png', prepStyle: 'warm', isWarm: true, pourColor: '#d97706', toppingZone: 'plate',
    actionLabel: 'Warm Stack', finishLabel: 'Plate Warm',
    toppings: [t('butter', 'Butter', '#fde047', 'butter'), t('blueberry', 'Blueberry', '#3b82f6', 'blueberry'), t('banana', 'Banana', '#fef08a', 'banana'), t('cream', 'Whipped Cream', '#fffbeb', 'cream')]
  },
  {
    id: 'swissroll', category: 'bakery', name: 'Matcha Swiss Roll', subtitle: 'Pillowy matcha sponge & cream',
    sprite: './assets/dish-swissroll.png', prepStyle: 'layer', isWarm: false, pourColor: '#84cc16', toppingZone: 'plate',
    actionLabel: 'Chill Roll', finishLabel: 'Plate Soft',
    toppings: [t('dust', 'Matcha Dust', '#4d7c0f', 'dust'), t('cream', 'Whipped Cream', '#fffbeb', 'cream'), t('chocolates', 'Chocolates', '#6b3e26', 'chocolates'), t('lychee', 'Lychee', '#fbcfe8', 'lychee')]
  },

  // BREADS (5)
  {
    id: 'bread', category: 'breads', name: 'Warm Brioche', subtitle: 'Soft toasted bread & butter',
    sprite: './assets/dish-bread.png', prepStyle: 'warm', isWarm: true, pourColor: '#fde047', toppingZone: 'plate',
    actionLabel: 'Toast Warm', finishLabel: 'Plate Warm',
    toppings: [t('blueberry', 'Blueberry', '#60a5fa', 'blueberry'), t('chocolates', 'Chocolates', '#6b3e26', 'chocolates'), t('honey', 'Honey', '#f59e0b', 'honey'), t('butter', 'Extra Butter', '#fef08a', 'butter')]
  },
  {
    id: 'ensaymada', category: 'breads', name: 'Cheesy Ensaymada', subtitle: 'Pillowy brioche, butter & cheese',
    sprite: './assets/dish-ensaymada.png', prepStyle: 'warm', isWarm: true, pourColor: '#fef08a', toppingZone: 'plate',
    actionLabel: 'Warm Soft', finishLabel: 'Plate Warm',
    toppings: [t('cheese', 'Extra Cheese', '#fde047', 'cheese'), t('butter', 'Melted Butter', '#fef9c3', 'butter'), t('ube', 'Ube Jam', '#a855f7', 'ube'), t('cream', 'Sweet Cream', '#fffbeb', 'cream')]
  },
  {
    id: 'croissant', category: 'breads', name: 'Butter Croissant', subtitle: 'Flaky golden crescent pastry',
    sprite: './assets/dish-croissant.png', prepStyle: 'warm', isWarm: true, pourColor: '#fbbf24', toppingZone: 'plate',
    actionLabel: 'Warm Crisp', finishLabel: 'Plate Warm',
    toppings: [t('chocolates', 'Chocolates', '#6b3e26', 'chocolates'), t('butter', 'Butter', '#fde047', 'butter'), t('honey', 'Honey', '#f59e0b', 'honey'), t('cream', 'Cream', '#fffbeb', 'cream')]
  },
  {
    id: 'pandesal', category: 'breads', name: 'Warm Pandesal', subtitle: 'Freshly baked Filipino rolls',
    sprite: './assets/dish-pandesal.png', prepStyle: 'warm', isWarm: true, pourColor: '#fde68a', toppingZone: 'plate',
    actionLabel: 'Warm Rolls', finishLabel: 'Plate Warm',
    toppings: [t('cheese', 'Cheese', '#fde047', 'cheese'), t('butter', 'Butter', '#fef08a', 'butter'), t('chocolates', 'Choco Spread', '#6b3e26', 'chocolates'), t('ube', 'Ube Halaya', '#a855f7', 'ube')]
  },
  {
    id: 'garlicbread', category: 'breads', name: 'Garlic Butter Bread', subtitle: 'Crispy toasty herb slices',
    sprite: './assets/dish-garlicbread.png', prepStyle: 'warm', isWarm: true, pourColor: '#fde047', toppingZone: 'plate',
    actionLabel: 'Toast Crisp', finishLabel: 'Plate Warm',
    toppings: [t('butter', 'Garlic Butter', '#fde047', 'butter'), t('cheese', 'Melted Cheese', '#facc15', 'cheese'), t('cream', 'Cream Dip', '#fffbeb', 'cream'), t('honey', 'Honey Glaze', '#f59e0b', 'honey')]
  },
  {
    id: 'bananabread', category: 'breads', name: 'Choco Banana Bread', subtitle: 'Moist banana loaf & choco chips',
    sprite: './assets/dish-bananabread.png', prepStyle: 'warm', isWarm: true, pourColor: '#b45309', toppingZone: 'plate',
    actionLabel: 'Warm Loaf', finishLabel: 'Plate Warm',
    toppings: [t('banana', 'Banana', '#fef08a', 'banana'), t('chocolates', 'Chocolates', '#6b3e26', 'chocolates'), t('butter', 'Butter', '#fde047', 'butter'), t('caramel', 'Caramel', '#d97706', 'caramel')]
  },

  // PINOY SWEETS (10)
  {
    id: 'graham', category: 'pinoy', name: 'Mango Graham', subtitle: 'Layered cream, mango & graham',
    sprite: './assets/dish-graham.png', prepStyle: 'layer', isWarm: false, pourColor: '#fbbf24', toppingZone: 'cup',
    actionLabel: 'Layer & Chill', finishLabel: 'Gentle Jiggle',
    toppings: [t('mango', 'Extra Mango', '#f59e0b', 'mango'), t('graham', 'Graham', '#d97706', 'graham'), t('cream', 'Sweet Cream', '#fffbeb', 'cream'), t('chocolates', 'Chocolates', '#6b3e26', 'chocolates')]
  },
  {
    id: 'flan', category: 'pinoy', name: 'Leche Flan', subtitle: 'Silky custard & amber caramel',
    sprite: './assets/dish-flan.png', prepStyle: 'layer', isWarm: false, pourColor: '#b45309', toppingZone: 'plate',
    actionLabel: 'Chill Custard', finishLabel: 'Gentle Jiggle',
    toppings: [t('caramel', 'Caramel', '#b45309', 'caramel'), t('mango', 'Mango Cubes', '#f59e0b', 'mango'), t('icecream', 'Ice Cream', '#fffbeb', 'icecream'), t('blueberry', 'Blueberry', '#60a5fa', 'blueberry')]
  },
  {
    id: 'buko', category: 'pinoy', name: 'Buko Pandan Salad', subtitle: 'Creamy pandan, buko & fruit',
    sprite: './assets/dish-buko.png', prepStyle: 'layer', isWarm: false, pourColor: '#4ade80', toppingZone: 'bowl',
    actionLabel: 'Layer & Chill', finishLabel: 'Gentle Jiggle',
    toppings: [t('buko', 'Buko Strips', '#ffffff', 'buko'), t('lychee', 'Lychee', '#fbcfe8', 'lychee'), t('honeydew', 'Honeydew', '#86efac', 'honeydew'), t('cream', 'Sweet Cream', '#fffbeb', 'cream')]
  },
  {
    id: 'halohalo', category: 'pinoy', name: 'Halo-Halo', subtitle: 'Shaved ice, ube, flan & sago',
    sprite: './assets/dish-halohalo.png', prepStyle: 'layer', isWarm: false, pourColor: '#e9d5ff', toppingZone: 'cup',
    actionLabel: 'Layer Ice', finishLabel: 'Mix Gently',
    toppings: [t('ube', 'Ube Scoop', '#a855f7', 'ube'), t('sago', 'Sago Pearls', '#ffffff', 'sago'), t('mango', 'Mango', '#fbbf24', 'mango'), t('icecream', 'Leche Ice Cream', '#fde047', 'icecream')]
  },
  {
    id: 'maja', category: 'pinoy', name: 'Maja Blanca', subtitle: 'Creamy coconut pudding & corn',
    sprite: './assets/dish-maja.png', prepStyle: 'layer', isWarm: false, pourColor: '#fffbeb', toppingZone: 'plate',
    actionLabel: 'Chill Pudding', finishLabel: 'Gentle Jiggle',
    toppings: [t('cheese', 'Grated Cheese', '#fde047', 'cheese'), t('buko', 'Toasted Coconut', '#ffffff', 'buko'), t('cream', 'Sweet Cream', '#fffbeb', 'cream'), t('mango', 'Mango', '#f59e0b', 'mango')]
  },
  {
    id: 'ube', category: 'pinoy', name: 'Ube Halaya Bowl', subtitle: 'Velvety purple yam dessert',
    sprite: './assets/dish-ube.png', prepStyle: 'layer', isWarm: false, pourColor: '#a855f7', toppingZone: 'bowl',
    actionLabel: 'Whip Ube', finishLabel: 'Swirl Smooth',
    toppings: [t('cheese', 'Cheese', '#fde047', 'cheese'), t('buko', 'Macapuno', '#ffffff', 'buko'), t('icecream', 'Ice Cream', '#fffbeb', 'icecream'), t('butter', 'Butter', '#fef08a', 'butter')]
  },
  {
    id: 'turon', category: 'pinoy', name: 'Caramel Turon', subtitle: 'Crispy caramelized banana rolls',
    sprite: './assets/dish-turon.png', prepStyle: 'warm', isWarm: true, pourColor: '#d97706', toppingZone: 'plate',
    actionLabel: 'Caramelize', finishLabel: 'Plate Crispy',
    toppings: [t('caramel', 'Extra Caramel', '#b45309', 'caramel'), t('icecream', 'Vanilla Scoop', '#fffbeb', 'icecream'), t('chocolates', 'Choco Drizzle', '#6b3e26', 'chocolates'), t('banana', 'Banana', '#fef08a', 'banana')]
  },
  {
    id: 'taho', category: 'pinoy', name: 'Warm Taho', subtitle: 'Silken tofu, arnibal & sago',
    sprite: './assets/dish-taho.png', prepStyle: 'pour', isWarm: true, pourColor: '#78350f', toppingZone: 'cup',
    actionLabel: 'Pour Arnibal', finishLabel: 'Swirl Warm',
    toppings: [t('sago', 'Extra Sago', '#ffffff', 'sago'), t('caramel', 'Arnibal Syrup', '#78350f', 'caramel'), t('boba', 'Brown Pearls', '#292524', 'boba'), t('honey', 'Honey', '#f59e0b', 'honey')]
  },
  {
    id: 'cassava', category: 'pinoy', name: 'Cassava Cake', subtitle: 'Chewy baked custard topping',
    sprite: './assets/dish-cassava.png', prepStyle: 'warm', isWarm: true, pourColor: '#fde047', toppingZone: 'plate',
    actionLabel: 'Warm Bake', finishLabel: 'Plate Warm',
    toppings: [t('cheese', 'Cheese', '#fde047', 'cheese'), t('buko', 'Coconut', '#ffffff', 'buko'), t('cream', 'Custard Glaze', '#fffbeb', 'cream'), t('caramel', 'Caramel', '#d97706', 'caramel')]
  },
  {
    id: 'bibingka', category: 'pinoy', name: 'Warm Bibingka', subtitle: 'Soft rice cake on banana leaf',
    sprite: './assets/dish-bibingka.png', prepStyle: 'warm', isWarm: true, pourColor: '#fbbf24', toppingZone: 'plate',
    actionLabel: 'Warm Bake', finishLabel: 'Plate Warm',
    toppings: [t('butter', 'Butter', '#fde047', 'butter'), t('cheese', 'Cheese', '#facc15', 'cheese'), t('buko', 'Grated Coconut', '#ffffff', 'buko'), t('honey', 'Muscovado', '#b45309', 'honey')]
  },

  // CAFE DESSERTS (9)
  {
    id: 'tiramisu', category: 'desserts', name: 'Coffee Jelly Tiramisu', subtitle: 'Espresso jelly & cocoa cream',
    sprite: './assets/dish-tiramisu.png', prepStyle: 'layer', isWarm: false, pourColor: '#78350f', toppingZone: 'cup',
    actionLabel: 'Layer & Chill', finishLabel: 'Gentle Jiggle',
    toppings: [t('cocoa', 'Cocoa Dust', '#5c280a', 'cocoa'), t('jelly', 'Coffee Jelly', '#292524', 'jelly'), t('cream', 'Mascarpone', '#fffbeb', 'cream'), t('cookies', 'Cookie Bits', '#d97706', 'cookies')]
  },
  {
    id: 'icecream', category: 'desserts', name: 'Ice Cream Parfait', subtitle: 'Triple scoop & wafer cookie',
    sprite: './assets/dish-icecream.png', prepStyle: 'pour', isWarm: false, pourColor: '#f472b6', toppingZone: 'cup',
    actionLabel: 'Scoop & Layer', finishLabel: 'Swirl Gently',
    toppings: [t('wafer', 'Wafer Stick', '#f59e0b', 'wafer'), t('chocolates', 'Chocolates', '#6b3e26', 'chocolates'), t('mango', 'Mango', '#f59e0b', 'mango'), t('blueberry', 'Blueberry', '#3b82f6', 'blueberry')]
  },
  {
    id: 'lavacake', category: 'desserts', name: 'Choco Lava Cake', subtitle: 'Warm molten chocolate center',
    sprite: './assets/dish-lavacake.png', prepStyle: 'warm', isWarm: true, pourColor: '#5c280a', toppingZone: 'plate',
    actionLabel: 'Melt Center', finishLabel: 'Plate Warm',
    toppings: [t('icecream', 'Vanilla Scoop', '#fffbeb', 'icecream'), t('chocolates', 'Choco Chunks', '#6b3e26', 'chocolates'), t('cocoa', 'Cocoa Dust', '#5c280a', 'cocoa'), t('caramel', 'Caramel', '#d97706', 'caramel')]
  },
  {
    id: 'cheesecake', category: 'desserts', name: 'Blueberry Cheesecake', subtitle: 'Creamy slice & berry compote',
    sprite: './assets/dish-cheesecake.png', prepStyle: 'layer', isWarm: false, pourColor: '#3b82f6', toppingZone: 'plate',
    actionLabel: 'Chill Slice', finishLabel: 'Plate Cool',
    toppings: [t('blueberry', 'Blueberries', '#3b82f6', 'blueberry'), t('graham', 'Graham Crust', '#d97706', 'graham'), t('cream', 'Whipped Cream', '#fffbeb', 'cream'), t('chocolates', 'White Choco', '#fef3c7', 'chocolates')]
  },
  {
    id: 'crepe', category: 'desserts', name: 'Matcha Crepe Cake', subtitle: 'Delicate matcha & cream layers',
    sprite: './assets/dish-crepe.png', prepStyle: 'layer', isWarm: false, pourColor: '#84cc16', toppingZone: 'plate',
    actionLabel: 'Layer Crepes', finishLabel: 'Plate Soft',
    toppings: [t('dust', 'Matcha Dust', '#4d7c0f', 'dust'), t('cream', 'Sweet Cream', '#fffbeb', 'cream'), t('chocolates', 'Chocolates', '#6b3e26', 'chocolates'), t('mango', 'Mango', '#fbbf24', 'mango')]
  },
  {
    id: 'mousse', category: 'desserts', name: 'Choco Mousse Cup', subtitle: 'Silky dark chocolate cloud',
    sprite: './assets/dish-mousse.png', prepStyle: 'layer', isWarm: false, pourColor: '#5c280a', toppingZone: 'cup',
    actionLabel: 'Whip Mousse', finishLabel: 'Gentle Jiggle',
    toppings: [t('cream', 'Whipped Cream', '#fffbeb', 'cream'), t('chocolates', 'Choco Shavings', '#6b3e26', 'chocolates'), t('cookies', 'Cookie Crumbs', '#d97706', 'cookies'), t('blueberry', 'Blueberry', '#3b82f6', 'blueberry')]
  },
  {
    id: 'bananasplit', category: 'desserts', name: 'Banana Split', subtitle: 'Sweet banana & 3 ice cream scoops',
    sprite: './assets/dish-bananasplit.png', prepStyle: 'layer', isWarm: false, pourColor: '#fbcfe8', toppingZone: 'plate',
    actionLabel: 'Scoop Trio', finishLabel: 'Plate Cool',
    toppings: [t('banana', 'Banana', '#fef08a', 'banana'), t('chocolates', 'Fudge Drizzle', '#5c280a', 'chocolates'), t('wafer', 'Wafer', '#f59e0b', 'wafer'), t('cream', 'Whipped Cream', '#fffbeb', 'cream')]
  },
  {
    id: 'fondue', category: 'desserts', name: 'Chocolate Fondue', subtitle: 'Warm melted choco & fresh fruit',
    sprite: './assets/dish-fondue.png', prepStyle: 'warm', isWarm: true, pourColor: '#5c280a', toppingZone: 'plate',
    actionLabel: 'Melt Choco', finishLabel: 'Swirl Warm',
    toppings: [t('marshmallows', 'Marshmallows', '#ffffff', 'marshmallows'), t('banana', 'Banana', '#fef08a', 'banana'), t('apple', 'Apple Slices', '#ef4444', 'apple'), t('cookies', 'Cookies', '#d97706', 'cookies')]
  },
  {
    id: 'matchasundae', category: 'desserts', name: 'Matcha Boba Sundae', subtitle: 'Matcha soft serve & warm boba',
    sprite: './assets/dish-matchasundae.png', prepStyle: 'pour', isWarm: false, pourColor: '#65a30d', toppingZone: 'cup',
    actionLabel: 'Swirl Soft Serve', finishLabel: 'Plate Cool',
    toppings: [t('boba', 'Warm Boba', '#292524', 'boba'), t('dust', 'Matcha Dust', '#4d7c0f', 'dust'), t('wafer', 'Wafer', '#f59e0b', 'wafer'), t('honey', 'Honey', '#fbbf24', 'honey')]
  },

  // DRINKS (8)
  {
    id: 'matcha', category: 'drinks', name: 'Matcha Latte', subtitle: 'Earthy matcha & creamy milk',
    sprite: './assets/dish-matcha.png', prepStyle: 'pour', isWarm: true, pourColor: '#65a30d', toppingZone: 'cup',
    actionLabel: 'Pour Matcha', finishLabel: 'Swirl Gently',
    toppings: [t('foam', 'Oat Foam', '#fffbeb', 'foam'), t('dust', 'Matcha Dust', '#4d7c0f', 'dust'), t('honey', 'Honey', '#f59e0b', 'honey'), t('icecream', 'Ice Cream', '#fef3c7', 'icecream')]
  },
  {
    id: 'chocolate', category: 'drinks', name: 'Hot Chocolate', subtitle: 'Rich melted chocolate comfort',
    sprite: './assets/dish-chocolate.png', prepStyle: 'pour', isWarm: true, pourColor: '#78350f', toppingZone: 'cup',
    actionLabel: 'Pour Cocoa', finishLabel: 'Swirl Gently',
    toppings: [t('marshmallows', 'Marshmallows', '#ffffff', 'marshmallows'), t('chocolates', 'Chocolates', '#5c280a', 'chocolates'), t('cinnamon', 'Cinnamon', '#9a3412', 'cinnamon'), t('cream', 'Whipped Cream', '#fffbeb', 'cream')]
  },
  {
    id: 'icedmatcha', category: 'drinks', name: 'Iced Matcha Oat', subtitle: 'Crisp layered cold matcha',
    sprite: './assets/dish-icedmatcha.png', prepStyle: 'pour', isWarm: false, pourColor: '#84cc16', toppingZone: 'cup',
    actionLabel: 'Pour Iced', finishLabel: 'Swirl Cold',
    toppings: [t('foam', 'Oat Foam', '#fffbeb', 'foam'), t('boba', 'Boba Pearls', '#292524', 'boba'), t('honey', 'Honey', '#f59e0b', 'honey'), t('jelly', 'Coffee Jelly', '#451a03', 'jelly')]
  },
  {
    id: 'boba', category: 'drinks', name: 'Brown Sugar Boba', subtitle: 'Chewy pearls & caramelized milk',
    sprite: './assets/dish-boba.png', prepStyle: 'pour', isWarm: false, pourColor: '#b45309', toppingZone: 'cup',
    actionLabel: 'Pour Milk Tea', finishLabel: 'Swirl Pearls',
    toppings: [t('boba', 'Extra Boba', '#292524', 'boba'), t('foam', 'Cheese Foam', '#fffbeb', 'foam'), t('caramel', 'Brown Sugar', '#78350f', 'caramel'), t('cookies', 'Oreo Crumbs', '#44403c', 'cookies')]
  },
  {
    id: 'mangoshake', category: 'drinks', name: 'Mango Graham Shake', subtitle: 'Blended ripe mango & cream',
    sprite: './assets/dish-mangoshake.png', prepStyle: 'pour', isWarm: false, pourColor: '#fbbf24', toppingZone: 'cup',
    actionLabel: 'Blend Shake', finishLabel: 'Swirl Smooth',
    toppings: [t('mango', 'Mango Cubes', '#f59e0b', 'mango'), t('graham', 'Graham Crumbs', '#d97706', 'graham'), t('cream', 'Whipped Cream', '#fffbeb', 'cream'), t('sago', 'Sago Pearls', '#ffffff', 'sago')]
  },
  {
    id: 'lycheetea', category: 'drinks', name: 'Lychee Iced Tea', subtitle: 'Refreshing floral lychee cooler',
    sprite: './assets/dish-lycheetea.png', prepStyle: 'pour', isWarm: false, pourColor: '#fbcfe8', toppingZone: 'cup',
    actionLabel: 'Pour Cooler', finishLabel: 'Swirl Cold',
    toppings: [t('lychee', 'Extra Lychee', '#fff1f2', 'lychee'), t('honey', 'Honey', '#fbbf24', 'honey'), t('orange', 'Orange Slice', '#fb923c', 'orange'), t('jelly', 'Nata Jelly', '#fffaf2', 'jelly')]
  },
  {
    id: 'milkshake', category: 'drinks', name: 'Choco Milkshake', subtitle: 'Thick chocolate ice cream blend',
    sprite: './assets/dish-milkshake.png', prepStyle: 'pour', isWarm: false, pourColor: '#78350f', toppingZone: 'cup',
    actionLabel: 'Blend Choco', finishLabel: 'Swirl Thick',
    toppings: [t('chocolates', 'Chocolates', '#5c280a', 'chocolates'), t('brownie', 'Brownie Chunks', '#451a03', 'brownie'), t('cream', 'Whipped Cream', '#fffbeb', 'cream'), t('wafer', 'Wafer Stick', '#f59e0b', 'wafer')]
  },
  {
    id: 'macchiato', category: 'drinks', name: 'Caramel Macchiato', subtitle: 'Silky milk, espresso & caramel',
    sprite: './assets/dish-macchiato.png', prepStyle: 'pour', isWarm: true, pourColor: '#b45309', toppingZone: 'cup',
    actionLabel: 'Pour Espresso', finishLabel: 'Swirl Warm',
    toppings: [t('caramel', 'Caramel Drizzle', '#d97706', 'caramel'), t('foam', 'Milk Foam', '#fffbeb', 'foam'), t('cinnamon', 'Cinnamon', '#9a3412', 'cinnamon'), t('chocolates', 'Choco Bits', '#6b3e26', 'chocolates')]
  },

  // FRUITS (3)
  {
    id: 'fruitbowl', category: 'fruit', name: 'Comfort Fruit Bowl', subtitle: 'Pick any of your 7 favorites',
    sprite: './assets/dish-fruitbowl.png', prepStyle: 'toss', isWarm: false, pourColor: '#fde68a', toppingZone: 'bowl',
    actionLabel: 'Toss & Drizzle', finishLabel: 'Toss Bowl',
    toppings: [
      t('mango', 'Mango', '#f59e0b', 'mango'),
      t('lychee', 'Lychee', '#fbcfe8', 'lychee'),
      t('blueberry', 'Blueberry', '#3b82f6', 'blueberry'),
      t('banana', 'Banana', '#fde047', 'banana'),
      t('orange', 'Orange', '#fb923c', 'orange'),
      t('honeydew', 'Honeydew', '#86efac', 'honeydew'),
      t('apple', 'Apple', '#ef4444', 'apple')
    ]
  },
  {
    id: 'honeydewsago', category: 'fruit', name: 'Honeydew Sago', subtitle: 'Chilled melon balls & creamy sago',
    sprite: './assets/dish-honeydewsago.png', prepStyle: 'layer', isWarm: false, pourColor: '#86efac', toppingZone: 'bowl',
    actionLabel: 'Chill Melon', finishLabel: 'Stir Gently',
    toppings: [t('honeydew', 'Extra Honeydew', '#4ade80', 'honeydew'), t('sago', 'Extra Sago', '#ffffff', 'sago'), t('lychee', 'Lychee', '#fbcfe8', 'lychee'), t('cream', 'Sweet Cream', '#fffbeb', 'cream')]
  },
  {
    id: 'applepie', category: 'fruit', name: 'Warm Apple Pie', subtitle: 'Sweet cinnamon apples & crust',
    sprite: './assets/dish-applepie.png', prepStyle: 'warm', isWarm: true, pourColor: '#f59e0b', toppingZone: 'plate',
    actionLabel: 'Warm Bake', finishLabel: 'Plate Warm',
    toppings: [t('apple', 'Baked Apples', '#ef4444', 'apple'), t('icecream', 'Vanilla Scoop', '#fffbeb', 'icecream'), t('cinnamon', 'Cinnamon', '#9a3412', 'cinnamon'), t('caramel', 'Caramel', '#d97706', 'caramel')]
  },

  // PINOY ULAM (8)
  {
    id: 'adobo', category: 'ulam', name: 'Pork & Chicken Adobo', subtitle: 'Soy-garlic braised comfort bowl',
    sprite: './assets/dish-adobo.png', prepStyle: 'warm', isWarm: true, pourColor: '#78350f', toppingZone: 'bowl',
    actionLabel: 'Simmer Glaze', finishLabel: 'Plate Warm',
    toppings: [t('garlicrice', 'Garlic Rice', '#fffbeb', 'garlicrice'), t('egg', 'Boiled Egg', '#fbbf24', 'egg'), t('garlicbits', 'Toasted Garlic', '#d97706', 'garlicbits'), t('chicharon', 'Chicharon', '#fbbf24', 'chicharon')]
  },
  {
    id: 'sinigang', category: 'ulam', name: 'Hot Sinigang Bowl', subtitle: 'Tangy tamarind broth & veggies',
    sprite: './assets/dish-sinigang.png', prepStyle: 'pour', isWarm: true, pourColor: '#fb923c', toppingZone: 'bowl',
    actionLabel: 'Ladle Broth', finishLabel: 'Swirl Warm',
    toppings: [t('garlicrice', 'Steamed Rice', '#fffbeb', 'garlicrice'), t('toyomansi', 'Patis & Calamansi', '#451a03', 'toyomansi'), t('calamansi', 'Calamansi', '#16a34a', 'calamansi'), t('garlicbits', 'Toasted Garlic', '#d97706', 'garlicbits')]
  },
  {
    id: 'sisig', category: 'ulam', name: 'Crispy Sizzling Sisig', subtitle: 'Crunchy pork, egg & calamansi',
    sprite: './assets/dish-sisig.png', prepStyle: 'warm', isWarm: true, pourColor: '#d97706', toppingZone: 'plate',
    actionLabel: 'Sizzle Crisp', finishLabel: 'Toss Hot',
    toppings: [t('egg', 'Sunny Egg', '#fbbf24', 'egg'), t('calamansi', 'Calamansi', '#16a34a', 'calamansi'), t('chicharon', 'Extra Chicharon', '#fbbf24', 'chicharon'), t('mayo', 'Creamy Mayo', '#fffbeb', 'mayo')]
  },
  {
    id: 'tapsilog', category: 'ulam', name: 'Beef Tapsilog', subtitle: 'Sweet-savory tapa, sinangag & egg',
    sprite: './assets/dish-tapsilog.png', prepStyle: 'warm', isWarm: true, pourColor: '#92400e', toppingZone: 'plate',
    actionLabel: 'Sear Tapa', finishLabel: 'Plate Warm',
    toppings: [t('egg', 'Sunny Egg', '#fbbf24', 'egg'), t('garlicrice', 'Extra Sinangag', '#fffbeb', 'garlicrice'), t('vinegar', 'Sweet Vinegar', '#fef3c7', 'vinegar'), t('garlicbits', 'Toasted Garlic', '#d97706', 'garlicbits')]
  },
  {
    id: 'pancit', category: 'ulam', name: 'Pancit Canton', subtitle: 'Savory stir-fried noodles & shrimp',
    sprite: './assets/dish-pancit.png', prepStyle: 'toss', isWarm: true, pourColor: '#fbbf24', toppingZone: 'plate',
    actionLabel: 'Toss Noodles', finishLabel: 'Plate Warm',
    toppings: [t('calamansi', 'Calamansi', '#16a34a', 'calamansi'), t('chicharon', 'Crushed Chicharon', '#fbbf24', 'chicharon'), t('toyomansi', 'Toyomansi', '#451a03', 'toyomansi'), t('egg', 'Egg Slices', '#fbbf24', 'egg')]
  },
  {
    id: 'arrozcaldo', category: 'ulam', name: 'Warm Arroz Caldo', subtitle: 'Golden ginger porridge & toasted garlic',
    sprite: './assets/dish-arrozcaldo.png', prepStyle: 'pour', isWarm: true, pourColor: '#fde047', toppingZone: 'bowl',
    actionLabel: 'Simmer Warm', finishLabel: 'Swirl Cozy',
    toppings: [t('egg', 'Boiled Egg', '#fbbf24', 'egg'), t('calamansi', 'Calamansi', '#16a34a', 'calamansi'), t('chicharon', 'Chicharon Bits', '#fbbf24', 'chicharon'), t('toyomansi', 'Patis Drop', '#451a03', 'toyomansi')]
  },
  {
    id: 'lumpia', category: 'ulam', name: 'Lumpiang Shanghai', subtitle: 'Crispy golden pork rolls & sweet dip',
    sprite: './assets/dish-lumpia.png', prepStyle: 'warm', isWarm: true, pourColor: '#f59e0b', toppingZone: 'plate',
    actionLabel: 'Crisp Rolls', finishLabel: 'Plate Crispy',
    toppings: [t('sweetsauce', 'Sweet & Sour', '#f97316', 'sweetsauce'), t('vinegar', 'Sweet Vinegar', '#fef3c7', 'vinegar'), t('garlicrice', 'Garlic Rice', '#fffbeb', 'garlicrice'), t('calamansi', 'Calamansi', '#16a34a', 'calamansi')]
  },
  {
    id: 'karekare', category: 'ulam', name: 'Rich Kare-Kare', subtitle: 'Velvety peanut stew & bagoong',
    sprite: './assets/dish-karekare.png', prepStyle: 'pour', isWarm: true, pourColor: '#ea580c', toppingZone: 'bowl',
    actionLabel: 'Simmer Peanut', finishLabel: 'Swirl Rich',
    toppings: [t('peanut', 'Crushed Peanut', '#b45309', 'peanut'), t('garlicrice', 'Steamed Rice', '#fffbeb', 'garlicrice'), t('chicharon', 'Crispy Bits', '#fbbf24', 'chicharon'), t('toyomansi', 'Sweet Bagoong', '#7c2d12', 'toyomansi')]
  },

  // STREET FOOD (8)
  {
    id: 'kwekkwek', category: 'street', name: 'Crispy Kwek-Kwek', subtitle: 'Orange battered quail eggs on stick',
    sprite: './assets/dish-kwekkwek.png', prepStyle: 'warm', isWarm: true, pourColor: '#f97316', toppingZone: 'cup',
    actionLabel: 'Fry Crispy', finishLabel: 'Dip & Serve',
    toppings: [t('vinegar', 'Manong Vinegar', '#fef3c7', 'vinegar'), t('sweetsauce', 'Sweet Sauce', '#92400e', 'sweetsauce'), t('cheesepowder', 'Cheese Powder', '#f97316', 'cheesepowder'), t('calamansi', 'Calamansi', '#16a34a', 'calamansi')]
  },
  {
    id: 'fishball', category: 'street', name: 'Fishball & Kikiam', subtitle: 'Classic tusok-tusok street cup',
    sprite: './assets/dish-fishball.png', prepStyle: 'warm', isWarm: true, pourColor: '#78350f', toppingZone: 'cup',
    actionLabel: 'Skewer Warm', finishLabel: 'Dip Sauce',
    toppings: [t('sweetsauce', 'Sweet Brown', '#92400e', 'sweetsauce'), t('vinegar', 'Sweet Vinegar', '#fef3c7', 'vinegar'), t('mayo', 'Garlic Mayo', '#fffbeb', 'mayo'), t('cheesepowder', 'Cheese Dust', '#f97316', 'cheesepowder')]
  },
  {
    id: 'bbq', category: 'street', name: 'Pork BBQ & Isaw', subtitle: 'Smoky caramelized street skewers',
    sprite: './assets/dish-bbq.png', prepStyle: 'warm', isWarm: true, pourColor: '#9a3412', toppingZone: 'plate',
    actionLabel: 'Grill & Baste', finishLabel: 'Plate Smoky',
    toppings: [t('vinegar', 'Sweet Vinegar', '#fef3c7', 'vinegar'), t('toyomansi', 'Toyomansi', '#451a03', 'toyomansi'), t('garlicrice', 'Java Rice', '#fffbeb', 'garlicrice'), t('sweetsauce', 'Sweet BBQ Glaze', '#92400e', 'sweetsauce')]
  },
  {
    id: 'siomai', category: 'street', name: 'Steamed Pork Siomai', subtitle: 'Juicy dimsum with toasted garlic & toyomansi',
    sprite: './assets/dish-siomai.png', prepStyle: 'warm', isWarm: true, pourColor: '#fde047', toppingZone: 'plate',
    actionLabel: 'Steam Hot', finishLabel: 'Plate Warm',
    toppings: [t('garlicbits', 'Toasted Garlic', '#d97706', 'garlicbits'), t('toyomansi', 'Toyomansi', '#451a03', 'toyomansi'), t('calamansi', 'Calamansi', '#16a34a', 'calamansi'), t('garlicrice', 'Garlic Rice', '#fffbeb', 'garlicrice')]
  },
  {
    id: 'dirtyicecream', category: 'street', name: 'Sorbetes Cone', subtitle: 'Classic ube, mango & cheese scoops',
    sprite: './assets/dish-dirtyicecream.png', prepStyle: 'layer', isWarm: false, pourColor: '#a855f7', toppingZone: 'cup',
    actionLabel: 'Scoop Trio', finishLabel: 'Swirl Cool',
    toppings: [t('ube', 'Extra Ube', '#a855f7', 'ube'), t('cheese', 'Cheddar Scoop', '#fde047', 'cheese'), t('mango', 'Mango Scoop', '#f59e0b', 'mango'), t('wafer', 'Wafer Crunch', '#f59e0b', 'wafer')]
  },
  {
    id: 'bananacue', category: 'street', name: 'Caramel Banana Cue', subtitle: 'Sweet caramelized saba on bamboo stick',
    sprite: './assets/dish-bananacue.png', prepStyle: 'warm', isWarm: true, pourColor: '#b45309', toppingZone: 'plate',
    actionLabel: 'Caramelize', finishLabel: 'Plate Sweet',
    toppings: [t('caramel', 'Brown Sugar', '#b45309', 'caramel'), t('icecream', 'Vanilla Scoop', '#fffbeb', 'icecream'), t('peanut', 'Crushed Peanut', '#b45309', 'peanut'), t('cheese', 'Grated Cheese', '#fde047', 'cheese')]
  },
  {
    id: 'cheesesticks', category: 'street', name: 'Crispy Cheese Sticks', subtitle: 'Crunchy golden wrapper rolls & cheese dust',
    sprite: './assets/dish-cheesesticks.png', prepStyle: 'warm', isWarm: true, pourColor: '#fbbf24', toppingZone: 'cup',
    actionLabel: 'Crisp Sticks', finishLabel: 'Shake Dust',
    toppings: [t('cheesepowder', 'Cheese Powder', '#f97316', 'cheesepowder'), t('sweetsauce', 'Mayo Ketchup', '#ef4444', 'sweetsauce'), t('mayo', 'Creamy Mayo', '#fffbeb', 'mayo'), t('cheese', 'Melted Cheese', '#fde047', 'cheese')]
  },
  {
    id: 'sweetcorn', category: 'street', name: 'Buttered Sweet Corn', subtitle: 'Warm golden kernels, butter & cheese',
    sprite: './assets/dish-sweetcorn.png', prepStyle: 'warm', isWarm: true, pourColor: '#fde047', toppingZone: 'cup',
    actionLabel: 'Steam & Butter', finishLabel: 'Toss Warm',
    toppings: [t('butter', 'Melted Butter', '#fde047', 'butter'), t('cheesepowder', 'Cheese Powder', '#f97316', 'cheesepowder'), t('cheese', 'Grated Cheese', '#facc15', 'cheese'), t('cream', 'Sweet Milk', '#fffbeb', 'cream')]
  }
];
