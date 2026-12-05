// Run: npm run check
import assert from 'node:assert/strict';
import { buildSchedule, SPEEDS, type Speed } from '../src/constants/rules.ts';

// 4 players, 8 cards → 7 bells: 4 slow then 3 fast
assert.deepEqual(buildSchedule(4, 'normal'), [8000, 8000, 8000, 8000, 5000, 5000, 5000]);
// n − 1 bells for every player count
assert.equal(buildSchedule(2, 'chill').length, 9);
assert.equal(buildSchedule(5, 'fast').length, 6);
// 2 players: two slow countdowns
assert.deepEqual(buildSchedule(2, 'fast').slice(0, 3), [6000, 6000, 4000]);
// nothing below 3s
for (const s of Object.keys(SPEEDS) as Speed[])
  for (let p = 2; p <= 5; p++) assert.ok(buildSchedule(p, s).every(ms => ms >= 3000));

console.log('rules ok');
