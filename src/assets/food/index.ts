import chopsticks from './chopsticks.png';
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
  accent: string;
}

export const FOODS: FoodItem[] = [
  { name: 'Nigiri',     img: nigiri,     accent: '#E5BE38' },
  { name: 'Maki',       img: maki,       accent: '#3CBBB1' },
  { name: 'Sashimi',    img: sashimi,    accent: '#CC1529' },
  { name: 'Tempura',    img: tempura,    accent: '#CDA132' },
  { name: 'Dumpling',   img: dumpling,   accent: '#C9A2E3' },
  { name: 'Wasabi',     img: wasabi,     accent: '#6292E2' },
  { name: 'Chopsticks', img: chopsticks, accent: '#920502' },
  { name: 'Pudding',    img: pudding,    accent: '#FCD0C9' },
];
