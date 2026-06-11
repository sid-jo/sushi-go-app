import { useState, useCallback, useEffect } from 'react';
import { Setup } from './components/Setup';
import { TimerRing } from './components/TimerRing';
import { Controls } from './components/Controls';
import { PassIndicator } from './components/PassIndicator';
import { ConveyorBelt } from './components/ConveyorBelt';
import { useTimer } from './hooks/useTimer';
import { useBellSound } from './hooks/useBellSound';
import { cardsPerPlayer } from './assets/theme';
import { CARDS, pudding } from './assets/cards';

type Phase = 'setup' | 'playing' | 'roundEnd' | 'gameOver';

interface GameConfig {
  players: number;
  rounds: number;
  intervalSec: number;
}

// ─── Playing Screen ──────────────────────────────────────────────────────────

function PlayingScreen({
  config,
  currentRound,
  onRoundComplete,
  onReset,
}: {
  config: GameConfig;
  currentRound: number;
  onRoundComplete: () => void;
  onReset: () => void;
}) {
  const totalBells = cardsPerPlayer[config.players];
  const intervalMs = config.intervalSec * 1000;
  const ring = useBellSound();
  const [passFlash, setPassFlash] = useState(0);

  const handleBell = useCallback(() => {
    ring();
    setPassFlash(n => n + 1);
  }, [ring]);

  const { remaining, isRunning, bellsRung, start, pause, reset } = useTimer({
    intervalMs,
    totalBells,
    onBell: handleBell,
    onComplete: onRoundComplete,
  });

  const handleReset = useCallback(() => {
    reset();
    onReset();
  }, [reset, onReset]);

  return (
    <div className="w-full max-w-md mx-auto px-5 py-6 flex flex-col gap-5 relative z-10">
      <PassIndicator triggerCount={passFlash} />

      {/* Round chip */}
      <div className="text-center">
        <span className="sushi-chip text-sm">
          🍱 Round {currentRound} of {config.rounds}
        </span>
      </div>

      {/* Timer plate */}
      <div
        className="rounded-3xl p-6 flex flex-col items-center gap-5"
        style={{
          background: '#EDE1C6',
          border: '4px solid #412009',
          boxShadow: '0 6px 0 #412009, 0 10px 24px rgba(0,0,0,0.25)',
        }}
      >
        <TimerRing
          remaining={remaining}
          total={intervalMs}
          isRunning={isRunning}
          bellsRung={bellsRung}
          totalBells={totalBells}
        />
        <Controls
          isRunning={isRunning}
          onStart={start}
          onPause={pause}
          onReset={handleReset}
        />
      </div>

      {/* Up-next preview cards */}
      <div className="flex justify-center items-end gap-1">
        <span className="text-xs font-bold uppercase tracking-widest mr-2" style={{ color: '#412009' }}>
          up next →
        </span>
        {[1, 2, 3].map(offset => {
          const c = CARDS[(bellsRung + offset) % CARDS.length];
          return (
            <img
              key={offset}
              src={c.img}
              alt={c.name}
              className="rounded-md"
              style={{
                width: 28,
                height: 38,
                objectFit: 'cover',
                border: '2px solid #fff',
                boxShadow: '0 2px 4px rgba(0,0,0,0.25)',
                opacity: 1 - offset * 0.2,
              }}
            />
          );
        })}
      </div>
    </div>
  );
}

// ─── Round End Screen ─────────────────────────────────────────────────────────

function RoundEndScreen({
  round,
  totalRounds,
  onNextRound,
  onGameOver,
}: {
  round: number;
  totalRounds: number;
  onNextRound: () => void;
  onGameOver: () => void;
}) {
  const isLastRound = round >= totalRounds;
  // Show a fanned hand of 5 random cards
  const hand = Array.from({ length: 5 }, (_, i) => CARDS[(i * 3 + round) % CARDS.length]);

  return (
    <div className="w-full max-w-md mx-auto px-5 py-12 flex flex-col items-center gap-7 text-center relative z-10">
      <div className="stamp-in inline-block">
        <div
          className="px-6 py-3 rounded-2xl text-3xl font-bold"
          style={{
            background: '#E5BE38',
            color: '#412009',
            border: '4px solid #412009',
            boxShadow: '0 5px 0 #412009',
            transform: 'rotate(-6deg)',
          }}
        >
          ROUND {round} COMPLETE!
        </div>
      </div>

      {/* Fanned hand */}
      <div className="relative h-44 w-full flex items-end justify-center">
        {hand.map((c, i) => {
          const offset = i - 2;
          return (
            <img
              key={i}
              src={c.img}
              alt={c.name}
              className="absolute bottom-0"
              style={{
                width: 88,
                height: 118,
                objectFit: 'cover',
                borderRadius: 10,
                border: '3px solid #fff',
                boxShadow: '0 8px 16px rgba(0,0,0,0.3)',
                transform: `translateX(${offset * 50}px) rotate(${offset * 10}deg) translateY(${Math.abs(offset) * 8}px)`,
                zIndex: 10 - Math.abs(offset),
              }}
            />
          );
        })}
      </div>

      <p className="text-base font-semibold" style={{ color: '#412009' }}>
        {isLastRound
          ? 'Final scores time — count those puddings! 🍮'
          : 'Score your cards, deal the next round.'}
      </p>

      <button
        onClick={isLastRound ? onGameOver : onNextRound}
        className="w-full py-4 rounded-3xl text-xl font-bold active:translate-y-1 active:shadow-none transition-all"
        style={{
          background: isLastRound ? '#412009' : '#3CBBB1',
          color: '#fff',
          border: '4px solid #412009',
          boxShadow: '0 6px 0 #412009, 0 8px 18px rgba(0,0,0,0.25)',
        }}
      >
        {isLastRound ? 'See Final Scores 🎌' : `Start Round ${round + 1} →`}
      </button>
    </div>
  );
}

// ─── Game Over Screen ─────────────────────────────────────────────────────────

function GameOverScreen({ onPlayAgain }: { onPlayAgain: () => void }) {
  return (
    <div className="w-full max-w-md mx-auto px-5 py-12 flex flex-col items-center gap-6 text-center relative z-10">
      <div className="spin-slow">
        <img
          src={pudding}
          alt="pudding"
          style={{
            width: 140,
            height: 188,
            objectFit: 'cover',
            borderRadius: 14,
            border: '4px solid #fff',
            boxShadow: '0 12px 30px rgba(0,0,0,0.35)',
          }}
        />
      </div>

      <h2 className="sushi-logo text-5xl m-0">ITADAKIMASU!</h2>
      <p className="text-lg font-semibold" style={{ color: '#920502' }}>
        Thanks for playing Sushi Go!
      </p>
      <p className="text-sm font-medium" style={{ color: '#412009' }}>
        Count your puddings — highest score wins! 🍮
      </p>

      <button
        onClick={onPlayAgain}
        className="w-full py-4 rounded-3xl text-xl font-bold active:translate-y-1 active:shadow-none transition-all"
        style={{
          background: '#CC1529',
          color: '#fff',
          border: '4px solid #412009',
          boxShadow: '0 6px 0 #412009, 0 8px 18px rgba(0,0,0,0.25)',
        }}
      >
        Play Again 🛎️
      </button>
    </div>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [phase, setPhase] = useState<Phase>('setup');
  const [config, setConfig] = useState<GameConfig>({ players: 4, rounds: 3, intervalSec: 6 });
  const [currentRound, setCurrentRound] = useState(1);

  const handleStart = useCallback((players: number, rounds: number, intervalSec: number) => {
    setConfig({ players, rounds, intervalSec });
    setCurrentRound(1);
    setPhase('playing');
  }, []);

  const handleRoundComplete = useCallback(() => setPhase('roundEnd'), []);
  const handleNextRound = useCallback(() => {
    setCurrentRound(r => r + 1);
    setPhase('playing');
  }, []);
  const handleGameOver = useCallback(() => setPhase('gameOver'), []);
  const handlePlayAgain = useCallback(() => {
    setCurrentRound(1);
    setPhase('setup');
  }, []);

  useEffect(() => {
    document.title = 'Sushi Go! Timer 🍣';
  }, []);

  return (
    <div className="w-full min-h-dvh flex flex-col">
      {/* Top revolving belt */}
      <ConveyorBelt speed={40} cardSize={72} />

      <main className="flex-1 flex flex-col items-center justify-start py-6">
        {phase === 'setup' && <Setup onStart={handleStart} />}

        {phase === 'playing' && (
          <PlayingScreen
            key={currentRound}
            config={config}
            currentRound={currentRound}
            onRoundComplete={handleRoundComplete}
            onReset={() => {}}
          />
        )}

        {phase === 'roundEnd' && (
          <RoundEndScreen
            round={currentRound}
            totalRounds={config.rounds}
            onNextRound={handleNextRound}
            onGameOver={handleGameOver}
          />
        )}

        {phase === 'gameOver' && <GameOverScreen onPlayAgain={handlePlayAgain} />}
      </main>

      {/* Bottom revolving belt (reverse) */}
      <ConveyorBelt speed={55} cardSize={64} reverse />
    </div>
  );
}
