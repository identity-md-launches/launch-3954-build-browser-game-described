// Flatpack Frenzy: a returns belt that never ends.
//
// Parts of a bookcase ride towards the player in three lanes. Step the trolley
// to the lane with the part the bookcase needs and grab it as it crosses the
// line: two sides, three shelves, the back panel. A wrong part, the right one
// let by, or a low sign in the trolley's lane jams the belt. A grab left late,
// in the orange, makes each bookcase worth more, until the next jam. Every
// finished bookcase speeds the belt up. Three jams end the run.
//
// This file joins the pieces. The rules are in sim.ts and tuning.ts, the hall
// in warehouse.ts, the trolley and the bookcase in trolley.ts, what rides the
// belt in parts.ts and riders.ts, the card on the screen in overlay.ts.
import * as THREE from 'three';
import type { Game, GameDefinition, InputState, Kit, RunOptions, RunSnapshot } from '../platform/kit/types';
import { createSound, type SoundName } from './audio';
import { CameraRig } from './camera';
import { Flash } from './flash';
import { Overlay } from './overlay';
import { createParts } from './parts';
import { pilot } from './pilot';
import { RiderView } from './riders';
import { Sim, type JamCause, type Rider } from './sim';
import { Sparks } from './sparks';
import { Steer } from './steer';
import { createTrolley } from './trolley';
import { DIFFICULTY, MAX_JAMS, NAMES, START_SPEED, TROLLEY_Z, laneX, type Need } from './tuning';
import { buildWarehouse } from './warehouse';

const WOOD = [0xe3b86c, 0xf4f3ee, 0xb98a55];
const FLAG = [0x0058a3, 0xffdb00, 0xffffff];
const EMBER = [0xff7a1a, 0xffb300, 0xfff0c0];
const GRAVY = [0x7d4120, 0xa8622f, 0xffdb00];
const SMASH = [0xc4281b, 0xffb300, 0xb98a55, 0x2a2d31];
/** The wrecked belt stays behind the end screen this long, then the hall goes back to work. */
const AFTER_SECONDS = 5;

const LIGHT = { grab: 0xffe08a, late: 0xff7a1a, built: 0xffdb00, meatball: 0xffb060, jam: 0xff2a1a, sign: 0xbfd8ff };
/** Seconds to the first part: time to read the hint on the first run, then straight back to it. */
const FIRST_ROW = 3.1;
const AGAIN_ROW = 1.8;
/** Where a new belt speed is called out: far up the belt, where the next parts come from. */
const UP_BELT = new THREE.Vector3(0, 1, -16);

const times = (speed: number): string => `${(speed / START_SPEED).toFixed(1)}x`;
const named = (rider: Rider): string => (rider.kind === 'meatball' || rider.kind === 'sign' ? 'low sign' : NAMES[rider.kind]);

type Scene = 'run' | 'after' | 'title';

function setup(kit: Kit): Game {
  const scene = new THREE.Scene();
  kit.renderer.toneMappingExposure = 1.02;
  const hall = buildWarehouse(kit, scene);
  const parts = createParts(kit);
  const riders = new RiderView(kit, scene, parts);
  const trolley = createTrolley(kit, scene, parts);
  const sparks = new Sparks(kit, scene);
  const flash = new Flash(kit, scene);
  const rig = new CameraRig();
  const overlay = new Overlay();
  const sound = createSound(kit);
  const steer = new Steer();

  let now: Scene = 'title';
  let since = 0;
  let best = 0;
  let runs = 0;
  let passedBest = false;
  let worthShown = 0;
  let hinted = false;
  /** Each of these is explained once, the first time it matters. */
  let toldLate = false;
  let toldSign = false;
  let alarm = 0;
  let shown: RunSnapshot = { score: 0, progress: 0, health: 1, stats: {} };
  /** Words stand over the trolley, so that they never cover the line. */
  const deck = new THREE.Vector3();
  const onDeck = () => deck.set(trolley.position.x, 0.4, TROLLEY_Z + 1);

  const play = (name: SoundName) => { if (now === 'run') sound.play(name); };
  const lean = (amount: number) => { if (!kit.reducedMotion) rig.kick(amount); };
  const jolt = (amount: number) => { if (!kit.reducedMotion) rig.jolt(amount); };

  const jamWords = (what: string, cause: JamCause, need: Need): string =>
    cause === 'wrong' ? `that was a ${what}` : cause === 'sign' ? 'a low sign hit the trolley' : `you let the ${NAMES[need]} go by`;

  /** The best score rises with the score, and is saved as it does. */
  const count = (at: THREE.Vector3) => {
    if (now !== 'run' || sim.score <= best) return;
    if (!passedBest && best > 0) { overlay.rise('New best', at); play('best'); }
    passedBest = true;
    best = sim.score;
    kit.store.set('best', best);
  };

  const sim: Sim = new Sim({
    grabbed(rider, step, timing) {
      const at = riders.at(rider);
      const late = timing === 'late';
      trolley.take(step, at);
      sparks.burst(at, late ? 26 : 12, late ? 6 : 3.4, late ? EMBER : WOOD);
      flash.at(at, late ? LIGHT.late : LIGHT.grab, late ? 1.7 : 1);
      if (late) lean(0.12);
      if (now !== 'run') return;
      sound.placed(step, late);
      // A grab that raises the worth says so instead.
      if (late && sim.worth === worthShown) overlay.rise('Late grab', onDeck(), 'late', 0.7);
    },
    raised(worth) {
      flash.at(onDeck(), LIGHT.late, 2);
      play('raised');
      if (now === 'run') overlay.rise(`Worth x${worth}`, deck, 'late');
    },
    built(total, points) {
      trolley.finish();
      onDeck();
      sparks.burst(deck, 40 + points * 8, 7 + points * 0.4, FLAG);
      flash.at(deck, LIGHT.built, 2.2);
      hall.surge(1);
      play('built');
      jolt(0.12);
      lean(0.3);
      if (now !== 'run') return;
      overlay.rise(`Bookcase +${points}`, deck);
      overlay.rise(`Belt ${times(sim.speed)}`, UP_BELT);
      count(deck);
      if (total === 1 && !toldLate) {
        toldLate = true;
        if (sim.lateGrabs < 3) kit.hud.say('Grab later, in the orange, and every bookcase is worth more. A jam ends the streak.', 5);
      }
    },
    meatball(rider, points) {
      const at = riders.at(rider);
      trolley.snatch();
      sparks.burst(at, 26, 5.5, GRAVY);
      flash.at(at, LIGHT.meatball, 1.8);
      play('meatball');
      if (now !== 'run') return;
      overlay.rise(`Meatball +${points}`, onDeck());
      count(deck);
    },
    dodged(rider, close) {
      play(close ? 'close' : 'passed');
      if (!close) return;
      deck.set(laneX(rider.lane), 0.5, 0.3);
      flash.at(deck, LIGHT.sign, 1.2);
      sparks.burst(deck, 8, 4, FLAG);
    },
    whiff() { trolley.snatch(); play('whiff'); },
    jammed(rider, cause, need) {
      const at = riders.at(rider);
      riders.scatter(rider);
      if (cause === 'wrong') trolley.snatch();
      trolley.jolt();
      if (cause === 'sign') at.y = 0.8;
      sparks.burst(at, 44, 7.5, SMASH);
      flash.at(at, LIGHT.jam, 3);
      jolt(0.5);
      play('jam');
      if (now !== 'run') return;
      if (worthShown > sim.worth) overlay.rise(`Worth back to x${sim.worth}`, onDeck(), 'bad');
      const left = MAX_JAMS - sim.jams;
      if (left > 0) kit.hud.say(`Jammed: ${jamWords(named(rider), cause, need)}. ${left === 1 ? 'One more jam ends the run.' : 'Two more jams end the run.'}`, 2.6);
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
        reach: Math.round(sim.reach * 100) / 100,
        worth: sim.worth,
        topWorth: sim.topWorth,
        lateGrabs: sim.lateGrabs,
        best,
      },
    };
  };

  const finish = () => {
    now = 'after';
    since = 0;
    sound.play('fail');
    record();
    const { kind, cause, need } = sim.lastJam;
    kit.end({
      won: false,
      title: 'The belt is jammed',
      reason: cause === 'sign' ? 'A low sign hit the trolley.' : cause === 'wrong' ? `You grabbed a ${NAMES[kind]}, not a ${NAMES[need]}.` : `You let a ${NAMES[need]} go by.`,
      results: [
        { label: 'Bookcases', value: String(sim.built) },
        { label: 'Top worth', value: `x${sim.topWorth}` },
        { label: 'Late grabs', value: String(sim.lateGrabs) },
        { label: 'Meatballs', value: String(sim.meatballs) },
        { label: 'Belt speed', value: times(sim.speed) },
        { label: 'Time', value: `${Math.floor(sim.time / 60)}:${String(Math.floor(sim.time % 60)).padStart(2, '0')}` },
      ],
    });
  };

  /** Everything that moves, whoever is playing. */
  const animate = (dt: number) => {
    const stopped = sim.phase !== 'running';
    alarm += ((stopped ? 1 : 0) - alarm) * Math.min(1, dt * 12);
    riders.sync(sim.riders, sim.moved);
    riders.update(dt);
    const under = sim.under();
    const aim = !under ? 'nothing' : under.kind === sim.need && sim.isLate(under) ? 'late' : 'part';
    trolley.update(dt, { lane: sim.lane, step: sim.step, reach: sim.reach, aim, heat: sim.warmth, stopped });
    hall.update(sim.moved, dt, alarm > 0.02 ? alarm : 0);
    sparks.update(dt);
    flash.update(dt);
    sound.update({ belt: sim.flow / START_SPEED, progress: sim.progress, heat: sim.warmth, tune: now === 'run' });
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

  const readOuts = () => {
    kit.hud.objective(sim.phase === 'running' ? `Grab a ${NAMES[sim.need]}` : 'Belt jammed');
    if (worthShown !== sim.worth) {
      // The meter's label says what filling it brings, so it is laid out again when that changes.
      worthShown = sim.worth;
      kit.hud.meter('late', '', null);
      kit.hud.meter('late', sim.atMost ? 'Top worth' : `To worth x${sim.worth + 1}`, sim.streak);
    } else kit.hud.meter('late', '', sim.streak);
    kit.hud.counter('speed', 'Belt', times(sim.speed));
    kit.hud.counter('worth', 'Worth', `x${sim.worth}`);
    kit.hud.counter('best', 'Best', String(best));
    kit.hud.counter('score', 'Score', String(sim.score));
  };

  const begin = (as: Scene, difficulty?: string, firstRow?: number) => {
    now = as;
    since = 0;
    riders.clear();
    flash.clear();
    trolley.reset();
    steer.reset();
    overlay.clear(kit.hud.canvas);
    sim.start(difficulty, firstRow);
  };

  const hint = (device: InputState['device']) => {
    kit.hud.say(device === 'touch' ? 'Drag on the left to change lane. Tap Grab as the part crosses the yellow line.'
      : device === 'gamepad' ? 'Left stick changes lane. Press A as the part crosses the yellow line.'
        : 'A and D change lane. Press Space or click as the part crosses the yellow line.', 5);
  };

  const game: Game = {
    scene,
    camera: rig.camera,
    start(options: RunOptions) {
      begin('run', options.shift, runs === 0 ? FIRST_ROW : AGAIN_ROW);
      runs += 1;
      best = Math.max(best, Math.floor(Number(kit.store.get('best')) || 0));
      hinted = runs > 2;
      passedBest = false;
      worthShown = 0;
      shown = { score: 0, progress: 0, health: 1, stats: {} };
      record();
      readOuts();
      rig.update(0, false);
    },
    update(dt: number, input: InputState) {
      if (!hinted) { hinted = true; hint(input.device); }
      const way = steer.step(dt, input);
      if (way !== 0) {
        if (sim.shift(way)) play('step'); else { trolley.bump(way); play('edge'); }
      }
      if (steer.grab(input)) sim.grab();
      sim.update(dt);
      if (now !== 'run') return; // the run just ended
      record();
      animate(dt);

      readOuts();
      if (!toldSign) {
        const sign = sim.riders.find((rider) => rider.kind === 'sign' && rider.z > -sim.speed * 3.2);
        if (sign) { toldSign = true; kit.hud.say('Low sign ahead. Be out of its lane when it reaches the line.', 3.5); }
      }
      follow();
      rig.update(dt, false);
      rig.camera.updateMatrixWorld();
      overlay.draw(kit.hud.canvas, kit.hud.layout(), rig.camera, sim.step, sim.jams, dt);
    },
    idle(dt: number) {
      since += dt;
      if (now === 'run' || (now === 'after' && since > AFTER_SECONDS)) begin('title');
      if (now === 'after') overlay.clear(kit.hud.canvas);
      if (now === 'title') pilot(sim); // The hall works on behind the menu.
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
  briefing: 'Grab the part each bookcase needs as it crosses the line: sides, shelves, then the back panel. A wrong or missed part jams the belt, and three jams end the run. Late grabs make each bookcase worth more.',
  theme: { accent: '#ffdb00', ink: '#ffffff', surface: '#0b2a47' },
  actions: { primary: 'Grab' },
  options: [DIFFICULTY],
  setup,
};
