// Run: npm run check
import assert from 'node:assert/strict';
import { baseScore, breakdown, emptyTally, makiPoints, puddingPoints, gameResult, type Tally } from '../src/scoring.ts';

const t = (o: Partial<Tally>): Tally => ({ ...emptyTally(), ...o });

// Sets: 3 tempura = 1 pair, 5 sashimi = 1 set, 7 dumplings capped at 15, wasabi nigiri ×3
assert.equal(baseScore(t({ tempura: 3 })), 5);
assert.equal(baseScore(t({ sashimi: 5 })), 10);
assert.equal(baseScore(t({ dumpling: 4 })), 10);
assert.equal(baseScore(t({ dumpling: 9 })), 15);
assert.equal(baseScore(t({ egg: 1, salmon: 1, squid: 1, squidW: 1 })), 1 + 2 + 3 + 9);
assert.deepEqual(breakdown(t({ salmonW: 1, tempura: 4, sashimi: 2, dumpling: 2 })), { nigiri: 6, tempura: 10, sashimi: 0, dumpling: 3 });

// Maki
assert.deepEqual(makiPoints([5, 3, 1]), [6, 3, 0]);
assert.deepEqual(makiPoints([5, 5, 3]), [3, 3, 0]);        // tie for most: split 6, no second
assert.deepEqual(makiPoints([4, 4, 4, 1]), [2, 2, 2, 0]);  // 6/3
assert.deepEqual(makiPoints([5, 5, 5, 5, 0]), [1, 1, 1, 1, 0]); // 6/4 rounded down
assert.deepEqual(makiPoints([6, 2, 2, 2]), [6, 1, 1, 1]);  // tie for second: split 3
assert.deepEqual(makiPoints([6, 2, 2]), [6, 1, 1]);        // 3/2 rounded down
assert.deepEqual(makiPoints([3, 0, 0]), [6, 0, 0]);        // nobody else has maki: no second
assert.deepEqual(makiPoints([0, 0]), [0, 0]);

// Pudding
assert.deepEqual(puddingPoints([3, 1, 0]), [6, 0, -6]);
assert.deepEqual(puddingPoints([3, 3, 0, 0]), [3, 3, -3, -3]);
assert.deepEqual(puddingPoints([2, 1, 1, 1, 0]), [6, 0, 0, 0, -6]);
assert.deepEqual(puddingPoints([4, 0, 0, 0, 0]), [6, -1, -1, -1, -1]); // 6/4 rounded down
assert.deepEqual(puddingPoints([3, 0]), [6, 0]);           // 2 players: no −6
assert.deepEqual(puddingPoints([2, 2, 2]), [0, 0, 0]);

// Game: pudding only at the end; tied total broken by pudding
const g = [[t({ tempura: 2, pudding: 1 }), t({ tempura: 2 })], [t({}), t({ pudding: 1 })]];
assert.deepEqual(gameResult(g, false).total, [5, 5]);
assert.deepEqual(gameResult(g, false).winners, []);
const tie = [[t({ tempura: 2, pudding: 2 }), t({ tempura: 2, pudding: 1 }), t({ tempura: 2, pudding: 2 }), t({ egg: 2, pudding: 0 })]];
const r = gameResult(tie, true);
assert.deepEqual(r.total, [8, 5, 8, -4]);
assert.deepEqual(r.winners, [0, 2]); // same total and same pudding: shared
const tb = gameResult([[t({ pudding: 2 }), t({ salmon: 3, pudding: 1 }), t({})]], true);
assert.deepEqual(tb.total, [6, 6, -6]);
assert.deepEqual(tb.winners, [0]); // tied total: most pudding wins

console.log('scoring ok');
