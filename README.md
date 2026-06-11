# 🍣 Sushi Go! Timer

In [Sushi Go!](https://gamewright.com/product/Sushi-Go), play involves everyone picking cards and passing their hands around to other players to make sets and score points. Normally, someone has to play "conveyor-belt operator" and direct when players have chosen their cards and when to pass to the next player. This is something I found quite tedious, ruining the flow and intensity of the mechanism. 

This inspired me to create this lightweight, custom interval timer for the game. Groups specify their player count, rounds, and seconds per pass and the app takes care of the rest!🛎️


## Running the Timer

You'll need [Node.js](https://nodejs.org).

```bash
cd app
npm install      # first time only
npm run dev
```

Then open the URL it prints (usually **http://localhost:5173**).

### Other commands

```bash
npm run build    # production build into app/dist
npm run preview  # serve the built version
npm run lint     # tidy up the code
```