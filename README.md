# 🍣 Sushi Go! Timer

In [Sushi Go!](https://gamewright.com/product/Sushi-Go), play involves everyone picking cards and passing their hands around to other players to make sets and score points. Normally, someone has to play "conveyor-belt operator" and direct when players have chosen their cards and when to pass to the next player. This is something I found quite tedious, ruining the flow and intensity of the mechanism. 

Click [HERE](https://sushi-go-timer.vercel.app/) to give it a try!

## Features

- 2–5 players, each with an optional name; every game is the full 3 rounds
- Four speeds on a snapping slider (Chill, Normal, Fast, Insane): passes start slower while players see each hand for the first time, then speed up once their starting hand comes back around
- Reception-bell sound on each pass except the last card (when everyone holds one card, no countdown is needed), with a synthesized bell as backup
- Built-in score keeping: after each round, tap each player's cards (food icons, nigiri-on-wasabi has its own tile, one tap for dumplings); the app works out sets, maki 1st/2nd and end-of-game pudding, and after each round shows a table of each player's points per food (nigiri, maki, tempura, sashimi, dumplings, pudding) with round and grand totals, leader crowned. Optional player names; "skip scoring" for paper users
- Conveyor-belt animation (each food rides on its own plate, board or tray) and round-end celebration screen, with matching-size food sprites on transparent backgrounds: egg, salmon and squid nigiri, maki, sashimi, tempura, dumpling, wasabi and pudding
- Works offline as a static site — no backend required

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |
| `npm run check` | Self-checks for the round timing and scoring rules |

## Project structure

```
public/
  audio/bell.mp3      # Pass bell sound
  favicon.svg         # Tab icon
src/
  assets/
    food/             # Food sprites (WebP, built from the PNG art) for the conveyor, plate and score tiles
    images/           # Wood panel textures
  components/         # UI components
  constants/rules.ts  # Game rules: hand sizes, speed presets, round schedule
  scoring.ts          # Card scoring, maki/pudding ties, winner
  hooks/              # Timer loop
  bell.ts             # Shared audio context + bell playback
  App.tsx             # App shell and screen routing
checks/               # Runnable assert checks (npm run check)
```

## Deploy

Build the `dist/` folder and host on any static file host (Vercel, Netlify, GitHub Pages, etc.):

```bash
npm run build
```

## License

This project is an unofficial fan tool and is not affiliated with Gamewright or the Sushi Go! trademark.
