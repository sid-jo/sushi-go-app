// One AudioContext for the whole app. Safari caps how many can be open and only
// starts/resumes one inside a user gesture, so we never create one per round.
const BELL_URL = '/audio/bell.mp3';
const BELL_DURATION_SEC = 3;

let ctx: AudioContext | null = null;
let buf: AudioBuffer | null = null;
let loading: Promise<void> | null = null;

// Call from a click/tap handler (Start, Play). Creates or resumes the context
// and kicks off the one-time load of the bell sample.
export function unlockAudio() {
  ctx ??= new AudioContext();
  if (ctx.state !== 'running') void ctx.resume();
  const c = ctx;
  loading ??= fetch(BELL_URL)
    .then(r => r.arrayBuffer())
    .then(a => c.decodeAudioData(a))
    .then(b => { buf = b; })
    .catch(e => {
      loading = null; // retry on next tap
      console.error('Bell sound failed to load', e);
    });
}

export function ringBell() {
  if (!ctx) return;
  if (ctx.state !== 'running') void ctx.resume();
  if (buf) {
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const gain = ctx.createGain();
    gain.gain.value = 0.9;
    src.connect(gain).connect(ctx.destination);
    src.start(0, 0, Math.min(BELL_DURATION_SEC, buf.duration));
  } else {
    synthBell(ctx);
  }
}

// Fallback when the mp3 isn't loaded yet (or failed): synthesized "ding".
function synthBell(c: AudioContext) {
  const now = c.currentTime;
  const tone = (type: OscillatorType, from: number, to: number | null, vol: number, len: number) => {
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(from, now);
    if (to) osc.frequency.exponentialRampToValueAtTime(to, now + len / 2);
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + len);
    osc.connect(gain).connect(c.destination);
    osc.start(now);
    osc.stop(now + len);
  };
  tone('sine', 1318, 880, 0.7, 0.7);    // body
  tone('sine', 2637, null, 0.25, 0.35); // shimmer
  tone('triangle', 3500, null, 0.15, 0.08); // attack click
}
