// Sprites: the PNG art beside them, scaled to the same visible area on a 256px transparent square (WebP).
import dumpling from './dumpling.webp';
import egg from './egg.webp';
import maki from './maki.webp';
import pudding from './pudding.webp';
import salmon from './salmon.webp';
import sashimi from './sashimi.webp';
import squid from './squid.webp';
import tempura from './tempura.webp';
import wasabi from './wasabi.webp';

export interface FoodItem {
  name: string;
  img: string;
}

export const FOODS: FoodItem[] = [
  { name: 'Salmon',     img: salmon },
  { name: 'Maki',       img: maki },
  { name: 'Sashimi',    img: sashimi },
  { name: 'Tempura',    img: tempura },
  { name: 'Egg',        img: egg },
  { name: 'Dumpling',   img: dumpling },
  { name: 'Wasabi',     img: wasabi },
  { name: 'Squid',      img: squid },
  { name: 'Pudding',    img: pudding },
];
