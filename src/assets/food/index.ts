import chopsticks from '../food-extracted/chopsticks.png';
import dumpling from '../food-extracted/dumpling.png';
import maki from '../food-extracted/maki.png';
import nigiri from '../food-extracted/nigiri.png';
import pudding from '../food-extracted/pudding.png';
import sashimi from '../food-extracted/sashimi.png';
import tempura from '../food-extracted/tempura.png';
import wasabi from '../food-extracted/wasabi.png';

export interface FoodItem {
  name: string;
  img: string;
  accent: string; // matches the source card's background so the icon blends into the plate
}

// Accent colors sampled directly from each Sushi Go! card's background
export const FOODS: FoodItem[] = [
  { name: 'Nigiri',     img: nigiri,     accent: '#F2C84B' },
  { name: 'Maki',       img: maki,       accent: '#CC1529' },
  { name: 'Sashimi',    img: sashimi,    accent: '#B8D04E' },
  { name: 'Tempura',    img: tempura,    accent: '#C9A2E3' },
  { name: 'Dumpling',   img: dumpling,   accent: '#9BB7DD' },
  { name: 'Wasabi',     img: wasabi,     accent: '#F2C84B' },
  { name: 'Chopsticks', img: chopsticks, accent: '#9DC6BC' },
  { name: 'Pudding',    img: pudding,    accent: '#F4C8C5' },
];
