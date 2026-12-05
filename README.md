# 🍣 Sushi Go! Timer

In [Sushi Go!](https://gamewright.com/product/Sushi-Go), play involves everyone picking cards and passing their hands around to other players to make sets and score points. Normally, someone has to play "conveyor-belt operator" and direct when players have chosen their cards and when to pass to the next player. This is something I found quite tedious, ruining the flow and intensity of the mechanism. 

Click [HERE](https://sushi-go-timer.vercel.app/) to give it a try!

## Features

- Configurable players (2–5) and rounds (1–3)
- Four speeds (Chill, Normal, Fast, Insane): passes start slower while players see each hand for the first time, then speed up once their starting hand comes back around
- Bell rings once per pass, skipping the last card (no countdown needed when everyone holds one card)
- Bell sound on every pass (first 3 seconds of a reception bell), with a built-in synthesized bell as backup
- Conveyor-belt animation and round-end celebration screen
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
| `npm run check` | Self-check for the round timing rules |

## Project structure

```
public/
  audio/bell.mp3      # Pass bell sound
  favicon.svg         # Tab icon
src/
  assets/
    food/             # Conveyor & round-end food icons
    images/           # Wood panel textures
  components/         # UI components
  constants/rules.ts  # Game rules: hand sizes, speed presets, round schedule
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
