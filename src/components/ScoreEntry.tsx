import { useState } from 'react';
import { FOODS } from '../assets/food';
import { DUMPLING_POINTS, baseScore, emptyTally, makiPoints, type Counted, type Tally } from '../scoring';

const IMG = Object.fromEntries(FOODS.map(f => [f.name, f.img]));

// Card colours from the game; tiles use them semi-transparent (stronger once tapped).
const CARD = {
  tempura: '#c89bc6', sashimi: '#c8d82f', maki: '#cc1e27', nigiri: '#fec311',
  wasabi: '#f38694', pudding: '#f6afb3', dumpling: '#6895d8',
};
const tint = (hex: string, on: boolean) => hex + (on ? 'CC' : '73'); // ~80% / ~45% opacity

// Grid order; nigiri on wasabi gets its own tile so the app does the ×3.
const TILES: { key: Counted; label: string; hint: string; img: string; color: string; wasabi?: boolean }[] = [
  { key: 'tempura', label: 'Tempura', hint: '5 per pair', img: IMG.Tempura, color: CARD.tempura },
  { key: 'sashimi', label: 'Sashimi', hint: '10 per 3', img: IMG.Sashimi, color: CARD.sashimi },
  { key: 'maki', label: 'Maki', hint: 'roll icons', img: IMG.Maki, color: CARD.maki },
  { key: 'egg', label: 'Egg', hint: '1', img: IMG.Egg, color: CARD.nigiri },
  { key: 'salmon', label: 'Salmon', hint: '2', img: IMG.Salmon, color: CARD.nigiri },
  { key: 'squid', label: 'Squid', hint: '3', img: IMG.Squid, color: CARD.nigiri },
  { key: 'eggW', label: 'Egg', hint: 'wasabi · 3', img: IMG.Egg, color: CARD.wasabi, wasabi: true },
  { key: 'salmonW', label: 'Salmon', hint: 'wasabi · 6', img: IMG.Salmon, color: CARD.wasabi, wasabi: true },
  { key: 'squidW', label: 'Squid', hint: 'wasabi · 9', img: IMG.Squid, color: CARD.wasabi, wasabi: true },
  { key: 'pudding', label: 'Pudding', hint: 'game end', img: IMG.Pudding, color: CARD.pudding },
];

const panel = {
  background: '#EDE1C6',
  border: '4px solid #412009',
  boxShadow: '0 6px 0 #412009, 0 10px 24px rgba(0,0,0,0.25)',
};

export function ScoreEntry({
  round,
  names,
  onDone,
  onSkip,
}: {
  round: number;
  names: string[];
  onDone: (tallies: Tally[]) => void;
  onSkip: () => void;
}) {
  const [tallies, setTallies] = useState<Tally[]>(() => names.map(() => emptyTally()));
  const [cur, setCur] = useState(0);
  const [seen, setSeen] = useState(0); // furthest player reached

  const last = names.length - 1;
  const allSeen = seen === last;
  const maki = makiPoints(tallies.map(t => t.maki));
  const score = (i: number) => baseScore(tallies[i]) + (allSeen ? maki[i] : 0);
  const t = tallies[cur];

  const go = (i: number) => {
    setCur(i);
    setSeen(s => Math.max(s, i));
  };
  const set = (key: keyof Tally, value: number) =>
    setTallies(ts => ts.map((x, i) => (i === cur ? { ...x, [key]: Math.max(0, value) } : x)));

  return (
    <div className="w-full max-w-md mx-auto px-4 py-4 flex flex-col gap-4 relative z-10">
      <div className="text-center">
        <span className="sushi-chip text-sm"> Round {round} scoring</span>
      </div>

      {/* Player tabs with live round scores */}
      <div className="flex gap-2">
        {names.map((n, i) => (
          <button
            key={i}
            onClick={() => go(i)}
            className="flex-1 min-w-0 py-2 rounded-2xl font-bold transition-all active:scale-95"
            style={{
              background: i === cur ? '#CC1529' : '#fff',
              color: i === cur ? '#fff' : '#412009',
              border: '3px solid #412009',
              boxShadow: '0 2px 0 #412009',
              opacity: i > seen ? 0.6 : 1,
            }}
          >
            <div className="text-xs truncate px-1">{n}</div>
            <div className="text-xl leading-tight">{score(i)}</div>
          </button>
        ))}
      </div>
      <p className="text-xs font-semibold text-center -mt-2" style={{ color: '#fff', textShadow: '0 1px 2px #000' }}>
        {allSeen ? 'Maki included · pudding counts at game end' : ''}
      </p>

      <div className="rounded-3xl p-3 grid grid-cols-3 gap-2" style={panel}>
        {TILES.map(tile => {
          const n = t[tile.key];
          return (
            <div key={tile.key} className="relative">
              <button
                onClick={() => set(tile.key, n + 1)}
                className="w-full rounded-2xl p-1 pb-2 flex flex-col items-center active:scale-95 transition-transform"
                style={{ background: tint(tile.color, n > 0), border: '3px solid #412009', color: '#412009' }}
              >
                {tile.wasabi ? (
                  /* nigiri + wasabi, side by side */
                  <div className="h-14 flex items-center">
                    <img src={tile.img} alt="" className="h-12 w-12 object-contain" />
                    <span className="text-base font-bold -mx-0.5">+</span>
                    <img src={IMG.Wasabi} alt="" className="h-10 w-10 object-contain" />
                  </div>
                ) : (
                  <img src={tile.img} alt="" className="h-14 w-14 object-contain" />
                )}
                <span className="text-sm font-bold leading-tight">{tile.label}</span>
                <span className="text-[10px] font-semibold leading-tight" style={{ color: '#920502' }}>{tile.hint}</span>
              </button>
              {n > 0 && (
                <>
                  <span
                    className="absolute -top-1.5 -right-1.5 min-w-7 h-7 px-1 rounded-full flex items-center justify-center text-sm font-bold pointer-events-none"
                    style={{ background: '#CC1529', color: '#fff', border: '2px solid #412009' }}
                  >
                    {n}
                  </span>
                  <button
                    onClick={() => set(tile.key, n - 1)}
                    aria-label={`Remove one ${tile.label}`}
                    className="absolute -top-1.5 -left-1.5 w-7 h-7 rounded-full text-lg font-bold leading-none active:scale-90"
                    style={{ background: '#fff', color: '#412009', border: '2px solid #412009' }}
                  >
                    −
                  </button>
                </>
              )}
            </div>
          );
        })}

        {/* Dumplings: one tap on the count */}
        <div
          className="col-span-2 rounded-2xl p-1.5 flex items-center gap-1.5"
          style={{ background: tint(CARD.dumpling, t.dumpling > 0), border: '3px solid #412009', color: '#412009' }}
        >
          <img src={IMG.Dumpling} alt="" className="h-10 w-10 object-contain shrink-0" />
          <div className="flex-1 grid grid-cols-3 gap-1">
            {DUMPLING_POINTS.map((_, d) => (
              <button
                key={d}
                onClick={() => set('dumpling', d)}
                aria-label={`${d === 5 ? '5 or more' : d} dumplings`}
                className="py-1 rounded-lg text-sm font-bold active:scale-95"
                style={{
                  background: t.dumpling === d ? CARD.dumpling : '#fff',
                  color: t.dumpling === d ? '#fff' : '#412009',
                  border: '2px solid #412009',
                }}
              >
                {d === 5 ? '5+' : d}
              </button>
            ))}
          </div>
        </div>
      </div>

      <button
        onClick={() => (cur < last ? go(cur + 1) : onDone(tallies))}
        className="w-full py-4 rounded-3xl text-xl font-bold active:translate-y-1 active:shadow-none transition-all"
        style={{
          background: cur < last ? '#3CBBB1' : '#CC1529',
          color: '#fff',
          border: '4px solid #412009',
          boxShadow: '0 6px 0 #412009, 0 8px 18px rgba(0,0,0,0.25)',
        }}
      >
        {cur < last ? `Next: ${names[cur + 1]} →` : 'Done scoring ✓'}
      </button>

      <button
        onClick={onSkip}
        className="text-xs font-bold uppercase tracking-widest underline"
        style={{ color: '#fff', textShadow: '0 1px 2px #000' }}
      >
        Skip scoring (using paper)
      </button>
    </div>
  );
}
