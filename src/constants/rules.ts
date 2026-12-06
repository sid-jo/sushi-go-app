// Every game is the full 3 rounds.
export const ROUNDS = 3;

// Hand size per player count (original Sushi Go! rules)
export const cardsPerPlayer: Record<number, number> = {
  2: 10,
  3: 9,
  4: 8,
  5: 7,
};

export type Speed = 'chill' | 'normal' | 'fast' | 'insane';

// ponytail: starting guesses, tune after playtesting. Seconds are hidden from players.
export const SPEEDS: Record<Speed, { label: string; emoji: string; slowSec: number; fastSec: number }> = {
  chill:  { label: 'Chill',  emoji: '🍵', slowSec: 10, fastSec: 7 },
  normal: { label: 'Normal', emoji: '🍣', slowSec: 8,  fastSec: 5 },
  fast:   { label: 'Fast',   emoji: '🏃', slowSec: 6,  fastSec: 4 },
  insane: { label: 'Insane', emoji: '🔥', slowSec: 4,  fastSec: 3 },
};

// Passing hands takes time no matter how fast people decide.
const MIN_SEC = 3;

// Countdown lengths (ms) for one round. The last card needs no countdown, so a
// round has cards − 1 bells. The first `players` countdowns are slow (until each
// player's starting hand has come back to them), the rest fast.
export function buildSchedule(players: number, speed: Speed): number[] {
  const { slowSec, fastSec } = SPEEDS[speed];
  const slowCount = players;
  return Array.from({ length: cardsPerPlayer[players] - 1 }, (_, i) =>
    Math.max(MIN_SEC, i < slowCount ? slowSec : fastSec) * 1000,
  );
}
