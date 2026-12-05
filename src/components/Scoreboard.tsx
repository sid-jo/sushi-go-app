import { gameResult, type Tally } from '../scoring';

// Laid out like the paper scoresheet: players across, rounds down, pudding and total at the bottom.
export function Scoreboard({ names, rounds, final }: { names: string[]; rounds: Tally[][]; final: boolean }) {
  const { perRound, puddingCount, pudding, total, winners } = gameResult(rounds, final);
  const win = (p: number) => winners.includes(p);
  const cell = 'py-1.5 px-1 text-center';

  return (
    <div
      className="w-full rounded-3xl p-3"
      style={{ background: '#EDE1C6', border: '4px solid #412009', boxShadow: '0 6px 0 #412009', color: '#412009' }}
    >
      <table className="w-full table-fixed text-sm font-bold">
        <thead>
          <tr>
            <th className="w-16" />
            {names.map((n, p) => (
              <th key={p} className={`${cell} truncate`} style={win(p) ? { color: '#CC1529' } : undefined}>
                {win(p) && <div>👑</div>}
                {n}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {perRound.map((r, i) => (
            <tr key={i} style={{ borderTop: '2px solid #412009' }}>
              <td className="py-1.5 text-left text-xs uppercase">Round {i + 1}</td>
              {r.map((s, p) => <td key={p} className={cell}>{s}</td>)}
            </tr>
          ))}
          <tr style={{ borderTop: '2px solid #412009' }}>
            <td className="py-1.5 text-left text-xs uppercase">Pudding</td>
            {pudding.map((s, p) => (
              <td key={p} className={cell}>
                {final ? (s > 0 ? `+${s}` : s) : <span className="opacity-60">{puddingCount[p]} 🍮</span>}
              </td>
            ))}
          </tr>
          <tr style={{ borderTop: '3px solid #412009' }}>
            <td className="py-1.5 text-left text-xs uppercase">Total</td>
            {total.map((s, p) => (
              <td
                key={p}
                className={`${cell} text-lg rounded-lg`}
                style={win(p) ? { background: '#E5BE38' } : undefined}
              >
                {s}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}
