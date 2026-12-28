# Flatpack Frenzy: design and validation

Stage 3 of 3: the finished look and sound, on top of the core loop of stage 1 and the depth of stage 2. The game is `src/game`. The title, pause, settings,
controls and end screens belong to the protected kit in `src/platform`; this file records what the
game sets on them and what it draws itself. To install, preview and rebuild, see `README.md`
(`npm install`, `npm run dev`, `npm run build`).

## Overview

An arcade game on one skill loop. Parts of a bookcase ride a belt towards the player in three lanes.
Step the trolley to the right lane and grab the part as it crosses the yellow line: two sides, three
shelves, the back panel. A wrong part, or the needed one let by, jams the belt. Three jams end the run.

- **Risk for reward.** The end of the grab window is painted in orange bars. A part left until then and
  grabbed there is a late grab. Three late grabs raise Worth by one, up to x5; any other correct
  grab wears a quarter of a late grab off, and a jam takes it all. Worth is what each finished bookcase, and
  each meatball, adds to Bonus. Wait too long and the part goes by,
  which is a jam.
- **Two hazards that behave differently.** A wrong part punishes grabbing, so it can be left alone. A
  low sign punishes standing still: it hangs in the lane just used, or the next one, halfway between
  two rows, and jams the belt if the trolley is under it at the line. It cuts short a late grab.
- **Score is bookcases built**, one each on every difficulty. Bonus is a separate total and never touches it.
- A row never carries the part that comes after its own as a wrong one. With the row's part taken that would
  be the right one to grab, and the rows already on the belt would be a part behind.
- Each finished bookcase is one step up in belt speed: 5.6 at the start, plus 0.58 x n^0.85 after n
  bookcases. Steps shrink slowly and there is no ceiling. Rows come faster with every step, and the
  grab window gets shorter in time.
- The best score and the best bonus are saved with `kit.store` as they are beaten, so quitting a run does not lose them.

| Difficulty | First speed | Step | Grab window | Low signs from | Worth |
| --- | --- | --- | --- | --- | --- |
| Normal | 5.6 | 0.58 | As written | 2 bookcases | x1 to x5 |
| Rush | 8.4 | 0.7 | 5% narrower | 1 bookcase | x2 to x6 |
| Easy | 4.6 | 0.5 | 25% wider | 3 bookcases | x1 to x3 |

One best score covers all three, to match the one the kit keeps for its end screen: a bookcase counts one on
each. Worth, and so Bonus, does differ: Rush starts at x2 and Easy stops at x3.

- The look is a returns hall at night: dim blue surroundings under warm lamps, and saturated colour only on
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
| `surfaces.ts`, `textures.ts`, `shapes.ts` | The shared materials, the pictures and relief painted for them, and helpers that build shapes |
| `warehouse.ts`, `racks.ts` | The hall: light, floor, belt, hatch, lamps, signs, racks |
| `figure.ts`, `traffic.ts` | A jointed person; the forklift and the co-worker |
| `trolley.ts`, `shelves.ts` | The trolley, its worker, the bookcase going together, and the row of finished ones |
| `parts.ts`, `riders.ts` | What rides the belt |
| `effects.ts`, `air.ts`, `sparks.ts`, `flash.ts` | What each event throws up; smoke, glow, dust and light shafts |
| `pipeline.ts` | How a frame is drawn: bloom, tone mapping, grade |
| `overlay.ts` | The parts card and rising words on the HUD canvas |
| `notices.ts` | Which notice has the kit's one line: controls, low sign, worth or jam |
| `audio.ts` | Beds, music and effects |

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
| Frame after a grab on nothing | `#dfeaf2`, lit `#8fc4ff` | `trolley.ts` |
| Low sign | `#ffdb00` plate, `#c4281b` rim, `#1b1d20` lettering | `textures.ts` |
| Haze and background | `#22384e` | `warehouse.ts` |
| Lamplight over the aisles | `#ffcf96` pools, warm white bulbs | `warehouse.ts`, `air.ts` |
| Row of lights along the belt | `#ffc93a` at rest, to `#ff5a10` as worth rises, `#ff1a10` in a jam | `warehouse.ts` |

Measured contrast. The first rows are white against what the hall draws behind each read-out, sampled from
screenshots of play with the read-outs hidden: the middle pixel, then the lightest one in twenty. The kit
also puts a dark shadow under this text, which is not counted. The rest are computed from the token
values, with the card composited over a light ground.

| Pair | Ratio |
| --- | --- |
| White counters, 1280x720 / 390x844 / 844x390 | 7.80, 6.71 / 10.13, 8.30 / 8.67, 2.83 |
| White objective, same views | 9.44, 2.20 / 8.36, 3.67 / 11.98, 6.82 |
| White meter label, same views | 8.31, 7.55 / 9.12, 8.31 / 9.28, 3.18 |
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

The card is flat: no border and no shadow. Depth comes from the scene:

- **Light.** One warm light that casts shadows, a sky light, a warm lamp over the end of the belt, a cool
  light from behind, one lamp for hits and one for alarms. An environment built in code is set on the scene,
  so steel, paint and glass reflect the same lamps.
- **Ground.** A soft dark patch lies under the belt, racks, trolley, people, forklift and every part on the
  belt (`Surfaces.patch`, `RiderView`). With shadows off, on low quality, these still hold things down.
- **Air.** Fog from 22 to 60 units, cones of light under ten lamps, and dust that drifts back with the belt.
- **Finish.** Bloom on what is brighter than white, tone mapping, then a grade that darkens the corners,
  warms them as worth rises and reddens them in a jam (`Pipeline`).

### Materials

`createSurfaces` holds one set for the whole game: birch, white and dark wood with grain relief, corrugated
board, brushed steel, tread plate, woven cloth, rubber, and sprayed paint. Belt and floor have their own
relief, and the floor a map of where it is worn smooth. Unlit materials are used only for bulbs, light
pools, the lane light, hit rings and dark patches. An instanced mesh takes its material through
`Surfaces.many`: sharing one with plain meshes made three look its shader up again at every draw.

### Quality

| | Low | Medium | High |
| --- | --- | --- | --- |
| Shadows | Off, dark patches only | 1024 map | 2048 map |
| Bloom and grade | Off | On, 2 samples | On, 4 samples |
| Light shafts and edge light | Off | On | On |
| Dust | 110 | 300 | 520 |
| Smoke and glow | 40% | 70% | All |

Changes made in Settings take effect at once, except the number of rack bays and chips, which are set at load.

## Shapes

The card has a 14px radius and its yellow cell 9px inside a 5px gap. Icons are line drawings in the
manner of an instruction booklet, 1.8px at rest and 2.4px for the next part.

## Components

- **Parts card**: six parts in build order (done, next, later) and three jam lamps. The yellow cell opens on the
  next part and the part just placed swells once.
- **Rising word**: a late grab, a rise in worth, a bookcase, a bonus (orange), a meatball, a new best or a loss.
  It stands over the trolley, never over the grab line; a newer word pushes an older one up. Each bookcase
  calls out the next belt level, counted from 1, far up the belt.
- **Late strip**: the orange end of the reach band.
- **Lane light**: a pale strip up the lane the trolley stands in, brighter for a moment after a step.
- **Low sign**: a hanging plate with a red patch painted on the belt under it. It lifts once past the line.
- **Worker**: steps sideways with the trolley, reaches with the frame, jumps for a finished bookcase and holds
  their head in a jam.
- **Finished row**: up to eight bookcases down the right side. Each fills with books as it lands.
- **Traffic**: a forklift in the left aisle and a co-worker who walks the racks. Neither touches play.
- **Flash**: one lamp and a ring on the belt for every grab, bookcase, near miss and jam.
- **Grab frame**: follows the lane, brightens when any part is in reach, drops on a grab. A grab on nothing turns it
  pale and cold for the 0.3 s it cannot grab again.
- **Reach band**: shows how early or late a grab may be, and widens with speed.
- **Kit read-outs**: the objective names the next part; a meter is labelled with Worth now and fills
  towards its next rise; counters show belt speed to two decimals, bonus, best and score, the last two side by side.
- **Notices**: one line, shared. A jam speaks at once. The first low sign holds the line until it has passed, and
  is pointed out again if a jam cleared it away first. The word on worth waits for a free line and comes again if it was cut
  off within 3 s. The controls change to those of the device picked up while they are showing.

## Motion

With Reduce motion on there is no camera shake, no lean-in, no blinking or flaring lamps, no flashing signs,
no opening or swelling on the card and no pulsing outline. Rising words stay where they come up and only fade, and
the pale frame after a missed grab holds one level instead of fading. There are fewer chips and less smoke, the jams are
calmer and the dust barely drifts. The belt and signs still move, because they are the game.

## Sound

Everything is made from oscillators and noise and meets in one compressor before `kit.audio.out`.

- **Beds that never stop**: the air of the hall, the belt's motor and rollers (pitch follows its speed), the
  forklift as it nears, and the music. Now and then a far-off knock, chime or reversing beep.
- **Music**: four chords in time with the belt, 112 to 184 beats a minute. Drums and bass first, then chords,
  then a tune, then quick notes for a streak. Muffled in a jam; soft chords alone on the title screen.
- **Effects**: each part has its own knock and each step of a bookcase a higher note. A meatball rumbles as
  it comes and a low sign beeps twice before it arrives. Effects come from the lane they happen in.

## Do and don't

- Keep yellow for what the player should act on, or for signs.
- Give a new part its own outline before its own colour.
- Place anything on the HUD canvas from `kit.hud.layout()`, every frame.
- Keep orange for the late window and what comes of it.
- Take materials from `Surfaces`. A new surface needs its own roughness and relief.
- Make only lights and effects brighter than white: anything that is, glows.
- Never put a new part on the belt without a rule in `sim.ts` for grabbing it and for missing it.

## Validation

### Revision checks

Run on the final source of this revision, old build against new, in headless Chromium with software rendering on a
clock the test steps. The export was tried with each device's own events. The other rows used a test build of the same
source with the rules exposed, played by a script.

| Check | Before | Now |
| --- | --- | --- |
| `npx tsc --noEmit`, `npm run build` | | No errors; source check clean on 26 files; build succeeds |
| Rush, first bookcase, no late grab, no meatball | Score 2, best 2 | Score 1, best 1, bonus 2 |
| Post targets at 390x844, scale 2, high (buffer 780x1688) | 1560x3376 each | 780x1688 each; also equal to the buffer at a ratio of 1.37 and after turning the view |
| 300 seeded runs on each difficulty, a player who takes any part the objective names | All 900 grabbed a part the row was not planned around, and jammed after it | None did |
| Belt counter after bookcases 1 to 6, Normal | 1.1, 1.2, 1.3, 1.3, 1.4, 1.5 | 1.10, 1.19, 1.26, 1.34, 1.41, 1.47; callouts Belt level 2 to 7 |
| Reduced motion at 844x390, "Bookcase +1" over 66 frames | Rose 46 pixels a second | Did not move; with motion on it rose 54 pixels |
| Controller stick moved during the first hint | Keyboard words stayed | Controller words on the same frame, and back on a key |
| Rush, first bookcase done while the first low sign nears | Warning replaced after 1.95 s | Held 3.15 s until the sign passed, then the word on worth |
| Grab on nothing | Light stayed at 0.30 | Pale pulse from 0.83 back to 0.30 in 0.3 s; steady 0.66 with reduced motion |
| Export by keys, mouse, touch and controller, mashing grab | | Out in 11.3 to 13.8 s with three jams and score 0. Play again starts clean. No page errors, no outside request |
| Pictures looked at | | Play and the longest notice at 390x844 and 844x390, play and a missed grab at 1280x720, the end at both phone views. No overlap, nothing cut off |
| Design probe | 14 of 16 | 14 of 16, the same two (see Limitations) |

The last source change shortened the meter's label at top worth, which wrapped at 844x390. After it the typecheck, the
build, the export run by touch and the notice picture at 844x390 were done again. The rest ran one build earlier.

Contrast, frame cost and sound were not measured again: this revision changes none of the scene but the frame's colour
after a missed grab. The figures below are from the round before.

### Checks from the round before

Run on the stage 3 source with headless Chromium and software rendering, on a clock the test steps. "Export"
means the committed `dist/`, unchanged. "Test build" means the same source with the rules object exposed.

| Check | Result |
| --- | --- |
| `npx tsc --noEmit` | No errors |
| `npm run build` | Source check clean on 25 files, build succeeds, relative asset addresses |
| Export, by keys, mouse, touch and controller | Play starts a run. A player who only mashes grab, or does nothing useful, is out in 11.3 to 12.6 s with three jams and score 0. Play again starts clean. Pause and resume work by key. No page errors and no request to another address |
| Test build, a whole run on each input | A script made the choices and each device's own events carried them out: 4 bookcases in 29 to 33 s with no jams, belt speed up at each (5.6, 6.18, 6.65, 7.08, 7.48), then left alone until the run ended |
| Test build, 220 s and 20 restarts | 40 bookcases, speed 18.9, no jams, progress never fell. No growth in geometries, textures or objects over the restarts |
| Pictures looked at | Title and play at 1280x720, 390x844 and 844x390; a jam at 1280x720; the end at 390x844 and 844x390; low quality at 1280x720; reduced motion at 960x540 |
| Overlap | In those pictures nothing the game draws touches the kit's pieces or runs off the view |
| Scene at 1280x720 | About 165,000 triangles and 245 to 285 draw calls, shadows and bloom included. About 88,000 and 143 on low |
| Sound at the output | Never silent in play. Level 0.06 to 0.09, peaks to 0.64 of full scale through three jams and the end |
| Design probe (`taste.mjs`) at 320, 390 and 1440 | 14 of 16 pass. See the two under Limitations. The canvas was not drawn for this check, which measures the page around it |

The last source change turned the light shafts and one light off on low quality and halved the texture
filtering. After it the typecheck, the build, the export run by keys, the cost measurement and the pictures at
844x390 and on low quality were run again. The rest ran on earlier builds of this stage, a few small fixes back.

`npm install`, `npm run dev` to preview and `npm run build` to rebuild are described in `README.md`.

### How long a run lasts

These come from simulated players, not people: each has a reaction time, a timing error, a rate of
misreading a row and of not noticing a sign, chosen by hand. 150 runs each, on Normal, with the rules of this revision.
Each cell is the lowest tenth / middle / best tenth.

| Player | Seconds | Score | Bonus |
| --- | --- | --- | --- |
| New (450 ms to react, 85 ms timing error, misreads 8%) | 23 / 34 / 45 | 1 / 3 / 5 | 1 / 3 / 5 |
| Casual (320 ms, 55 ms, 3%) | 44 / 74 / 95 | 4 / 9 / 12 | 5 / 10 / 17 |
| Good, never aims late (170 ms, 32 ms, 0.6%) | 141 / 220 / 277 | 22 / 38 / 53 | 24 / 60 / 104 |
| Good, three grabs in ten late | 66 / 108 / 159 | 7 / 15 / 25 | 10 / 34 / 75 |
| Good, every grab late | 43 / 66 / 96 | 4 / 8 / 12 | 11 / 27 / 50 |
| Expert, half late (130 ms, 20 ms, 0.2%) | 120 / 173 / 215 | 17 / 27 / 37 | 50 / 102 / 145 |

Late grabs pay about twice as much Bonus for each bookcase and end runs sooner. Players who aim late without the
timing for it do better on neither.

### Better Interface review

| Domain | Coverage |
| --- | --- |
| Accessibility | Checked: play by key, mouse, touch and controller, reduced motion. Not checked: screen reader, 200% browser zoom |
| Layout | Checked at the three views above; the probe measured the page at 320, 390 and 1440. Right-to-left: not applicable |
| Writing | Checked: title, tagline and briefing rewritten, one term for each thing |
| Typography | Checked: the two HUD sizes are unchanged |
| Colors | Checked: ratios above, measured again on the new scene |
| UI | Checked. Theme switching: not applicable |

| Severity | Finding | Fix |
| --- | --- | --- |
| High | One undefined pixel in the dust turned the whole picture black | `air.ts` `DUST_VERTEX`, and `pipeline.ts` `TAKE` holds every pixel to a sane range |
| High | The lamp over the line washed the orange late strip out to yellow | Dimmer lamp in `warehouse.ts`, stronger strip in `trolley.ts` |
| Medium | Materials shared with instanced meshes had their shader looked up again at every draw | `surfaces.ts` `many` |
| Medium | Cartons of no height left black holes in the racks | `racks.ts` `buildRacks` |
| Medium | A meatball or low sign was first made ready in the middle of a run | `riders.ts` `warm` |
| High | Score counted worth and meatballs, not bookcases | `sim.ts` `score` and `bonus` |
| High | Post targets took the pixel ratio twice | `pipeline.ts` `render` |
| Medium | A row could hold the next part too, and taking it forced a jam | `sim.ts` `row` |
| Medium | Words over play rose with Reduce motion on | `overlay.ts` `words` |
| Medium | Notices cut each other off, and the controls did not follow the device | `notices.ts` |
| Medium | The word on worth left out what lowers it | `notices.ts` `update` |
| Medium | A missed grab gave no light | `trolley.ts` `miss` |
| Medium | Two speed steps could read the same | `index.ts` `times` |

### Limitations

- **The frame rate was not measured on a real graphics card.** The target of 30 frames a second is expected
  from the counts above, not shown. The game's own code and three took 3.3 ms a frame with drawing switched
  off. In software at 1280x720 the best frame took 6.0 s on high, 3.9 s on medium and 3.6 s on low, against
  2.0 s for stage 2, so it is heavier than before. If a machine cannot keep up, the kit lowers the
  resolution by itself, and the player can choose a lower quality.
- **Nobody has played it for timing, or listened to it.** Runs are scripted and sound is measured.
- **Not tried on a physical phone or controller.** Both were sent as browser events. Flicking the captured mouse
  was tested with made-up moves, because headless Chromium reports each real one twice, in opposite directions.
- **White read-outs over a passing yellow sign** fall to 2.2 to 3.7 at their lightest pixels for a moment.
- **Share details are missing.** The probe's `share` check fails: `index.html` has no favicon, description,
  `og:title` or `og:image`. That file is protected and the publisher replaces it. The kit sets the page
  title to "Flatpack Frenzy" once it runs.
- **The kit's panel has a border and a shadow**, which fails the probe's `chrome` check. It is in the
  protected `shell.css`.
- **The kit keeps its own best score**, counted only when a run ends. If a player beats the best and
  then quits, the best shown in play is higher than the one on the next end screen.
- **Opened on its own, the export forgets the best score on a reload.** The kit saves through the page
  that frames the game.
