# Sushi Go! Interval Timer — Implementation Plan

## Overview

A themed interval timer web app for Sushi Go! that rings a restaurant service bell at user-defined intervals (1–10 seconds) to signal players to pass their hands. Replaces the GM announcing passes. Built as a single-page React app with inline audio generation — no backend needed.

---

## Tech Stack

| Layer | Choice | Why |
|-------|--------|-----|
| Framework | **React** (Vite + TypeScript) | Fast setup, simple SPA |
| Styling | **Tailwind CSS** | Utility-first, easy theming with custom colors |
| Audio | **Web Audio API** (raw) | Zero dependencies — synthesize a bell sound programmatically |
| Deployment | **Static files** (Vercel / Netlify / local) | No server needed |

**No additional libraries.** No state management lib, no animation lib, no sound lib. Keep it vanilla React + Web Audio API + Tailwind.

---

## Project Structure

```
sushi-go-timer/
├── public/
│   └── favicon.svg              # Sushi emoji or custom icon
├── src/
│   ├── assets/
│   │   └── theme.ts             # Hex codes + color tokens from your curated palette folder
│   ├── components/
│   │   ├── Timer.tsx             # Core countdown ring + logic
│   │   ├── IntervalPicker.tsx    # Slider/stepper for 1–10 seconds
│   │   ├── Controls.tsx          # Start / Pause / Reset buttons
│   │   └── PassIndicator.tsx     # Visual "PASS!" flash animation on bell ring
│   ├── hooks/
│   │   └── useBellSound.ts      # Web Audio API hook — synthesizes the bell hit
│   ├── App.tsx                   # Layout shell, composes everything
│   ├── index.css                 # Tailwind directives + custom theme vars
│   └── main.tsx                  # Vite entry
├── tailwind.config.ts            # Extend colors with Sushi Go palette
├── package.json
└── tsconfig.json
```

---

## Theming

### Palette integration

Look in the local `assets/` or `sushi-go-palette/` folder in the codebase for the curated hex codes. Map them into `tailwind.config.ts` as custom color tokens:

```ts
// tailwind.config.ts
export default {
  theme: {
    extend: {
      colors: {
        // POPULATE THESE from the curated palette folder
        'sushi-red':    '#E84855',   // placeholder — replace with actual
        'sushi-yellow': '#F9DC5C',
        'sushi-teal':   '#3CBBB1',
        'sushi-pink':   '#FCAEBB',
        'sushi-navy':   '#2B2D42',
        'sushi-cream':  '#FFF8F0',
      }
    }
  }
}
```

### Visual vibe

- **Background:** cream/off-white with subtle repeating sushi pattern (CSS only — use emoji or simple SVG shapes as `background-image`)
- **Cards/panels:** rounded-2xl, soft shadows, sushi-red or sushi-teal accents
- **Typography:** one playful rounded font from Google Fonts (e.g., `Nunito` or `Fredoka`) — import via `<link>` tag, no font library
- **The timer circle:** a thick SVG `<circle>` with `stroke-dashoffset` animation counting down, filled with the teal or pink accent color

---

## Component Specs

### `IntervalPicker.tsx`

- A horizontal slider (`<input type="range">`) from 1 to 10 seconds, step 1
- Large number display showing current value (e.g., "5s")
- Styled as a sushi conveyor belt track (rounded track, colored thumb)
- Disabled while timer is running

### `Timer.tsx`

- Circular SVG countdown ring (radius ~120px)
- `stroke-dasharray` / `stroke-dashoffset` driven by a `requestAnimationFrame` loop for smooth animation
- Displays remaining seconds (large, centered text inside the ring)
- When countdown hits 0:
  1. Fire the bell sound
  2. Trigger the pass indicator
  3. Auto-restart the countdown (continuous loop until paused)

### `Controls.tsx`

- Three buttons: **Start** (▶), **Pause** (⏸), **Reset** (⏹)
- Large, finger-friendly (min 48px tap target)
- Use sushi-red for start, sushi-navy for pause, muted for reset
- Disable interval picker on start; re-enable on reset

### `PassIndicator.tsx`

- Full-width banner that flashes **"🍣 PASS! 🍣"** for ~800ms on each bell ring
- CSS animation: scale up + fade in, then fade out
- Use `sushi-yellow` background with `sushi-navy` text
- Triggered via a boolean prop or a callback from Timer

---

## Audio: Synthesized Service Bell

### `useBellSound.ts`

Use the **Web Audio API** to synthesize a metallic bell ding — no audio files needed.

```ts
// Pseudocode for the hook
export function useBellSound() {
  const ctxRef = useRef<AudioContext | null>(null);

  const ring = useCallback(() => {
    // Lazy-init AudioContext (must happen after user gesture)
    if (!ctxRef.current) ctxRef.current = new AudioContext();
    const ctx = ctxRef.current;
    const now = ctx.currentTime;

    // Bell = high-frequency sine + quick exponential decay
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(1200, now);        // bell pitch
    osc.frequency.exponentialRampToValueAtTime(800, now + 0.3);

    gain.gain.setValueAtTime(0.8, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);

    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.6);

    // Optional: layer a second harmonic for richness
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(2400, now);
    gain2.gain.setValueAtTime(0.3, now);
    gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
    osc2.connect(gain2).connect(ctx.destination);
    osc2.start(now);
    osc2.stop(now + 0.4);
  }, []);

  return ring;
}
```

**Key detail:** The `AudioContext` must be created inside a user gesture handler (the Start button click). The hook lazily initializes it on first `ring()` call, which will be triggered after the user has already clicked Start.

---

## Timer Logic (in `Timer.tsx` or a `useTimer` hook)

```
State:
  - interval: number (1-10, from picker)
  - isRunning: boolean
  - remaining: number (ms, counts down from interval * 1000)

On Start:
  - Record startTime = performance.now()
  - Start rAF loop

rAF loop:
  - elapsed = performance.now() - startTime
  - remaining = (interval * 1000) - elapsed
  - If remaining <= 0:
      → ring()           // play bell
      → flash pass indicator
      → reset startTime = performance.now()  // auto-restart
  - Update SVG stroke-dashoffset = (remaining / (interval * 1000)) * circumference

On Pause:
  - Cancel rAF
  - Store remaining

On Reset:
  - Cancel rAF
  - Set remaining = interval * 1000
  - Clear pass indicator
```

Use `requestAnimationFrame` — not `setInterval` — for smooth ring animation and accurate timing.

---

## Responsive Layout

```
Mobile-first (single column):
┌─────────────────────┐
│ 🍣 Sushi Go! Timer │  ← header
├─────────────────────┤
│                     │
│    [ Timer Ring ]   │  ← SVG circle, centered
│                     │
├─────────────────────┤
│  ◄━━━━━●━━━━━━━► 5s │  ← interval slider
├─────────────────────┤
│  [▶] [⏸] [⏹]      │  ← controls
├─────────────────────┤
│   🍣 PASS! 🍣      │  ← flash banner (hidden until triggered)
└─────────────────────┘

Tablet+ (>640px):
- Timer ring gets larger
- Controls sit side-by-side below the ring
- Slider widens
- That's it — no complex grid needed
```

---

## Build Steps for Claude Code

Run these in order:

1. **Scaffold:** `npm create vite@latest sushi-go-timer -- --template react-ts`
2. **Install Tailwind:** `npm install -D tailwindcss @tailwindcss/vite` and configure
3. **Copy palette:** Read hex codes from the curated assets folder → populate `tailwind.config.ts` colors and `src/assets/theme.ts`
4. **Build components** in this order (each one testable in isolation):
   - `useBellSound.ts` → test with a button that calls `ring()`
   - `IntervalPicker.tsx` → renders slider, outputs value
   - `Timer.tsx` → rAF countdown loop + SVG ring
   - `Controls.tsx` → start/pause/reset wired to Timer state
   - `PassIndicator.tsx` → flash banner on ring event
5. **Compose in `App.tsx`** — lay out all components, wire state
6. **Theme pass:** apply Sushi Go colors, add Google Font, add background pattern, round corners, shadows
7. **Test on mobile viewport** in dev tools — adjust tap targets and sizing
8. **Build:** `npm run build` → static output in `dist/`

---

## What This Plan Deliberately Skips

- No sound file assets (synthesized via Web Audio API)
- No animation library (CSS keyframes + `stroke-dashoffset` are enough)
- No state management library (React `useState` + `useRef` + `useCallback`)
- No router (single page)
- No backend
- No PWA/service worker (add later if wanted)
- No multiplayer sync (each device runs its own timer; for group play, one device acts as the bell)