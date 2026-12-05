import { useState, useRef, useCallback, useEffect } from 'react';

interface UseTimerOptions {
  schedule: number[]; // countdown length (ms) before each bell
  onBell: () => void;
  onComplete: () => void;
}

export function useTimer({ schedule, onBell, onComplete }: UseTimerOptions) {
  const [remaining, setRemaining] = useState(schedule[0]);
  const [isRunning, setIsRunning] = useState(false);
  const [bellsRung, setBellsRung] = useState(0);

  // Loop state lives in a ref so the rAF callback never sees stale values.
  const s = useRef({ remaining: schedule[0], bellsRung: 0, last: 0, raf: 0 });
  const cb = useRef({ schedule, onBell, onComplete });
  useEffect(() => { cb.current = { schedule, onBell, onComplete }; });

  const start = useCallback(() => {
    const st = s.current;
    if (st.raf || st.bellsRung >= cb.current.schedule.length) return;
    st.last = performance.now();
    setIsRunning(true);

    const tick = () => {
      const now = performance.now();
      st.remaining -= now - st.last;
      st.last = now;

      if (st.remaining <= 0) {
        st.bellsRung += 1;
        setBellsRung(st.bellsRung);
        cb.current.onBell();
        const next = cb.current.schedule[st.bellsRung];
        if (next === undefined) {
          st.raf = 0;
          st.remaining = 0;
          setRemaining(0);
          setIsRunning(false);
          cb.current.onComplete();
          return;
        }
        st.remaining += next; // carry overshoot so timing stays accurate
      }

      setRemaining(st.remaining);
      st.raf = requestAnimationFrame(tick);
    };
    st.raf = requestAnimationFrame(tick);
  }, []);

  const pause = useCallback(() => {
    cancelAnimationFrame(s.current.raf);
    s.current.raf = 0;
    setIsRunning(false);
  }, []);

  const reset = useCallback(() => {
    pause();
    const first = cb.current.schedule[0];
    s.current.remaining = first;
    s.current.bellsRung = 0;
    setRemaining(first);
    setBellsRung(0);
  }, [pause]);

  useEffect(() => () => cancelAnimationFrame(s.current.raf), []);

  // Length of the countdown currently on screen (for the ring's fill).
  const total = schedule[Math.min(bellsRung, schedule.length - 1)];

  return { remaining, total, totalBells: schedule.length, isRunning, bellsRung, start, pause, reset };
}
