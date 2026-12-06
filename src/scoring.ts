// Scoring for the original Sushi Go! Pure functions, checked by checks/scoring.check.ts.

// Cards counted by tapping. Nigiri on wasabi is its own key, so nobody does wasabi math.
export const COUNTED = ['tempura', 'sashimi', 'egg', 'salmon', 'squid', 'eggW', 'salmonW', 'squidW', 'maki', 'pudding'] as const;
export type Counted = (typeof COUNTED)[number];
// dumpling is a 0–5 selector (5 means 5 or more)
export type Tally = Record<Counted | 'dumpling', number>;

export const emptyTally = (): Tally =>
  ({ dumpling: 0, ...Object.fromEntries(COUNTED.map(k => [k, 0])) }) as Tally;

export const DUMPLING_POINTS = [0, 1, 3, 6, 10, 15];

// Points per category, except maki (relative to other players) and pudding (game end).
export function breakdown(t: Tally) {
  return {
    nigiri: t.egg + 2 * t.salmon + 3 * t.squid + 3 * (t.eggW + 2 * t.salmonW + 3 * t.squidW),
    tempura: Math.floor(t.tempura / 2) * 5,
    sashimi: Math.floor(t.sashimi / 3) * 10,
    dumpling: DUMPLING_POINTS[Math.min(t.dumpling, 5)],
  };
}

export function baseScore(t: Tally): number {
  const b = breakdown(t);
  return b.nigiri + b.tempura + b.sashimi + b.dumpling;
}

const count = (xs: number[], v: number) => xs.filter(x => x === v).length;

// Most maki: 6 (a tie splits 6, rounded down, and nobody scores second).
// Second most: 3 (a tie splits 3). No maki, no points.
export function makiPoints(maki: number[]): number[] {
  const first = Math.max(...maki);
  if (first === 0) return maki.map(() => 0);
  const firsts = count(maki, first);
  if (firsts > 1) return maki.map(m => (m === first ? Math.floor(6 / firsts) : 0));
  const second = Math.max(0, ...maki.filter(m => m < first));
  const seconds = count(maki, second);
  return maki.map(m => (m === first ? 6 : m === second && second > 0 ? Math.floor(3 / seconds) : 0));
}

// Most pudding +6, fewest −6, ties split (rounded down). No −6 with 2 players.
export function puddingPoints(pudding: number[]): number[] {
  const most = Math.max(...pudding);
  const fewest = Math.min(...pudding);
  // ponytail: everyone tied → nobody scores; unverified against the rulebook
  if (most === fewest) return pudding.map(() => 0);
  const plus = Math.floor(6 / count(pudding, most));
  const minus = pudding.length > 2 ? Math.floor(6 / count(pudding, fewest)) : 0;
  return pudding.map(p => (p === most ? plus : p === fewest && minus ? -minus : 0));
}

// One round's scores per player (base + maki).
export function roundScores(tallies: Tally[]): number[] {
  const maki = makiPoints(tallies.map(t => t.maki));
  return tallies.map((t, i) => baseScore(t) + maki[i]);
}

// rounds[r][p] = player p's tally in round r.
export function gameResult(rounds: Tally[][], final: boolean) {
  const players = rounds[0]?.length ?? 0;
  const perRound = rounds.map(roundScores);
  const puddingCount = Array.from({ length: players }, (_, p) => rounds.reduce((s, r) => s + r[p].pudding, 0));
  const pudding = final ? puddingPoints(puddingCount) : puddingCount.map(() => 0);
  const total = pudding.map((pp, p) => pp + perRound.reduce((s, r) => s + r[p], 0));
  // Winner: highest total; tie broken by most pudding cards; still tied → shared.
  let winners: number[] = [];
  if (final && players) {
    const best = Math.max(...total);
    const top = total.flatMap((t, p) => (t === best ? [p] : []));
    const mostP = Math.max(...top.map(p => puddingCount[p]));
    winners = top.filter(p => puddingCount[p] === mostP);
  }
  return { perRound, puddingCount, pudding, total, winners };
}
