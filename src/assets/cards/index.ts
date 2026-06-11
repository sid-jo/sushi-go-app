import chopsticks from './sushigo_chopsticks.jpg';
import dumpling from './sushigo_dumpling.jpg';
import maki from './sushigo_maki.jpg';
import nigiri from './sushigo_nigiri.jpg';
import pudding from './sushigo_pudding.jpg';
import sashimi from './sushigo_sashimi.jpg';
import tempura from './sushigo_tempura.jpg';
import wasabi from './sushigo_wasabi.jpg';

export interface SushiCard {
  name: string;
  img: string;
  emoji: string;
  accent: string; // hex color from palette
}

export const CARDS: SushiCard[] = [
  { name: 'Nigiri',     img: nigiri,     emoji: '🍣', accent: '#E5BE38' },
  { name: 'Maki',       img: maki,       emoji: '🍙', accent: '#3CBBB1' },
  { name: 'Sashimi',    img: sashimi,    emoji: '🐟', accent: '#CC1529' },
  { name: 'Tempura',    img: tempura,    emoji: '🍤', accent: '#CDA132' },
  { name: 'Dumpling',   img: dumpling,   emoji: '🥟', accent: '#C9A2E3' },
  { name: 'Wasabi',     img: wasabi,     emoji: '🌶️', accent: '#6292E2' },
  { name: 'Chopsticks', img: chopsticks, emoji: '🥢', accent: '#920502' },
  { name: 'Pudding',    img: pudding,    emoji: '🍮', accent: '#FCD0C9' },
];

export { chopsticks, dumpling, maki, nigiri, pudding, sashimi, tempura, wasabi };
