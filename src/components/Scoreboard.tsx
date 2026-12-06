import { FOODS } from '../assets/food';
import { breakdown, gameResult, makiPoints, type Tally } from '../scoring';

const IMG = Object.fromEntries(FOODS.map(f => [f.name, f.img]));
const COLS = [
  { img: IMG.Egg, label: 'Nigiri' },
  { img: IMG.Maki, label: 'Maki' },
  { img: IMG.Tempura, label: 'Tempura' },
  { img: IMG.Sashimi, label: 'Sashimi' },
  { img: IMG.Dumpling, label: 'Dumplings' },
  { img: IMG.Pudding, label: 'Pudding' },
];

// The latest round, broken down per food: players down (leader first), foods across, then round and grand totals.
// "-" = no cards of that food. Pudding shows cards taken this round, or the ±6 points once the game is over.
export function Scoreboard({ names, rounds, final }: { names: string[]; rounds: Tally[][]; final: boolean }) {
  const { perRound, puddingCount, pudding, total, winners } = gameResult(rounds, final);
  const last = rounds.length - 1;
  const tallies = rounds[last];
  const maki = makiPoints(tallies.map(t => t.maki));
  const best = Math.max(...total);
  const crowned = (p: number) => (final ? winners.includes(p) : total[p] === best && best > 0);
  const order = names.map((_, p) => p).sort((a, b) => total[b] - total[a]);

  const cells = (p: number) => {
    const t = tallies[p];
    const b = breakdown(t);
    const nigiriTaken = t.egg + t.salmon + t.squid + t.eggW + t.salmonW + t.squidW > 0;
    return [
      nigiriTaken ? b.nigiri : null,
      t.maki ? maki[p] : null,
      t.tempura ? b.tempura : null,
      t.sashimi ? b.sashimi : null,
      t.dumpling ? b.dumpling : null,
      final ? (puddingCount[p] || pudding[p] ? (pudding[p] > 0 ? `+${pudding[p]}` : pudding[p]) : null) : t.pudding || null,
    ];
  };

  return (
    <div
      className="w-full rounded-3xl overflow-hidden text-left"
      style={{ background: '#EDE1C6', border: '4px solid #412009', boxShadow: '0 6px 0 #412009', color: '#412009' }}
    >
      <div className="py-1.5 text-center text-lg font-bold" style={{ background: '#E5BE38', borderBottom: '3px solid #412009' }}>
        {final ? 'Final scores' : `Round ${last + 1} scores`}
      </div>

      <div className="p-2">
        <div className="grid items-center gap-x-1 gap-y-1.5" style={{ gridTemplateColumns: 'minmax(0,1fr) repeat(6, 26px) 38px 38px' }}>
          {/* Header */}
          <div />
          {COLS.map(c => (
            <img key={c.label} src={c.img} alt={c.label} title={c.label} className="w-[26px] h-[26px] object-contain" />
          ))}
          <div className="text-[9px] font-bold uppercase leading-none text-center">Round</div>
          <div className="text-[9px] font-bold uppercase leading-none text-center">Grand</div>

          {order.map(p => (
            <Row key={p} name={names[p]} crown={crowned(p)} cells={cells(p)} round={perRound[last][p]} grand={total[p]} />
          ))}
        </div>
        <p className="mt-2 text-[10px] font-semibold text-center opacity-70">
          {final ? 'Pudding: +6 most, −6 fewest (whole game)' : 'Pudding: cards this round, scored at game end'}
        </p>
      </div>
    </div>
  );
}

function Row({ name, crown, cells, round, grand }: {
  name: string; crown: boolean; cells: (number | string | null)[]; round: number; grand: number;
}) {
  const box = 'h-8 rounded-lg flex items-center justify-center font-bold';
  return (
    <>
      <div className="h-8 px-2 rounded-lg flex items-center gap-1 font-bold text-sm min-w-0" style={{ background: crown ? '#E5BE38' : '#fff' }}>
        {crown && <span aria-label="leader">👑</span>}
        <span className="truncate">{name}</span>
      </div>
      {cells.map((v, i) => (
        <div key={i} className="text-center text-sm font-bold" style={{ opacity: v === null ? 0.45 : 1 }}>
          {v ?? '-'}
        </div>
      ))}
      <div className={box} style={{ background: '#fff', border: '2px solid #412009' }}>{round}</div>
      <div className={box} style={{ background: '#412009', color: '#fff' }}>{grand}</div>
    </>
  );
}
