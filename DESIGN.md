# Flatpack Frenzy: design and validation

Stage 1 of 3: the world and the core loop. The game is `src/game`. The title, pause, settings,
controls and end screens belong to the protected kit in `src/platform`; this file records what the
game sets on them and what it draws itself. To install, preview and rebuild, see `README.md`
(`npm install`, `npm run dev`, `npm run build`).

## Overview

An arcade game on one skill loop. Parts of a bookcase ride a belt towards the player in three lanes.
Step the trolley to the right lane and grab the part as it crosses the yellow line: two sides, three
shelves, the back panel. A wrong part, or the needed one let by, jams the belt. Three jams end the run.

- Score is one point for each bookcase, and one bonus point for each meatball caught.
- Each finished bookcase adds 0.72 to a belt speed that starts at 5.6 and has no ceiling (`tuning.ts`).
- The look is a returns hall in blue and yellow: dim blue surroundings, and saturated colour only on
  what matters (the yellow line and frame, the signs, the parts).
- What the player must read sits where they already look: the glowing outline on the trolley shows the
  next part, at the end of the belt. The card at the top repeats it.

### Files

| File | Holds |
| --- | --- |
| `index.ts` | The definition, and the wiring of rules, scene, read-outs and sound |
| `tuning.ts`, `sim.ts` | Numbers and rules, with nothing drawn |
| `steer.ts` | Kit input to lane steps and grabs |
| `camera.ts` | Where the fixed camera stands for each shape of view |
| `warehouse.ts`, `trolley.ts`, `parts.ts`, `riders.ts`, `sparks.ts`, `textures.ts` | What is seen |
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

State never rests on colour alone: a done part has a tick, a used lamp a cross, and the next part a
filled cell and a heavier line. Parts differ in outline first and colour second.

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
- **Rising word**: a bookcase or a meatball, held inside the free part of the view.
- **Grab frame**: follows the lane, brightens when any part is in reach, drops on a grab.
- **Reach band**: shows how early or late a grab may be, and widens with speed.
- **Kit read-outs**: the objective names the next part; counters show best, belt speed and score. One
  notice explains the controls for the device in use and one explains each jam.

## Motion

With Reduce motion on there is no camera shake, no blinking lamps and no pulsing outline, and there
are fewer chips and calmer jams. The belt and signs still move, because they are the game.

## Do and don't

- Keep yellow for what the player should act on, or for signs.
- Give a new part its own outline before its own colour.
- Place anything on the HUD canvas from `kit.hud.layout()`, every frame.
- Never put a new part on the belt without a rule in `sim.ts` for grabbing it and for missing it.

## Validation

Run on the final source with Chromium headless and software rendering.

| Check | Result |
| --- | --- |
| `npx tsc --noEmit` | No errors |
| `npm run build` | Source check clean on 14 files, build succeeds, relative asset addresses |
| Rules, run without a browser | All 15 pass. 300 runs with no input each end at 11.3 s; mashing grab in one lane scores 1 at best; a perfect player builds 35 with no jam; progress never falls |
| Simulated player with human-like delay (400 runs) | Middle run: 5 bookcases in about 49 s; the best tenth reach 8 |
| Keyboard, touch and controller in the browser | On each: Play, lane steps and grabs built bookcases, speed rose, the run failed to the end screen, Play again reset it. Pause held the run (keyboard) |
| No input in the browser | Over in 11.3 to 11.4 s of play with mouse, with touch, and with Reduce motion and Low quality |
| Views: 320x568, 390x844, 568x320, 740x260, 844x390, 1024x768, 1280x720 | No page overflow and no page errors; screenshots looked at |
| Scene | About 25,000 to 30,000 triangles and 190 to 210 draw calls |
| Design probe (`taste.mjs`) at 320, 390 and 1440 | 14 of 16 pass. See the two below |

The browser runs that played whole games used the same source with a test hook that exposed the rules
object and drew one frame in thirty, so that software rendering could keep time. The view checks and
the design probe used the real build. The probe ran before the last camera, floor colour and short-view
card changes, which do not touch the title screen's markup.

### Better Interface review

| Domain | Coverage |
| --- | --- |
| Accessibility | Checked: keyboard path, Enter to play, focus ring, target sizes, reduced motion. Not checked: screen reader, 200% browser zoom |
| Layout | Checked at the seven views above. Right-to-left: not applicable |
| Writing | Checked: one term for each thing, controls named for the device, jams say why |
| Typography | Checked |
| Colors | Checked: ratios above |
| UI | Checked. Theme switching: not applicable |

| Severity | Finding | Fix |
| --- | --- | --- |
| High | Capturing the mouse could report a false move and change lane at the start of a run | `steer.ts:46` ignores look for 0.45 s after a start or a pause |
| Medium | A flat view showed only the end of the belt, too little to plan ahead | `camera.ts:30` |
| Medium | On a small phone on its side the card covered the belt | `overlay.ts:56` |
| Medium | White read-outs were weak on a pale floor | `warehouse.ts:74` darkens it; measured above |
| Medium | A held right stick stepped lanes too fast to control | `steer.ts:50` |
| Low | Passed-over parts floated on beyond the belt | `riders.ts:35` tips them over the edge |

### Limitations

- **Share details are missing.** The probe's `share` check fails: `index.html` has no favicon,
  description, `og:title` or `og:image`. That file is protected and the publisher replaces it. The
  kit sets the page title to "Flatpack Frenzy" once it runs.
- **The kit's panel has a border and a shadow**, which fails the probe's `chrome` check. It is in the
  protected `shell.css`.
- **Frame rate was not measured on a real graphics card**, only software rendering was available.
- **Not tried on a physical phone or controller.** Touch and controller input were simulated.
- **Sound was measured as playing, not listened to.**
- Bloom, richer sound and more variety are left for the later stages.
