import { useState, useRef, useCallback, useEffect } from 'react';

interface UseTimerOptions {
  intervalMs: number;
  totalBells: number;
  onBell: () => void;
  onComplete: () => void;
}

export function useTimer({ intervalMs, totalBells, onBell, onComplete }: UseTimerOptions) {
  const [remaining, setRemaining] = useState(intervalMs);
  const [isRunning, setIsRunning] = useState(false);
  const [bellsRung, setBellsRung] = useState(0);

  // All mutable loop state lives here to avoid stale closures
  const s = useRef({
    remaining: intervalMs,
    isRunning: false,
    bellsRung: 0,
    startTime: 0,
    intervalMs,
    totalBells,
  });

  s.current.intervalMs = intervalMs;
  s.current.totalBells = totalBells;

  const rafRef = useRef<number>(0);
  const onBellRef = useRef(onBell);
  const onCompleteRef = useRef(onComplete);
  onBellRef.current = onBell;
  onCompleteRef.current = onComplete;

  const loop = useCallback(() => {
    if (!s.current.isRunning) return;

    const now = performance.now();
    const elapsed = now - s.current.startTime;
    s.current.startTime = now;
    s.current.remaining -= elapsed;

    if (s.current.remaining <= 0) {
      s.current.bellsRung += 1;
      const br = s.current.bellsRung;
      setBellsRung(br);
      onBellRef.current();

      if (br >= s.current.totalBells) {
        // Round complete — stop and reset display
        s.current.isRunning = false;
        s.current.remaining = s.current.intervalMs;
        s.current.bellsRung = 0;
        setIsRunning(false);
        setRemaining(s.current.intervalMs);
        setBellsRung(0);
        onCompleteRef.current();
        return;
      }

      // Compensate for overshoot so timing stays accurate
      s.current.remaining = s.current.intervalMs + s.current.remaining;
    }

    setRemaining(s.current.remaining);
    rafRef.current = requestAnimationFrame(loop);
  }, []);

  const start = useCallback(() => {
    if (s.current.isRunning) return;
    s.current.isRunning = true;
    s.current.startTime = performance.now();
    setIsRunning(true);
    rafRef.current = requestAnimationFrame(loop);
  }, [loop]);

  const pause = useCallback(() => {
    s.current.isRunning = false;
    setIsRunning(false);
    cancelAnimationFrame(rafRef.current);
  }, []);

  const reset = useCallback(() => {
    s.current.isRunning = false;
    s.current.remaining = s.current.intervalMs;
    s.current.bellsRung = 0;
    setIsRunning(false);
    setRemaining(s.current.intervalMs);
    setBellsRung(0);
    cancelAnimationFrame(rafRef.current);
  }, []);

  // Cleanup on unmount
  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  return { remaining, isRunning, bellsRung, start, pause, reset };
}
