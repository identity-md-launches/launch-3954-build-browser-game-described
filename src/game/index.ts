// Flatpack Frenzy: a returns belt that never ends.
//
// Parts of a bookcase ride towards the player in three lanes. Step the trolley
// to the lane with the part the bookcase needs and grab it as it crosses the
// line: two sides, three shelves, the back panel. A wrong part, or the right
// one let by, jams the belt. Every finished bookcase speeds it up. Three jams
// end the run.
//
// This file joins the pieces. The rules are in sim.ts and tuning.ts, the hall
// in warehouse.ts, the trolley and the bookcase in trolley.ts, what rides the
// belt in parts.ts and riders.ts, the card on the screen in overlay.ts.
import * as THREE from 'three';
import type { Game, GameDefinition, InputState, Kit, RunSnapshot } from '../platform/kit/types';
import { createSound, type SoundName } from './audio';
import { CameraRig } from './camera';
import { Overlay } from './overlay';
import { createParts } from './parts';
import { RiderView } from './riders';
import { Sim } from './sim';
import { Sparks } from './sparks';
import { Steer } from './steer';
import { createTrolley } from './trolley';
import { MAX_JAMS, NAMES, START_SPEED, TROLLEY_Z, reachFor } from './tuning';
import { buildWarehouse } from './warehouse';

const WOOD = [0xe3b86c, 0xf4f3ee, 0xb98a55];
const FLAG = [0x0058a3, 0xffdb00, 0xffffff];
const GRAVY = [0x7d4120, 0xa8622f, 0xffdb00];
const SMASH = [0xc4281b, 0xffb300, 0xb98a55, 0x2a2d31];
/** The wrecked belt stays behind the end screen this long, then the hall goes back to work. */
const AFTER_SECONDS = 5;

type Scene = 'run' | 'after' | 'title';

function setup(kit: Kit): Game {
  const scene = new THREE.Scene();
  kit.renderer.toneMappingExposure = 1.02;
  const hall = buildWarehouse(kit, scene);
  const parts = createParts(kit);
  const riders = new RiderView(kit, scene, parts);
  const trolley = createTrolley(kit, scene, parts);
  const sparks = new Sparks(kit, scene);
  const rig = new CameraRig();
  const overlay = new Overlay();
  const sound = createSound(kit);
  const steer = new Steer();

  let now: Scene = 'title';
  let since = 0;
  let best = 0;
  let hinted = false;
  let alarm = 0;
  let shown: RunSnapshot = { score: 0, progress: 0, health: 1, stats: {} };
  const deck = new THREE.Vector3();

  const play = (name: SoundName) => { if (now === 'run') sound.play(name); };
  const jolt = (amount: number) => { if (!kit.reducedMotion) rig.jolt(amount); };

  const sim: Sim = new Sim({
    grabbed(rider, step) {
      const at = riders.at(rider);
      trolley.take(step, at);
      sparks.burst(at, 12, 3.4, WOOD);
      if (now === 'run') sound.placed(step);
    },
    built(total) {
      trolley.finish();
      deck.set(trolley.position.x, 0.9, TROLLEY_Z);
      sparks.burst(deck, 46, 7, FLAG);
      play('built');
      jolt(0.12);
      if (now === 'run') overlay.rise(total === 1 ? 'First bookcase' : `Bookcase ${total}`, deck);
    },
    meatball(rider) {
      const at = riders.at(rider);
      trolley.snatch();
      sparks.burst(at, 26, 5.5, GRAVY);
      play('meatball');
      if (now === 'run') overlay.rise('Meatball +1', at);
    },
    whiff() { trolley.snatch(); play('whiff'); },
    jammed(rider, cause, need) {
      const at = riders.at(rider);
      riders.scatter(rider);
      if (cause === 'wrong') trolley.snatch();
      trolley.jolt();
      sparks.burst(at, 40, 7.5, SMASH);
      jolt(0.5);
      play('jam');
      if (now !== 'run') return;
      const left = MAX_JAMS - sim.jams;
      const what = cause === 'wrong' ? `Jammed: that was a ${NAMES[rider.kind === 'meatball' ? 'box' : rider.kind]}.` : `Jammed: you let the ${NAMES[need]} go by.`;
      if (left > 0) kit.hud.say(`${what} ${left === 1 ? 'One more jam ends the run.' : 'Two more jams end the run.'}`, 2.6);
    },
    restarted() { play('restart'); },
    failed() {
      // The title screen's own player never gets here; if it ever does, it just begins again.
      if (now !== 'run') { sim.start(); return; }
      finish();
    },
  });

  const record = () => {
    shown = {
      score: sim.score,
      progress: Math.max(shown.progress, sim.progress),
      health: sim.health,
      stats: {
        speed: Math.round(sim.speed * 100) / 100,
        lives: MAX_JAMS - sim.jams,
        jams: sim.jams,
        bookcases: sim.built,
        meatballs: sim.meatballs,
        partsPlaced: sim.parts,
        step: sim.step,
        lane: sim.lane,
        reach: Math.round(reachFor(sim.speed) * 100) / 100,
      },
    };
  };

  const finish = () => {
    now = 'after';
    since = 0;
    sound.play('fail');
    record();
    if (sim.score > best) { best = sim.score; kit.store.set('best', best); }
    const { kind, cause, need } = sim.lastJam;
    kit.end({
      won: false,
      title: 'The belt is jammed',
      reason: cause === 'wrong' ? `The last jam was a ${NAMES[kind]} when the bookcase needed a ${NAMES[need]}.` : `The last jam was a ${NAMES[need]} that went by ungrabbed.`,
      results: [
        { label: 'Bookcases built', value: String(sim.built) },
        { label: 'Meatballs caught', value: String(sim.meatballs) },
        { label: 'Parts grabbed', value: String(sim.parts) },
        { label: 'Top belt speed', value: `${(sim.speed / START_SPEED).toFixed(1)}x` },
        { label: 'Time on shift', value: `${Math.floor(sim.time / 60)}:${String(Math.floor(sim.time % 60)).padStart(2, '0')}` },
      ],
    });
  };

  /** Everything that moves, whoever is playing. */
  const animate = (dt: number) => {
    const stopped = sim.phase !== 'running';
    alarm += ((stopped ? 1 : 0) - alarm) * Math.min(1, dt * 12);
    riders.sync(sim.riders, sim.moved);
    riders.update(dt);
    trolley.update(dt, { lane: sim.lane, step: sim.step, speed: sim.speed, inReach: sim.under() !== null, stopped });
    hall.update(sim.moved, dt, alarm > 0.02 ? alarm : 0);
    sparks.update(dt);
    sound.update({ belt: sim.flow / START_SPEED, progress: sim.progress, tune: now === 'run' });
  };

  const refit = () => rig.fit(kit.hud.layout());
  let fittedTo = kit.hud.layout();
  /** Follow the kit's layout: it moves when the view turns or the touch buttons come up. */
  const follow = () => {
    const layout = kit.hud.layout();
    if (layout === fittedTo) return;
    if (layout.width !== fittedTo.width || layout.height !== fittedTo.height || Math.abs(layout.free.bottom - fittedTo.free.bottom) > 2) rig.fit(layout);
    fittedTo = layout;
  };

  const begin = (as: Scene) => {
    now = as;
    since = 0;
    riders.clear();
    trolley.reset();
    steer.reset();
    overlay.clear(kit.hud.canvas);
    sim.start();
  };

  const hint = (device: InputState['device']) => {
    kit.hud.say(device === 'touch' ? 'Drag on the left to change lane. Tap Grab as the part crosses the yellow line.'
      : device === 'gamepad' ? 'Left stick changes lane. Press A as the part crosses the yellow line.'
        : 'A and D change lane. Press Space or click as the part crosses the yellow line.', 5);
  };

  const game: Game = {
    scene,
    camera: rig.camera,
    start() {
      begin('run');
      best = Math.max(best, Math.floor(Number(kit.store.get('best')) || 0));
      hinted = false;
      shown = { score: 0, progress: 0, health: 1, stats: {} };
      record();
      kit.hud.counter('best', 'Best', String(best));
      rig.update(0, false);
    },
    update(dt: number, input: InputState) {
      if (!hinted) { hinted = true; hint(input.device); }
      const way = steer.step(dt, input);
      if (way !== 0 && sim.shift(way)) play('step');
      if (steer.grab(input)) sim.grab();
      sim.update(dt);
      if (now !== 'run') return; // the run just ended
      record();
      animate(dt);

      kit.hud.objective(sim.phase === 'running' ? `Grab a ${NAMES[sim.need]}` : 'Belt jammed');
      kit.hud.counter('speed', 'Belt speed', `${(sim.speed / START_SPEED).toFixed(1)}x`);
      kit.hud.counter('score', 'Score', String(sim.score));
      follow();
      rig.update(dt, false);
      rig.camera.updateMatrixWorld();
      overlay.draw(kit.hud.canvas, kit.hud.layout(), rig.camera, sim.step, sim.jams, dt);
    },
    idle(dt: number) {
      since += dt;
      if (now === 'run' || (now === 'after' && since > AFTER_SECONDS)) begin('title');
      if (now === 'after') overlay.clear(kit.hud.canvas);
      if (now === 'title') {
        // The hall works on behind the menu: the trolley fetches every part itself.
        const target = sim.target();
        if (target) {
          if (target.lane !== sim.lane && target.z > -sim.speed * 0.9) sim.shift(Math.sign(target.lane - sim.lane));
          if (target.lane === sim.lane && Math.abs(target.z) < 0.25) sim.grab();
        }
      }
      sim.update(dt);
      animate(dt);
      rig.update(dt, true);
    },
    snapshot() { return shown; },
    resize() { refit(); fittedTo = kit.hud.layout(); },
  };
  refit();
  sim.start();
  rig.update(0, true, true);
  return game;
}

export const gameDefinition: GameDefinition = {
  title: 'Flatpack Frenzy',
  tagline: 'Build bookcases faster than the belt.',
  briefing: 'Grab the part each bookcase needs as it crosses the line: sides, shelves, then the back panel. A wrong or missed part jams the belt, and three jams end the run.',
  theme: { accent: '#ffdb00', ink: '#ffffff', surface: '#0b2a47' },
  actions: { primary: 'Grab' },
  setup,
};
