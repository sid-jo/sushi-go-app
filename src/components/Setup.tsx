import { useState } from 'react';
import { cardsPerPlayer, SPEEDS, type Speed } from '../constants/rules';

interface SetupProps {
  onStart: (players: number, rounds: number, speed: Speed, names: string[]) => void;
}

export function Setup({ onStart }: SetupProps) {
  const [players, setPlayers] = useState(4);
  const [rounds, setRounds] = useState(3);
  const [speed, setSpeed] = useState<Speed>('normal');
  const [names, setNames] = useState(['', '', '', '', '']);

  const cards = cardsPerPlayer[players];
  const passes = cards - 1;

  return (
    <div className="w-full max-w-md mx-auto px-5 py-6 flex flex-col gap-6 relative z-10">
      {/* Hero — Sushi Go logo */}
      <div className="text-center pt-2">
        <h1 className="sushi-logo text-5xl m-0">SUSHI GO!</h1>
        <p className="mt-2 font-bold tracking-widest text-sm uppercase" style={{ color: '#EDE1C6' }}>
          ★ Interval Timer ★
        </p>
      </div>

      {/* Card panel — looks like a sushi box */}
      <div
        className="rounded-3xl p-5 flex flex-col gap-5 relative"
        style={{
          background: '#EDE1C6',
          border: '4px solid #412009',
          boxShadow: '0 6px 0 #412009, 0 10px 24px rgba(0,0,0,0.25)',
        }}
      >
        {/* Players */}
        <section>
          <label className="block text-xs font-bold uppercase tracking-widest mb-2" style={{ color: '#412009' }}>
            🥢 Players
          </label>
          <div className="flex gap-2">
            {[2, 3, 4, 5].map(n => (
              <button
                key={n}
                onClick={() => setPlayers(n)}
                className="flex-1 py-3 rounded-2xl text-lg font-bold transition-all duration-150 active:scale-95"
                style={{
                  background: players === n ? '#CC1529' : '#fff',
                  color: players === n ? '#fff' : '#412009',
                  border: '3px solid #412009',
                  boxShadow: players === n ? '0 3px 0 #412009' : '0 2px 0 #412009',
                  transform: players === n ? 'translateY(-2px)' : 'none',
                }}
              >
                {n}
              </button>
            ))}
          </div>
          <p className="text-xs font-semibold mt-2 text-center" style={{ color: '#920502' }}>
            {cards} cards each · {passes} passes per round
          </p>
          {/* Optional names for the scoreboard */}
          <div className="grid gap-1.5 mt-3" style={{ gridTemplateColumns: `repeat(${players}, 1fr)` }}>
            {names.slice(0, players).map((n, i) => (
              <input
                key={i}
                value={n}
                maxLength={10}
                placeholder={`P${i + 1}`}
                aria-label={`Player ${i + 1} name`}
                onChange={e => setNames(ns => ns.map((x, j) => (j === i ? e.target.value : x)))}
                className="min-w-0 py-1.5 px-1 rounded-xl text-sm font-bold text-center outline-none"
                style={{ background: '#fff', color: '#412009', border: '2px solid #412009' }}
              />
            ))}
          </div>
        </section>

        {/* Rounds */}
        <section>
          <label className="block text-xs font-bold uppercase tracking-widest mb-2" style={{ color: '#412009' }}>
            🍱 Rounds
          </label>
          <div className="flex gap-2">
            {[1, 2, 3].map(n => (
              <button
                key={n}
                onClick={() => setRounds(n)}
                className="flex-1 py-3 rounded-2xl text-lg font-bold transition-all duration-150 active:scale-95"
                style={{
                  background: rounds === n ? '#3CBBB1' : '#fff',
                  color: rounds === n ? '#fff' : '#412009',
                  border: '3px solid #412009',
                  boxShadow: rounds === n ? '0 3px 0 #412009' : '0 2px 0 #412009',
                  transform: rounds === n ? 'translateY(-2px)' : 'none',
                }}
              >
                {n}
              </button>
            ))}
          </div>
        </section>

        {/* Speed — exact seconds are intentionally hidden */}
        <section>
          <label className="block text-xs font-bold uppercase tracking-widest mb-2" style={{ color: '#412009' }}>
            🛎️ Speed
          </label>
          <div className="grid grid-cols-2 gap-2">
            {(Object.keys(SPEEDS) as Speed[]).map(k => (
              <button
                key={k}
                onClick={() => setSpeed(k)}
                className="py-3 rounded-2xl text-lg font-bold transition-all duration-150 active:scale-95"
                style={{
                  background: speed === k ? '#E5BE38' : '#fff',
                  color: '#412009',
                  border: '3px solid #412009',
                  boxShadow: speed === k ? '0 3px 0 #412009' : '0 2px 0 #412009',
                  transform: speed === k ? 'translateY(-2px)' : 'none',
                }}
              >
                {SPEEDS[k].emoji} {SPEEDS[k].label}
              </button>
            ))}
          </div>
        </section>
      </div>

      {/* Start button */}
      <button
        onClick={() => onStart(players, rounds, speed, names.slice(0, players).map((n, i) => n.trim() || `P${i + 1}`))}
        className="w-full py-4 rounded-3xl text-2xl font-bold transition-all duration-150 active:translate-y-1 active:shadow-none"
        style={{
          background: '#CC1529',
          color: '#fff',
          border: '4px solid #412009',
          boxShadow: '0 6px 0 #412009, 0 8px 18px rgba(0,0,0,0.25)',
          letterSpacing: '0.05em',
        }}
      >
        START THE BELT
      </button>

    </div>
  );
}
