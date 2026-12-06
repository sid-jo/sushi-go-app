import { useState, useCallback, useEffect, useRef } from 'react';
import { Setup } from './components/Setup';
import { TimerRing } from './components/TimerRing';
import { Controls } from './components/Controls';
import { PassIndicator } from './components/PassIndicator';
import { ConveyorBelt } from './components/ConveyorBelt';
import { WoodPanel } from './components/WoodPanel';
import { ScoreEntry } from './components/ScoreEntry';
import { Scoreboard } from './components/Scoreboard';
import type { Tally } from './scoring';
import { useTimer } from './hooks/useTimer';
import { unlockAudio, ringBell } from './bell';
import { buildSchedule, type Speed } from './constants/rules';
import { FOODS } from './assets/food';

type Phase = 'setup' | 'playing' | 'scoring' | 'roundEnd' | 'gameOver';

interface GameConfig {
  players: number;
  rounds: number;
  speed: Speed;
  names: string[];
}

// ─── Playing Screen ──────────────────────────────────────────────────────────

function PlayingScreen({
  config,
  currentRound,
  onRoundComplete,
  onQuit,
}: {
  config: GameConfig;
  currentRound: number;
  onRoundComplete: () => void;
  onQuit: () => void;
}) {
  const schedule = buildSchedule(config.players, config.speed);
  const [passFlash, setPassFlash] = useState(0);

  const handleBell = useCallback(() => {
    ringBell();
    setPassFlash(n => n + 1);
  }, []);

  // Hold the screen briefly after the last bell so its PASS! banner is seen
  // before the round-end screen replaces this one.
  const doneTimer = useRef(0);
  useEffect(() => () => clearTimeout(doneTimer.current), []);
  const handleComplete = useCallback(() => {
    doneTimer.current = window.setTimeout(onRoundComplete, 1000);
  }, [onRoundComplete]);

  const { remaining, total, totalBells, isRunning, bellsRung, start, pause, reset } = useTimer({
    schedule,
    onBell: handleBell,
    onComplete: handleComplete,
  });

  // Play tap is a user gesture — the only safe place for Safari to (re)start audio.
  const handlePlay = useCallback(() => {
    unlockAudio();
    start();
  }, [start]);

  const handleStop = useCallback(() => {
    reset();
    onQuit();
  }, [reset, onQuit]);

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
          total={total}
          isRunning={isRunning}
          bellsRung={bellsRung}
          totalBells={totalBells}
        />
        <Controls
          isRunning={isRunning}
          onStart={handlePlay}
          onPause={pause}
          onReset={handleStop}
        />
        <p className="text-[10px] font-bold uppercase tracking-widest" style={{ color: '#920502', opacity: 0.7 }}>
          ⏹ stop = quit to menu
        </p>
      </div>
    </div>
  );
}

// ─── Round End Screen ─────────────────────────────────────────────────────────

function RoundEndScreen({
  round,
  scoreboard,
  onNextRound,
}: {
  round: number;
  scoreboard?: React.ReactNode;
  onNextRound: () => void;
}) {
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

      {/* Shared plate of food */}
      <div
        className="relative"
        style={{
          width: 300,
          height: 300,
          borderRadius: '50%',
          background: 'radial-gradient(circle at 50% 45%, #fffdf6 0 62%, #f0e3c4 62% 88%, #d9c79e 88% 100%)',
          border: '6px solid #fff',
          boxShadow: '0 14px 30px rgba(0,0,0,0.3), inset 0 -8px 18px rgba(0,0,0,0.12)',
        }}
      >
          {FOODS.map((f, i) => {
            const angle = (i / FOODS.length) * Math.PI * 2 - Math.PI / 2;
            const radius = 98;
            const size = 86;
            const cx = 150 + Math.cos(angle) * radius - size / 2;
            const cy = 150 + Math.sin(angle) * radius - size / 2;
            const rot = ((i * 53) % 40) - 20;
            return (
              <img
                key={f.name}
                src={f.img}
                alt={f.name}
                className="absolute"
                style={{
                  left: cx,
                  top: cy,
                  width: size,
                  height: size,
                  objectFit: 'contain',
                  transform: `rotate(${rot}deg)`,
                  filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.25))',
                }}
              />
            );
          })}
      </div>

      {scoreboard ?? (
        <p className="text-base font-semibold" style={{ color: '#EDE1C6' }}>
          Score your cards, deal the next round.
        </p>
      )}

      <button
        onClick={onNextRound}
        className="w-full py-4 rounded-3xl text-xl font-bold active:translate-y-1 active:shadow-none transition-all"
        style={{
          background: '#3CBBB1',
          color: '#fff',
          border: '4px solid #412009',
          boxShadow: '0 6px 0 #412009, 0 8px 18px rgba(0,0,0,0.25)',
        }}
      >
        Start Round {round + 1} →
      </button>
    </div>
  );
}

// ─── Game Over Screen ─────────────────────────────────────────────────────────

function GameOverScreen({ scoreboard, onHome }: { scoreboard?: React.ReactNode; onHome: () => void }) {
  return (
    <div className="w-full max-w-md mx-auto px-5 py-12 flex flex-col items-center gap-8 text-center relative z-10">
      <h2 className="sushi-logo text-6xl m-0">GAME OVER!</h2>

      {scoreboard ?? (
        <p className="text-base font-semibold" style={{ color: '#EDE1C6' }}>
          Thanks for playing — tally those pudding points!
        </p>
      )}

      <button
        onClick={onHome}
        className="w-full py-4 rounded-3xl text-xl font-bold active:translate-y-1 active:shadow-none transition-all"
        style={{
          background: '#CC1529',
          color: '#fff',
          border: '4px solid #412009',
          boxShadow: '0 6px 0 #412009, 0 8px 18px rgba(0,0,0,0.25)',
        }}
      >
        Back to Home
      </button>
    </div>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [phase, setPhase] = useState<Phase>('setup');
  const [config, setConfig] = useState<GameConfig>({ players: 4, rounds: 3, speed: 'normal', names: [] });
  const [currentRound, setCurrentRound] = useState(1);
  // scores[r][p] = player p's cards in round r; scoring turns off for the game if skipped
  const [scores, setScores] = useState<Tally[][]>([]);
  const [scoring, setScoring] = useState(true);

  const handleStart = useCallback((players: number, rounds: number, speed: Speed, names: string[]) => {
    unlockAudio(); // Start tap: begin loading the bell so round 1's first bell isn't the fallback
    setConfig({ players, rounds, speed, names });
    setCurrentRound(1);
    setScores([]);
    setScoring(true);
    setPhase('playing');
  }, []);

  const lastRound = currentRound >= config.rounds;
  const handleRoundComplete = useCallback(() => {
    setPhase(scoring ? 'scoring' : lastRound ? 'gameOver' : 'roundEnd');
  }, [scoring, lastRound]);
  const handleScored = useCallback((tallies: Tally[]) => {
    setScores(s => [...s, tallies]);
    setPhase(lastRound ? 'gameOver' : 'roundEnd');
  }, [lastRound]);
  const handleSkipScoring = useCallback(() => {
    setScoring(false);
    setPhase(lastRound ? 'gameOver' : 'roundEnd');
  }, [lastRound]);
  const scoreboard = scoring && scores.length > 0
    ? <Scoreboard names={config.names} rounds={scores} final={phase === 'gameOver'} />
    : undefined;
  const handleNextRound = useCallback(() => {
    setCurrentRound(r => r + 1);
    setPhase('playing');
  }, []);
  const handleHome = useCallback(() => {
    setCurrentRound(1);
    setPhase('setup');
  }, []);

  useEffect(() => {
    document.title = 'Sushi Go! Timer 🍣';
  }, []);

  return (
    <div className="w-full min-h-dvh flex flex-col">
      {/* Top revolving belt — kaiten-zushi conveyor */}
      <ConveyorBelt speed={40} itemSize={84} />

      {/* Playfield framed by vertical bamboo/wood tin panels on left & right */}
      <div className="flex-1 flex w-full">
        <WoodPanel thickness={28} orientation="vertical" />

        <main className="flex-1 flex flex-col items-center justify-start py-6 min-w-0">
          {phase === 'setup' && <Setup onStart={handleStart} />}

          {phase === 'playing' && (
            <PlayingScreen
              key={currentRound}
              config={config}
              currentRound={currentRound}
              onRoundComplete={handleRoundComplete}
              onQuit={handleHome}
            />
          )}

          {phase === 'scoring' && (
            <ScoreEntry
              key={currentRound}
              round={currentRound}
              names={config.names}
              onDone={handleScored}
              onSkip={handleSkipScoring}
            />
          )}

          {phase === 'roundEnd' && (
            <RoundEndScreen
              round={currentRound}
              scoreboard={scoreboard}
              onNextRound={handleNextRound}
            />
          )}

          {phase === 'gameOver' && <GameOverScreen scoreboard={scoreboard} onHome={handleHome} />}
        </main>

        <WoodPanel thickness={28} orientation="vertical" />
      </div>
    </div>
  );
}

