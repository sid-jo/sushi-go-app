import { useState } from 'react';
import { SPEEDS, type Speed } from '../constants/rules';

interface SetupProps {
  onStart: (players: number, speed: Speed, names: string[]) => void;
}

const SPEED_KEYS = Object.keys(SPEEDS) as Speed[];
const THUMB = 34; // px, keep in sync with .speed-slider thumb in index.css
// Center of notch i along the slider (the thumb's center travels THUMB/2 … 100% − THUMB/2)
const notch = (i: number) => `calc(${THUMB / 2}px + ${i / (SPEED_KEYS.length - 1)} * (100% - ${THUMB}px))`;

export function Setup({ onStart }: SetupProps) {
  const [players, setPlayers] = useState(4);
  const [speed, setSpeed] = useState<Speed>('normal');
  const [names, setNames] = useState(['', '', '', '', '']);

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
          {/* Optional names for the scoreboard: one row per player */}
          <div className="flex flex-col gap-2 mt-3">
            {names.slice(0, players).map((n, i) => (
              <label key={i} className="flex items-center gap-2">
                <span
                  className="w-8 h-8 shrink-0 rounded-full flex items-center justify-center text-sm font-bold"
                  style={{ background: '#CC1529', color: '#fff', border: '2px solid #412009' }}
                >
                  {i + 1}
                </span>
                <input
                  value={n}
                  maxLength={12}
                  placeholder={`Player ${i + 1}`}
                  aria-label={`Player ${i + 1} name`}
                  onChange={e => setNames(ns => ns.map((x, j) => (j === i ? e.target.value : x)))}
                  className="flex-1 min-w-0 py-2 px-3 rounded-xl text-base font-bold outline-none"
                  style={{ background: '#fff', color: '#412009', border: '2px solid #412009' }}
                />
              </label>
            ))}
          </div>
        </section>

        {/* Speed — exact seconds are intentionally hidden */}
        <section>
          <label className="block text-xs font-bold uppercase tracking-widest mb-2" style={{ color: '#412009' }}>
            🛎️ Speed
          </label>
          <div className="relative mx-1" style={{ height: THUMB }}>
            {/* Track with a notch per speed (the range input on top is transparent except its thumb) */}
            <div
              className="absolute top-1/2 -translate-y-1/2 h-3.5 rounded-full"
              style={{ left: THUMB / 2 - 10, right: THUMB / 2 - 10, background: '#fff', border: '3px solid #412009' }}
            />
            {SPEED_KEYS.map((k, i) => (
              <span
                key={k}
                className="absolute top-1/2 w-2 h-2 -translate-x-1/2 -translate-y-1/2 rounded-full"
                style={{ left: notch(i), background: '#412009' }}
              />
            ))}
            <input
              type="range"
              min={0}
              max={SPEED_KEYS.length - 1}
              step={1}
              value={SPEED_KEYS.indexOf(speed)}
              onChange={e => setSpeed(SPEED_KEYS[+e.target.value])}
              aria-label="Speed"
              aria-valuetext={SPEEDS[speed].label}
              className="speed-slider absolute inset-0 w-full"
            />
          </div>
          {/* Labels under the notches; tapping one also selects it */}
          <div className="relative mx-1 h-10 mt-1">
            {SPEED_KEYS.map((k, i) => (
              <button
                key={k}
                onClick={() => setSpeed(k)}
                className="absolute -translate-x-1/2 flex flex-col items-center leading-tight transition-all"
                style={{ left: notch(i), color: '#412009', opacity: speed === k ? 1 : 0.55, fontWeight: 700 }}
              >
                <span className="text-lg">{SPEEDS[k].emoji}</span>
                <span className={speed === k ? 'text-sm' : 'text-xs'}>{SPEEDS[k].label}</span>
              </button>
            ))}
          </div>
        </section>
      </div>

      {/* Start button */}
      <button
        onClick={() => onStart(players, speed, names.slice(0, players).map((n, i) => n.trim() || `P${i + 1}`))}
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
