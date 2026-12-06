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
// Conveyor versions: each food on a plate, board or tray (maki, sashimi, wasabi from the
// platter art in platters/; the nigiri share the squid's tray).
import dumplingBelt from './belt-dumpling.webp';
import eggBelt from './belt-egg.webp';
import makiBelt from './belt-maki.webp';
import puddingBelt from './belt-pudding.webp';
import salmonBelt from './belt-salmon.webp';
import sashimiBelt from './belt-sashimi.webp';
import squidBelt from './belt-squid.webp';
import tempuraBelt from './belt-tempura.webp';
import wasabiBelt from './belt-wasabi.webp';

export interface FoodItem {
  name: string;
  img: string;
  belt: string; // the same food on a plate/board/tray, for the conveyor belt
}

export const FOODS: FoodItem[] = [
  { name: 'Salmon',     img: salmon, belt: salmonBelt },
  { name: 'Maki',       img: maki, belt: makiBelt },
  { name: 'Sashimi',    img: sashimi, belt: sashimiBelt },
  { name: 'Tempura',    img: tempura, belt: tempuraBelt },
  { name: 'Egg',        img: egg, belt: eggBelt },
  { name: 'Dumpling',   img: dumpling, belt: dumplingBelt },
  { name: 'Wasabi',     img: wasabi, belt: wasabiBelt },
  { name: 'Squid',      img: squid, belt: squidBelt },
  { name: 'Pudding',    img: pudding, belt: puddingBelt },
];
