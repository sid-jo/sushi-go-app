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
  accent: string; // the source card's background color, used for the conveyor plate rim
}

export const FOODS: FoodItem[] = [
  { name: 'Salmon',     img: salmon,     accent: '#F2C84B' },
  { name: 'Maki',       img: maki,       accent: '#CC1529' },
  { name: 'Sashimi',    img: sashimi,    accent: '#B8D04E' },
  { name: 'Tempura',    img: tempura,    accent: '#C9A2E3' },
  { name: 'Egg',        img: egg,        accent: '#F2C84B' },
  { name: 'Dumpling',   img: dumpling,   accent: '#9BB7DD' },
  { name: 'Wasabi',     img: wasabi,     accent: '#F2C84B' },
  { name: 'Squid',      img: squid,      accent: '#F2C84B' },
  { name: 'Pudding',    img: pudding,    accent: '#F4C8C5' },
];
