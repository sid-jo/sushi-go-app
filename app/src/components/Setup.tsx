import { useState, useEffect } from 'react';
import { cardsPerPlayer } from '../assets/theme';

interface SetupProps {
  onStart: (players: number, rounds: number, intervalSec: number) => void;
}

export function Setup({ onStart }: SetupProps) {
  const [players, setPlayers] = useState(4);
  const [rounds, setRounds] = useState(3);
  const [interval, setInterval] = useState(6);

  const cards = cardsPerPlayer[players];

  // Update slider gradient
  useEffect(() => {
    const pct = ((interval - 1) / 9) * 100;
    document.documentElement.style.setProperty('--pct', `${pct}%`);
  }, [interval]);

  return (
    <div className="w-full max-w-md mx-auto px-5 py-8 flex flex-col gap-7">
      {/* Header */}
      <div className="text-center">
        <div className="text-6xl mb-2">🍣</div>
        <h1 className="text-4xl font-bold text-[#412009] leading-tight m-0">
          Sushi Go! Timer
        </h1>
        <p className="text-[#920502] text-lg font-medium mt-1">
          Pass the sushi!
        </p>
      </div>

      {/* Card */}
      <div className="bg-white/70 backdrop-blur-sm rounded-3xl shadow-lg p-6 flex flex-col gap-6 border border-white/50">

        {/* Players */}
        <section>
          <label className="block text-sm font-semibold text-[#412009] uppercase tracking-widest mb-3">
            Players
          </label>
          <div className="flex gap-2">
            {[2, 3, 4, 5].map(n => (
              <button
                key={n}
                onClick={() => setPlayers(n)}
                className={`flex-1 py-3 rounded-2xl text-lg font-bold transition-all duration-150 ${
                  players === n
                    ? 'bg-[#CC1529] text-white shadow-md scale-105'
                    : 'bg-[#EDE1C6] text-[#412009] hover:bg-[#FCD0C9]'
                }`}
              >
                {n}
              </button>
            ))}
          </div>
          <p className="text-[#920502] text-sm font-medium mt-2 text-center">
            {cards} cards per player · {cards} passes per round
          </p>
        </section>

        {/* Rounds */}
        <section>
          <label className="block text-sm font-semibold text-[#412009] uppercase tracking-widest mb-3">
            Rounds
          </label>
          <div className="flex gap-2">
            {[1, 2, 3].map(n => (
              <button
                key={n}
                onClick={() => setRounds(n)}
                className={`flex-1 py-3 rounded-2xl text-lg font-bold transition-all duration-150 ${
                  rounds === n
                    ? 'bg-[#3CBBB1] text-white shadow-md scale-105'
                    : 'bg-[#EDE1C6] text-[#412009] hover:bg-[#ADE1DF]'
                }`}
              >
                {n}
              </button>
            ))}
          </div>
        </section>

        {/* Interval */}
        <section>
          <div className="flex justify-between items-baseline mb-3">
            <label className="text-sm font-semibold text-[#412009] uppercase tracking-widest">
              Seconds per pass
            </label>
            <span className="text-3xl font-bold text-[#CC1529]">{interval}s</span>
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
          <div className="flex justify-between text-xs text-[#AE99A0] font-medium mt-1 px-1">
            <span>1s</span>
            <span>10s</span>
          </div>
        </section>
      </div>

      {/* Summary */}
      <div className="text-center text-[#412009] text-sm font-medium bg-[#FCD0C9]/60 rounded-2xl px-4 py-3">
        {rounds} round{rounds > 1 ? 's' : ''} × {cards} passes × {interval}s ={' '}
        <span className="font-bold text-[#CC1529]">
          ~{Math.round((rounds * cards * interval) / 60)} min game
        </span>
      </div>

      {/* Start */}
      <button
        onClick={() => onStart(players, rounds, interval)}
        className="w-full py-4 rounded-3xl bg-[#CC1529] text-white text-2xl font-bold shadow-lg hover:bg-[#920502] active:scale-95 transition-all duration-150"
      >
        Start Game 🎌
      </button>
    </div>
  );
}
