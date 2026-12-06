// Vector sprites traced from the card art (image-to-svg skill), transparent backgrounds.
import chopsticks from './chopsticks.svg';
import dumpling from './dumpling.svg';
import egg from './egg.svg';
import maki from './maki.svg';
import pudding from './pudding.svg';
import salmon from './salmon.svg';
import sashimi from './sashimi.svg';
import squid from './squid.svg';
import tempura from './tempura.svg';
import wasabi from './wasabi.svg';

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
  { name: 'Chopsticks', img: chopsticks, accent: '#A9D4C4' },
];
