# Flatpack Frenzy: design and validation

Stage 2 of 3: depth, on top of the world and core loop of stage 1. The game is `src/game`. The title, pause, settings,
controls and end screens belong to the protected kit in `src/platform`; this file records what the
game sets on them and what it draws itself. To install, preview and rebuild, see `README.md`
(`npm install`, `npm run dev`, `npm run build`).

## Overview

An arcade game on one skill loop. Parts of a bookcase ride a belt towards the player in three lanes.
Step the trolley to the right lane and grab the part as it crosses the yellow line: two sides, three
shelves, the back panel. A wrong part, or the needed one let by, jams the belt. Three jams end the run.

- **Risk for reward.** The end of the grab window is painted in orange bars. A part left until then and
  grabbed there is a late grab. Three late grabs make every bookcase worth one more, up to x5; any
  other grab wears a quarter of one off, and a jam takes it all. Wait too long and the part goes by,
  which is a jam.
- **Two hazards that behave differently.** A wrong part punishes grabbing, so it can be left alone. A
  low sign punishes standing still: it hangs in the lane just used, or the next one, halfway between
  two rows, and jams the belt if the trolley is under it at the line. It cuts short a late grab.
- Score is what each bookcase was worth when it was finished, and a meatball pays the same.
- Each finished bookcase is one step up in belt speed: 5.6 at the start, plus 0.58 x n^0.85 after n
  bookcases. Steps shrink slowly and there is no ceiling. Rows come faster with every step, and the
  grab window gets shorter in time.
- The best score is saved with `kit.store` as it is beaten, so quitting a run does not lose it.

| Difficulty | First speed | Step | Grab window | Low signs from | Worth |
| --- | --- | --- | --- | --- | --- |
| Normal | 5.6 | 0.58 | As written | 2 bookcases | x1 to x5 |
| Rush | 8.4 | 0.7 | 5% narrower | 1 bookcase | x2 to x6 |
| Easy | 4.6 | 0.5 | 25% wider | 3 bookcases | x1 to x3 |

One best score covers all three, to match the one the kit keeps for its end screen. That is why Rush
starts at x2 and Easy stops at x3.

- The look is a returns hall in blue and yellow: dim blue surroundings, and saturated colour only on
  what matters (the yellow line and frame, the signs, the parts).
- What the player must read sits where they already look: the glowing outline on the trolley shows the
  next part, at the end of the belt. The card at the top repeats it.

### Files

| File | Holds |
| --- | --- |
| `index.ts` | The definition, and the wiring of rules, scene, read-outs and sound |
| `tuning.ts`, `sim.ts` | Numbers, difficulties and rules, with nothing drawn |
| `pilot.ts` | Plays the hall behind the title screen |
| `steer.ts` | Kit input to lane steps and grabs |
| `camera.ts` | Where the fixed camera stands for each shape of view |
| `warehouse.ts`, `trolley.ts`, `parts.ts`, `riders.ts`, `sparks.ts`, `flash.ts`, `textures.ts` | What is seen |
| `overlay.ts` | The parts card and rising words on the HUD canvas |
| `audio.ts` | Belt, tune and effects |

## Colors

| Role | Value | Where |
| --- | --- | --- |
| Accent: next part, grab line, grab frame, title dot | `#ffdb00` | `theme.accent`, `overlay.ts`, `trolley.ts` |
| Brand blue: signs, rails, racks, done parts | `#0058a3` | `textures.ts`, `overlay.ts`, `warehouse.ts` |
| Read-outs over play | `#ffffff` | `theme.ink` |
| Kit surface | `#0b2a47` | `theme.surface` |
| Card ground, matching the kit's panels | `rgba(248, 247, 244, 0.95)` | `overlay.ts` |
| Card text and the next part's line | `#232220` | `overlay.ts` |
| Later parts and spare lamps | `#8b877f` | `overlay.ts` |
| Used jam lamp | `#c4281b` | `overlay.ts` |
| Late window, late grab, frame over a late part | `#ff7a1a` bars, `#ff5a08` frame, `#ffa04d` words | `trolley.ts`, `overlay.ts` |
| Loss words | `#ff9d90` | `overlay.ts` |
| Low sign | `#ffdb00` plate, `#c4281b` rim, `#1b1d20` lettering | `textures.ts` |
| Haze and background | `#31495f` | `warehouse.ts` |

Measured contrast. The first row was sampled from a screenshot at 1280 by 720; the rest are computed
from the token values, with the card composited over a light ground.

| Pair | Ratio |
| --- | --- |
| White read-outs on the floor behind them | 6.43 median, 5.72 at the lightest pixel |
| Card text on card / on the yellow cell | 14.20 / 11.65 |
| Done blue on card | 6.41 |
| Later grey on card (graphic, needs 3) | 3.20 |
| White cross on red lamp | 5.73 |
| Yellow on blue signs | 5.26 |
| Yellow / orange / loss words on their dark outline, taken as solid | 13.10 / 8.85 / 8.92 |
| Low sign lettering on its plate | 12.37 |

State never rests on colour alone: a done part has a tick, a used lamp a cross, and the next part a
filled cell and a heavier line. In the orange the grab frame swells as well as changing colour, and the
strip there is barred, not just tinted. Parts differ in outline first and colour second.

## Typography

The kit's screens use its bundled Rubik. The HUD uses the system face. The game draws two sizes on the
HUD canvas, both `system-ui, -apple-system, Segoe UI, sans-serif`: 13px at 600 for the card label and
26px at 800 for rising words. Sign and box lettering is painted into textures. Copy is sentence case.
The kit sets the objective and counter labels in capitals.

## Layout

`Overlay.place` and `CameraRig.fit` work from `kit.hud.layout()` and hold no copy of the kit's sizes.

| View | Parts card | Camera |
| --- | --- | --- |
| Wide | Top centre, in the gap of the top row, up to 372 wide | 29 degrees down, field of view 44 |
| Upright phone | Full width under the top row | 45 degrees down, field of view 62 |
| Short, with a gap of 288 or more | Top centre | As wide, further back as the view flattens |
| Short, with less | A 172 by 68 block at the left, clear of the belt | The same |

The camera is set so that all three lanes fit across and the trolley's near edge stands above the
lowest free row. On a wide title or end screen it slides sideways so the belt shows beside the panel.
Spacing on the card is 8 at the edges and 12 to 16 from the kit's pieces.

## Elevation & Depth

The card is flat: no border and no shadow. Depth comes from the scene: one shadow-casting light, a
generated environment shared by every lit surface, and fog from 26 to 62 units.

## Shapes

The card has a 14px radius and its yellow cell 9px inside a 5px gap. Icons are line drawings in the
manner of an instruction booklet, 1.8px at rest and 2.4px for the next part.

## Components

- **Parts card**: six parts in build order (done, next, later) and three jam lamps.
- **Rising word**: a late grab, a rise in worth, a bookcase, a meatball, a new best or a loss. It stands
  over the trolley, never over the grab line; a newer word pushes an older one up. A new belt speed is
  called out far up the belt.
- **Late strip**: the orange end of the reach band.
- **Lane light**: a pale strip up the lane the trolley stands in, brighter for a moment after a step.
- **Low sign**: a hanging plate with a red patch painted on the belt under it. It lifts once past the line.
- **Flash**: one lamp and a ring on the belt for every grab, bookcase, near miss and jam.
- **Grab frame**: follows the lane, brightens when any part is in reach, drops on a grab.
- **Reach band**: shows how early or late a grab may be, and widens with speed.
- **Kit read-outs**: the objective names the next part; a meter fills towards the next rise in worth;
  counters show belt speed, worth, best and score, the last two side by side. Notices explain the
  controls, late grabs and low signs once each, and every jam.

## Motion

With Reduce motion on there is no camera shake, no lean-in, no blinking or flaring lamps and no pulsing outline, and there
are fewer chips and calmer jams. The belt and signs still move, because they are the game.

## Do and don't

- Keep yellow for what the player should act on, or for signs.
- Give a new part its own outline before its own colour.
- Place anything on the HUD canvas from `kit.hud.layout()`, every frame.
- Keep orange for the late window and what comes of it.
- Never put a new part on the belt without a rule in `sim.ts` for grabbing it and for missing it.

## Validation

Run on the stage 2 source with Chromium headless and software rendering.

| Check | Result |
| --- | --- |
| `npx tsc --noEmit` | No errors |
| `npm run build` | Source check clean on 16 files, build succeeds, relative asset addresses |
| Rules without a browser | All 8 pass. No input ends in 11.2 to 11.6 s on each difficulty; mashing grab scores 0 at best in 200 runs; the title screen's own player goes 200 s with no jam on each difficulty; progress never falls; that player reached 90 bookcases in 400 s at speed 32 and still rising |
| The export itself, 390x844 | Play starts a run, D changes lane, no input ends it at 11.4 s with three jams, Enter was back in play in 103 ms, no page errors. About 25,900 triangles and 198 draw calls |
| Whole runs with keys and by touch | Bookcases built, speed up at each one (5.6, 6.18, 6.65), no page errors |
| Restart | Play again was in play in 98 ms and answered a key. Score and belt reset, best kept |
| Best score | Rises with the score in play. Still there after a reload inside a page that keeps what the game saves, as the publisher's does |
| Difficulty | Each choice gave its own speed, window and worth |
| Views: 320x568, 390x844, 568x320, 740x360, 960x540, 1100x620 | No page overflow where measured (320x568, 390x844, 568x320, 960x540); screenshots of play looked at |
| Design probe (`taste.mjs`) at 320, 390 and 1440 | 14 of 16 pass. See the two under Limitations |

### How long a run lasts

These come from simulated players, not people: each has a reaction time, a timing error, a rate of
misreading a row and of not noticing a sign, chosen by hand. 150 runs each, on Normal.

| Player | Seconds: lowest tenth / middle / best tenth | Score |
| --- | --- | --- |
| New (450 ms to react, 85 ms timing error, misreads 8%) | 21 / 32 / 44 | 1 / 3 / 5 |
| Casual | 37 / 57 / 84 | 3 / 7 / 17 |
| Good, never grabs late (170 ms, 32 ms, 0.6%) | 127 / 183 / 238 | 19 / 32 / 50 |
| Good, three grabs in ten late | 86 / 142 / 199 | 13 / 31 / 58 |
| Good, every grab late until two jams | 69 / 135 / 186 | 16 / 37 / 57 |
| Expert | 144 / 246 / 343 | 46 / 85 / 132 |

Late grabs shorten a run and raise what a good one can score, which is the trade intended.

### How the browser checks were run

The whole-run, restart, difficulty, view and probe checks used a copy of this source that exposes the
rules object to a scripted player and draws few of its frames, because software rendering is too slow
to keep time. The probe also ran on that copy: on the export its screenshots timed out. The export
check used the committed build unchanged, with the browser's draw calls switched off. After the last
source change (one lamp shared by the alarm and the speed-up glow) the typecheck, build, export check,
keyboard run, restart run and the 390x844 view were run again; the rest were not.

### Better Interface review

| Domain | Coverage |
| --- | --- |
| Accessibility | Checked: keyboard play, Enter to play and to play again, touch. Not checked: screen reader, 200% browser zoom |
| Layout | Checked at the six views above. Right-to-left: not applicable |
| Writing | Checked: one term for each thing, each jam says why |
| Typography | Checked: the two HUD sizes of stage 1 |
| Colors | Checked: ratios above |
| UI | Checked. Theme switching: not applicable |

| Severity | Finding | Fix |
| --- | --- | --- |
| High | At 320 wide the third difficulty choice was cut off | Shorter names, `tuning.ts` `DIFFICULTY` |
| Medium | Words piled up over the grab line and hid the next part | `overlay.ts` `words`, `index.ts` `onDeck` |
| Medium | In a short view the end screen opened with Play again below the edge | Shorter reason and labels, `index.ts` `finish`. At 568x320 its lowest 5px are still below |
| Low | Meter labels wrapped on small phones | "To worth x3", `index.ts` `readOuts` |
| Low | A finished bookcase flashed too brightly over the trolley | `flash.ts` `at` |

### Limitations

- **Nobody has played it for timing.** Run lengths are simulated, as above.
- **Share details are missing.** The probe's `share` check fails: `index.html` has no favicon,
  description, `og:title` or `og:image`. That file is protected and the publisher replaces it. The
  kit sets the page title to "Flatpack Frenzy" once it runs.
- **The kit's panel has a border and a shadow**, which fails the probe's `chrome` check. It is in the
  protected `shell.css`.
- **The kit keeps its own best score**, counted only when a run ends. If a player beats the best and
  then quits, the best shown in play is higher than the one on the next end screen.
- **Opened on its own, the export forgets the best score on a reload.** The kit saves through the page
  that frames the game.
- **Frame rate was not measured on a real graphics card.** In software the build drew 2.3 frames a
  second against 1.9 for stage 1 at the same small size, so it is not slower than before.
- **Not tried on a physical phone.** Controller input was not run again in this stage.
- **Sound was measured as playing, not listened to.**
- Bloom and more variety are left for stage 3.
