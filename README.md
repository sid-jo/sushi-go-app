# 🍣 Sushi Go! Timer

In [Sushi Go!](https://gamewright.com/product/Sushi-Go), play involves everyone picking cards and passing their hands around to other players to make sets and score points. Normally, someone has to play "conveyor-belt operator" and direct when players have chosen their cards and when to pass to the next player. This is something I found quite tedious, ruining the flow and intensity of the mechanism. 

Click [HERE](https://sushi-go-timer.vercel.app/) to give it a try!

## Features

- Configurable players (2–5), rounds (1–3), and pass interval (1–10 seconds)
- Bell sound on every pass (first 3 seconds of a reception bell)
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
  constants/          # Game rules & theme tokens
  hooks/              # Timer and bell audio logic
  App.tsx             # App shell and screen routing
```

## Deploy

Build the `dist/` folder and host on any static file host (Vercel, Netlify, GitHub Pages, etc.):

```bash
npm run build
```

## License

This project is an unofficial fan tool and is not affiliated with Gamewright or the Sushi Go! trademark.
