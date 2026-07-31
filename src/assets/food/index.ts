import dumpling from './dumpling.png';
import maki from './maki.png';
import nigiri from './nigiri.png';
import pudding from './pudding.png';
import sashimi from './sashimi.png';
import tempura from './tempura.png';
import wasabi from './wasabi.png';

export interface FoodItem {
  name: string;
  img: string;
  accent: string; // matches the source card's background so the icon blends into the plate
}

// Accent colors sampled directly from each Sushi Go! card's background
export const FOODS: FoodItem[] = [
  { name: 'Nigiri',   img: nigiri,   accent: '#F2C84B' },
  { name: 'Maki',     img: maki,     accent: '#CC1529' },
  { name: 'Sashimi',  img: sashimi,  accent: '#B8D04E' },
  { name: 'Tempura',  img: tempura,  accent: '#C9A2E3' },
  { name: 'Dumpling', img: dumpling, accent: '#9BB7DD' },
  { name: 'Wasabi',   img: wasabi,   accent: '#F2C84B' },
  { name: 'Pudding',  img: pudding,  accent: '#F4C8C5' },
];
