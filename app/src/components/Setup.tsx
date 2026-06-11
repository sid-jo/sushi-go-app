import { useState, useEffect } from 'react';
import { cardsPerPlayer } from '../assets/theme';
import { CARDS, nigiri, maki, sashimi } from '../assets/cards';

interface SetupProps {
  onStart: (players: number, rounds: number, intervalSec: number) => void;
}

const HERO_CARDS = [nigiri, maki, sashimi];

export function Setup({ onStart }: SetupProps) {
  const [players, setPlayers] = useState(4);
  const [rounds, setRounds] = useState(3);
  const [interval, setInterval] = useState(6);

  const cards = cardsPerPlayer[players];

  useEffect(() => {
    const pct = ((interval - 1) / 9) * 100;
    document.documentElement.style.setProperty('--pct', `${pct}%`);
  }, [interval]);

  return (
    <div className="w-full max-w-md mx-auto px-5 py-6 flex flex-col gap-6 relative z-10">
      {/* Hero — fanned out cards + Sushi Go logo */}
      <div className="text-center pt-2">
        <div className="relative h-32 flex items-end justify-center mb-3">
          {HERO_CARDS.map((src, i) => {
            const offset = i - 1; // -1, 0, 1
            return (
              <img
                key={i}
                src={src}
                alt=""
                className="absolute bottom-0 wobble"
                style={{
                  width: 84,
                  height: 112,
                  objectFit: 'cover',
                  borderRadius: 10,
                  border: '3px solid #fff',
                  boxShadow: '0 8px 18px rgba(0,0,0,0.3)',
                  transform: `translateX(${offset * 64}px) rotate(${offset * 12}deg)`,
                  zIndex: 10 - Math.abs(offset),
                  animationDelay: `${i * 0.2}s`,
                }}
              />
            );
          })}
        </div>

        <h1 className="sushi-logo text-5xl m-0">SUSHI GO!</h1>
        <p className="mt-2 font-bold tracking-widest text-sm uppercase" style={{ color: '#920502' }}>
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
            {cards} cards each · {cards} passes per round
          </p>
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

        {/* Interval */}
        <section>
          <div className="flex justify-between items-baseline mb-2">
            <label className="text-xs font-bold uppercase tracking-widest" style={{ color: '#412009' }}>
              🛎️ Seconds per pass
            </label>
            <span
              className="text-2xl font-bold px-3 py-0.5 rounded-full"
              style={{
                color: '#fff',
                background: '#CC1529',
                border: '2px solid #412009',
              }}
            >
              {interval}s
            </span>
          </div>
          <input
            type="range"
            min={1}
            max={10}
            step={1}
            value={interval}
            onChange={e => setInterval(Number(e.target.value))}
            className="sushi-slider"
          />
          <div className="flex justify-between text-xs font-bold mt-1 px-1" style={{ color: '#412009' }}>
            <span>fast 🏃</span>
            <span>chill 🍵</span>
          </div>
        </section>

        {/* Summary */}
        <div
          className="text-center text-sm font-semibold rounded-2xl px-4 py-2"
          style={{
            background: '#fff',
            border: '2px dashed #412009',
            color: '#412009',
          }}
        >
          {rounds} round{rounds > 1 ? 's' : ''} · {cards} passes · {interval}s ={' '}
          <span style={{ color: '#CC1529' }} className="font-bold">
            ~{Math.round((rounds * cards * interval) / 60)} min
          </span>
        </div>
      </div>

      {/* Start button */}
      <button
        onClick={() => onStart(players, rounds, interval)}
        className="w-full py-4 rounded-3xl text-2xl font-bold transition-all duration-150 active:translate-y-1 active:shadow-none"
        style={{
          background: '#CC1529',
          color: '#fff',
          border: '4px solid #412009',
          boxShadow: '0 6px 0 #412009, 0 8px 18px rgba(0,0,0,0.25)',
          letterSpacing: '0.05em',
        }}
      >
        START THE BELT 🛎️
      </button>

      {/* Mini deck preview */}
      <div className="flex justify-center gap-1 mt-1 flex-wrap">
        {CARDS.map(c => (
          <span
            key={c.name}
            className="text-xs px-2 py-0.5 rounded-full font-semibold"
            style={{ background: c.accent, color: '#412009', border: '1.5px solid #412009' }}
          >
            {c.name}
          </span>
        ))}
      </div>
    </div>
  );
}
