import { useRef, useCallback } from 'react';

// Counter-top service bell ("ding!") — synthesized via a short noise strike
// plus a stack of inharmonic partials with a long ringing decay, which is what
// gives real metal bells their shimmery, slightly detuned character.
export function useBellSound() {
  const ctxRef = useRef<AudioContext | null>(null);

  const ring = useCallback(() => {
    if (!ctxRef.current) {
      ctxRef.current = new AudioContext();
    }
    const ctx = ctxRef.current;
    const now = ctx.currentTime;

    // ── 1. Striker click: very short burst of filtered noise ────────────────
    const noiseDur = 0.04;
    const buf = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * noiseDur), ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      // exponential envelope on the noise itself
      data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buf;
    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = 'bandpass';
    noiseFilter.frequency.value = 4500;
    noiseFilter.Q.value = 1.2;
    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.6, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + noiseDur);
    noise.connect(noiseFilter).connect(noiseGain).connect(ctx.destination);
    noise.start(now);
    noise.stop(now + noiseDur);

    // ── 2. Bell body: inharmonic partials with long decay ──────────────────
    // Ratios approximate a small hemispherical bell; the slight detune of the
    // second partial gives the characteristic shimmering beat.
    const fundamental = 2100; // bright service-bell pitch
    const partials: Array<{ ratio: number; gain: number; decay: number }> = [
      { ratio: 1.0,   gain: 0.55, decay: 2.8 }, // main
      { ratio: 1.503, gain: 0.32, decay: 2.2 }, // detuned 5th-ish
      { ratio: 2.01,  gain: 0.22, decay: 1.6 }, // octave shimmer
      { ratio: 2.76,  gain: 0.14, decay: 1.2 }, // upper inharmonic
      { ratio: 4.21,  gain: 0.08, decay: 0.7 }, // high sparkle
    ];

    const master = ctx.createGain();
    master.gain.value = 0.55;
    master.connect(ctx.destination);

    for (const p of partials) {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = fundamental * p.ratio;
      const g = ctx.createGain();
      // fast attack, exponential ringing tail
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(p.gain, now + 0.005);
      g.gain.exponentialRampToValueAtTime(0.0001, now + p.decay);
      osc.connect(g).connect(master);
      osc.start(now);
      osc.stop(now + p.decay + 0.05);
    }
  }, []);

  return ring;
}
