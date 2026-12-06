# sushi-go-app

Interval timer for the Sushi Go! card game. Vite + React 19 + TypeScript + Tailwind v4, static site deployed on Vercel (https://sushi-go-timer.vercel.app/). No backend.

**Add every change to the Changelog at the bottom of this file (date, what changed, and why). When a change adds, removes or alters a user-facing feature, update the Features section of README.md too.**

- `npm run dev` / `npm run build` / `npm run lint` / `npm run check` (assert checks in `checks/`, run with Node's type stripping, Node ≥ 22.6)
- GitHub: `sid-jo/sushi-go-app` (renamed from `sushi-go-reloaded`; old URLs redirect)

## Conventions / gotchas

- **Audio (Safari):** all sound goes through `src/bell.ts`, which holds ONE module-level `AudioContext`. Never create an `AudioContext` per component/round: Safari caps open contexts and only starts/resumes them inside a user gesture. Call `unlockAudio()` from tap handlers (Start game, Play); `ringBell()` is safe to call from the rAF loop. If the mp3 isn't decoded yet, a synthesized bell plays instead.
- `PlayingScreen` is remounted per round (`key={currentRound}`); anything that must survive across rounds lives above it or at module level.
- Food sprites are 256px WebP squares in `src/assets/food/`, made from the user's PNG art (same folder, untracked): crop to the sprite, drop specks (erode 3 → keep pieces ≥2% of the biggest → dilate 5), scale so every sprite shows the **same visible area** (largest area that still fits 240px), center, WebP q88. The dumpling PNG has no transparency, so it is cut out with an OpenCV GrabCut mask (top border = background; other borders background only where grey, so the red plate stays). SVG tracing (`image-to-svg` skill) was tried and dropped: it turns the painted shading into blotches at any K (see changelog). If that skill is used again on Windows: force its numpy fallback (`pipeline._ensure_nn_binary = lambda: False`, the compiled helper's stdout is corrupted), it needs the `flowing` skill, and never pass `smooth=` without ImageMagick installed (`convert` on PATH is Windows' disk tool).
- Colors are hard-coded hex in component styles. The palette is mirrored in `@theme` in `src/index.css`.

## Roadmap (agreed order)

1. Bell silent in Safari after first game: fix landed 2026-12-05, **pending a Safari check**
2. Bell rings n−1 times per round + speed presets: built 2026-12-05, **pending playtest** (then tune timings)
3. Built-in score keeping (per-player tap tiles, auto maki/pudding, final scoreboard): built 2026-12-05, **pending playtest + rulebook check**

## Plan: score keeping (built 2026-12-05; `src/scoring.ts`, `ScoreEntry.tsx`, `Scoreboard.tsx`)

Goal: quick, intuitive tallying with minimal mental math and minimal taps. Layout should follow the user's paper scoresheet (players across; rows Round 1–3, pudding ±6, Total).

- **Entry (after each round):** one player at a time, using the `FOODS` PNGs as tap tiles. Tap adds 1; a small − undoes it. Each player's round score updates live.
  - Tempura: count pairs → 5 each
  - Sashimi: count sets of 3 → 10 each
  - Dumplings: one-tap selector 0/1/2/3/4/5+ → 0/1/3/6/10/15
  - Nigiri: 6 tiles (egg 1, salmon 2, squid 3, and each on wasabi ×3), so no wasabi math
  - Maki: count roll icons; app computes 1st/2nd across players
  - Pudding: count cards; carried across rounds, ±6 applied at game end
  - Maki/pudding show as "pending" until every player is entered
- **Rules (original Sushi Go; user still to confirm against the rulebook):**
  - Maki: most = 6, second = 3. A tie for most splits 6 (rounded down) and awards no second; a tie for second splits 3.
  - Pudding: most +6, fewest −6, ties split (rounded down); no −6 in a 2-player game.
  - Winner tiebreak: most pudding.
  - Edge cases are unverified. Built as: everyone tied on pudding → nobody scores; no maki → no points; second place needs ≥1 maki.
- **End of game:** final round breakdown table (see changelog: reworked from the paper-sheet layout), winner crowned.
- **Code:** scoring logic as a pure module plus a runnable assert check in `checks/` focused on maki/pudding tie-splitting. New score component; round-end and game-over flow in `App.tsx`.
- **Open questions (built with the bracketed defaults; user hasn't confirmed):** player names (optional on setup, P1–P5 by default) [yes]; one person scores everyone vs passing the device [one person, one player at a time]; "skip scoring" button for paper users [yes].
- Deferred: saving an in-progress game in localStorage.

## Changelog

### 2026-12-06 (branch `red-seigaiha-bg`, not merged)
- **Red seigaiha background:** the cream tatami background is replaced by a red wave-scale pattern from the user's reference image, rebuilt as a 40×20 seamless SVG tile (`src/assets/images/seigaiha.svg`) with the vignette as a CSS radial gradient on top. Text that sat directly on the background (setup subtitle, round-end and game-over hints) is now cream so it stays readable. Why: user asked for the new look; held on a branch until they approve the merge.

### 2026-12-05
- **Fix: bell silent in Safari after a game ends.** Cause: `useBellSound` created a new `AudioContext` on every round mount (never closed) and resumed it outside user gestures. Replaced with `src/bell.ts` (single shared context, unlocked on Start/Play taps, synthesized-bell fallback ported from the old `sushi_go_timer` repo). Deleted `src/hooks/useBellSound.ts`.
- **Cleanup:** removed the unused `colors` export from `src/constants/theme.ts`; removed unused CSS animations (`spin-slow`, `wobble`, `card-pop`); removed the dangling `bob` class on round-end food images (no CSS existed for it, so there was no visual change).
- **Rename:** local folder `sushi-go-reloaded` → `sushi-go-app`; `package.json` name `sushi-go-timer` → `sushi-go-app`; GitHub repo `sid-jo/sushi-go-reloaded` → `sid-jo/sushi-go-app` (local `origin` updated).
- **Consolidation:** this folder is now the only development copy. The outdated clone `new_sushi_go/` was removed. The original `sushi_go_timer/` prototype was deleted (its synthesized bell was ported into `bell.ts`; its GitHub repo no longer exists).
- **README:** Features section updated for the bell fix.
- **n − 1 bells per round:** the last card needs no countdown, so a round with n cards rings n − 1 times. On the final bell, the screen now holds for 1s so the last PASS! banner is visible (before, the round-end screen replaced it in the same frame).
- **Speed presets:** the 1–10s slider is replaced by Chill / Normal / Fast / Insane. `buildSchedule(players, speed)` in `src/constants/rules.ts` returns each round's countdown lengths: the first `players` countdowns are slow (until each player's starting hand comes back to them), the rest fast, with a 3s minimum. The values are guesses to tune after playtesting, and the seconds aren't shown on the setup screen. `useTimer` now takes a `schedule` array, and the ring fills relative to the current countdown.
- **Lint fixed:** rewrote the `useTimer` loop (no self-referencing `useCallback`) and made `PassIndicator` stateless (the keyed remount replays the CSS animation). `npm run lint` is clean.
- **Score keeping (roadmap #3):** after each round a scoring screen (one player at a time, tap tiles, − to undo, live round score per player, maki pending until every player is reached), then a scoresheet-style `Scoreboard` on the round-end and game-over screens (pudding ±6 at the end, winner 👑 with pudding tiebreak). Optional names on setup (blank → P1–P5). "Skip scoring" turns scoring off for the rest of that game. Pure logic in `src/scoring.ts`, checked by `checks/scoring.check.ts` (added to `npm run check`). Why: the agreed plan, to replace paper tallying.
- **SVG sprites:** replaced the seven 90px PNG circle crops with ten vector sprites with transparent backgrounds (egg/salmon/squid nigiri, maki, sashimi, tempura, dumpling, wasabi, pudding, chopsticks) from new card scans the user provided. Nigiri is now three sprites, so the score tiles show which nigiri is which. Chopsticks are new (conveyor and plate only; they score nothing in the original game). The round-end plate sprites were shrunk (92→70px) to fit 10. Why: user asked for reusable vector assets.
- **Scoreboard reworked** (user's reference screenshot): the paper-sheet layout (rounds down, players across) is replaced by the latest round's breakdown: players down, sorted by grand total, leader 👑; columns nigiri / maki / tempura / sashimi / dumplings / pudding with "-" for no cards, then Round and Grand totals. No wasabi or chopsticks columns (wasabi is folded into nigiri). Pudding shows cards taken this round; on game over it shows the ±6 points, which count in Grand. Added `breakdown()` to `scoring.ts`.
- **New sprite art:** user supplied higher-res PNG cutouts (`src/assets/food/*.png`); all nine SVGs re-traced from them, using the PNG alpha as the clip outline (dumpling has no alpha, so GrabCut as before). Chopsticks removed (no PNG supplied; user deleted the SVG).
- **Sprites back to raster, equal size:** user wanted every sprite at the quality of `pudding.png`. Side-by-side tests showed SVG traces can't get there (K=64 is still blotchier than the PNG at 119 KB; mean-shift smoothing is cleaner but loses detail such as the tempura faces), so the SVGs were replaced with WebP sprites made from the PNGs (5–11 KB each). All are scaled to the same visible area on a 256px square, so wide ones (squid, salmon) no longer look small. Removed a stray dark sliver next to the egg nigiri.
- **Conveyor without plates:** removed the coloured circle behind each food on the top belt (user request); sprites now ride directly on the belt with a drop shadow, a bit larger (64 → 76px, belt padding 18 → 12px so its height stays the same). Removed the now-unused `accent` colour from `FOODS`.
- **Conveyor platters:** the belt now uses separate `belt-*.webp` sprites (`FOODS[].belt`) with each food on a plate/board/tray: maki (yellow plate), sashimi (wooden board) and wasabi (pink plate) are cut from the user's platter art in `src/assets/food/platters/` (untracked source); squid, salmon and egg nigiri sit on the squid's wooden tray (squid painted out, then the PNG nigiri placed at the squid's width and baseline); tempura, dumpling and pudding already had plates. Platter cutouts use GrabCut seeded with wall/floor colours sampled from the top rows and bottom corners, and only small holes are filled so floor between the board's legs stays transparent. Belt sprites are a bit bigger (76 → 84px, padding 12 → 8px). Round-end plate and score tiles keep the plain sprites.
- **Removed horizontal wood panel:** user deleted `wood-panel.jpg`; dropped the unused horizontal variant of `WoodPanel` (and its `.wood-panel--h` CSS) that imported it, so the build passes. Score-entry hint "Maki pending until everyone is entered" removed (user edit).
- **Setup panel reworked:** speed is now a snapping slider (native `<input type="range">`, 4 steps; custom track/notches drawn behind a transparent input, labels under each notch also tappable). Rounds picker removed: every game is 3 rounds (`ROUNDS` in `rules.ts`; `GameConfig.rounds` dropped). Player names are a full-width list, one row per selected player. Removed the now-unused cards/passes variables left after the user deleted the "cards each · passes per round" line (same TS6133 error that broke the first Vercel build).
- **Score tiles in card colours:** each score-entry tile uses its in-game card colour (user's hexes, `CARD` in `ScoreEntry.tsx`) at ~45% opacity, ~80% once tapped; wasabi-nigiri tiles use the wasabi card colour and show "nigiri + wasabi" side by side instead of overlapping. Dumpling selector's chosen count uses the dumpling colour.
- **Speed slider track** extended 10px past the first and last notch on each side so the end dots sit inside the pill (user request).
- Renamed `src/constants/theme.ts` → `rules.ts`; removed the slider CSS; added `npm run check` + `checks/rules.check.ts`.
- **Fix: Vercel build failing** (`TS6133: 'minutes' is declared but never read` in `Setup.tsx`). Removed the leftover game-length estimate (it was no longer shown after the speed presets landed).
