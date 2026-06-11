import { useState, useCallback, useEffect } from 'react';
import { Setup } from './components/Setup';
import { TimerRing } from './components/TimerRing';
import { Controls } from './components/Controls';
import { PassIndicator } from './components/PassIndicator';
import { useTimer } from './hooks/useTimer';
import { useBellSound } from './hooks/useBellSound';
import { cardsPerPlayer } from './assets/theme';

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
    <div className="w-full max-w-md mx-auto px-5 py-8 flex flex-col gap-6">
      {/* Pass flash */}
      <PassIndicator triggerCount={passFlash} />

      {/* Header */}
      <div className="text-center">
        <span className="inline-block bg-[#CC1529] text-white text-sm font-bold uppercase tracking-widest px-4 py-1.5 rounded-full shadow">
          Round {currentRound} of {config.rounds}
        </span>
      </div>

      {/* Timer card */}
      <div className="bg-white/70 backdrop-blur-sm rounded-3xl shadow-lg p-8 flex flex-col items-center gap-6 border border-white/50">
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

      {/* Progress dots */}
      <div className="flex justify-center gap-2 flex-wrap">
        {Array.from({ length: totalBells }).map((_, i) => (
          <div
            key={i}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              i < bellsRung
                ? 'bg-[#CC1529] scale-110'
                : i === bellsRung
                ? 'bg-[#3CBBB1] ring-2 ring-[#ADE1DF]'
                : 'bg-[#AE99A0]/40'
            }`}
          />
        ))}
      </div>

      {/* Hint */}
      {!isRunning && bellsRung === 0 && (
        <p className="text-center text-[#AE99A0] text-sm font-medium">
          Deal the cards, then tap ▶ to start!
        </p>
      )}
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

  return (
    <div className="w-full max-w-md mx-auto px-5 py-16 flex flex-col items-center gap-7 text-center">
      <div className="text-7xl animate-bounce">🎉</div>
      <div>
        <h2 className="text-3xl font-bold text-[#412009] m-0">Round {round} Complete!</h2>
        <p className="text-[#920502] font-medium mt-2">
          {isLastRound ? 'Time to count up the final scores!' : 'Score your cards, then deal for the next round.'}
        </p>
      </div>

      {/* Decorative sushi row */}
      <div className="flex gap-3 text-3xl">
        {['🍣', '🍱', '🥢', '🍱', '🍣'].map((e, i) => (
          <span key={i}>{e}</span>
        ))}
      </div>

      <button
        onClick={isLastRound ? onGameOver : onNextRound}
        className="w-full py-4 rounded-3xl text-white text-xl font-bold shadow-lg transition-all duration-150 active:scale-95 bg-[#CC1529] hover:bg-[#920502]"
      >
        {isLastRound ? 'See Final Scores 🎌' : `Start Round ${round + 1} →`}
      </button>
    </div>
  );
}

// ─── Game Over Screen ─────────────────────────────────────────────────────────

function GameOverScreen({ onPlayAgain }: { onPlayAgain: () => void }) {
  return (
    <div className="w-full max-w-md mx-auto px-5 py-16 flex flex-col items-center gap-7 text-center">
      <div className="text-7xl">🎌</div>
      <div>
        <h2 className="text-4xl font-bold text-[#412009] m-0">Game Over!</h2>
        <p className="text-[#920502] text-lg font-medium mt-3">
          Thanks for playing Sushi Go!
        </p>
        <p className="text-[#412009]/70 text-sm mt-2">
          Count your puddings — highest score wins!
        </p>
      </div>

      <div className="text-5xl">🍮 🍣 🍱</div>

      <button
        onClick={onPlayAgain}
        className="w-full py-4 rounded-3xl bg-[#3CBBB1] text-white text-xl font-bold shadow-lg hover:bg-[#2a9990] active:scale-95 transition-all duration-150"
      >
        Play Again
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

  const handleRoundComplete = useCallback(() => {
    setPhase('roundEnd');
  }, []);

  const handleNextRound = useCallback(() => {
    setCurrentRound(r => r + 1);
    setPhase('playing');
  }, []);

  const handleGameOver = useCallback(() => {
    setPhase('gameOver');
  }, []);

  const handlePlayAgain = useCallback(() => {
    setCurrentRound(1);
    setPhase('setup');
  }, []);

  // Update page title
  useEffect(() => {
    document.title = 'Sushi Go! Timer 🍣';
  }, []);

  return (
    <div className="w-full min-h-dvh flex flex-col items-center justify-start pt-4 pb-12">
      {phase === 'setup' && (
        <Setup onStart={handleStart} />
      )}

      {phase === 'playing' && (
        // key forces a full remount (and timer reset) on each new round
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

      {phase === 'gameOver' && (
        <GameOverScreen onPlayAgain={handlePlayAgain} />
      )}
    </div>
  );
}
