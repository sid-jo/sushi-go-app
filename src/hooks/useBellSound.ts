import { useRef, useCallback, useEffect } from 'react';

const BELL_URL = '/audio/bell.mp3';
const BELL_DURATION_SEC = 3;

// Plays the first 3 seconds of a reception-bell sample.
export function useBellSound() {
  const ctxRef = useRef<AudioContext | null>(null);
  const bufRef = useRef<AudioBuffer | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(BELL_URL);
        const arr = await res.arrayBuffer();
        if (!ctxRef.current) ctxRef.current = new AudioContext();
        const buf = await ctxRef.current.decodeAudioData(arr);
        if (!cancelled) bufRef.current = buf;
      } catch (e) {
        console.error('Bell sound failed to load', e);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  return useCallback(() => {
    const ctx = ctxRef.current;
    const buf = bufRef.current;
    if (!ctx || !buf) return;
    if (ctx.state === 'suspended') ctx.resume();
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const gain = ctx.createGain();
    gain.gain.value = 0.9;
    src.connect(gain).connect(ctx.destination);
    const duration = Math.min(BELL_DURATION_SEC, buf.duration);
    src.start(0, 0, duration);
  }, []);
}
