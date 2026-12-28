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
// in warehouse.ts and racks.ts, who works in it in figure.ts and traffic.ts, the
// trolley and the bookcase in trolley.ts and shelves.ts, what rides the belt in
// parts.ts and riders.ts, what flies off it in effects.ts, how a frame is drawn
// in pipeline.ts, the card on the screen in overlay.ts, the sound in audio.ts.
import * as THREE from 'three';
import type { Game, GameDefinition, InputState, Kit, RunOptions, RunSnapshot } from '../platform/kit/types';
import { createSound, type SoundName } from './audio';
import { CameraRig } from './camera';
import { Effects } from './effects';
import { Overlay } from './overlay';
import { createParts } from './parts';
import { pilot } from './pilot';
import { Pipeline } from './pipeline';
import { RiderView } from './riders';
import { Sim, type JamCause, type Rider } from './sim';
import { Steer } from './steer';
import { createSurfaces } from './surfaces';
import { createTraffic } from './traffic';
import { createTrolley } from './trolley';
import { DIFFICULTY, MAX_JAMS, NAMES, START_SPEED, TROLLEY_Z, laneX, type Need } from './tuning';
import { buildWarehouse } from './warehouse';

/** The wrecked belt stays behind the end screen this long, then the hall goes back to work. */
const AFTER_SECONDS = 5;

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
  kit.renderer.toneMappingExposure = 1;
  const surfaces = createSurfaces(kit);
  const hall = buildWarehouse(kit, scene, surfaces);
  const traffic = createTraffic(kit, scene, surfaces);
  const parts = createParts(kit, surfaces);
  const riders = new RiderView(kit, scene, parts, surfaces);
  const effects = new Effects(kit, scene, surfaces);
  const sound = createSound(kit);
  const trolley = createTrolley(kit, scene, surfaces, parts, (at) => { effects.landed(at); sound.play('landed', 0.6, now === 'run' ? 1 : 0.4); });
  const rig = new CameraRig();
  const pipeline = new Pipeline(kit, scene, rig.camera);
  const overlay = new Overlay(kit);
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
  /** Low signs that have been called out already. */
  const warned = new Set<number>();
  let shown: RunSnapshot = { score: 0, progress: 0, health: 1, stats: {} };
  /** Words stand over the trolley, so that they never cover the line. */
  const deck = new THREE.Vector3();
  const onDeck = () => deck.set(trolley.position.x, 0.4, TROLLEY_Z + 1);

  /** side: -1 left to 1 right. Most sounds come from the trolley's lane. */
  const play = (name: SoundName, side = sim.lane - 1) => { if (now === 'run') sound.play(name, side * 0.55); };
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
      effects.grab(at, late);
      if (late) lean(0.12);
      if (now !== 'run') return;
      sound.placed(step, late, (rider.lane - 1) * 0.55);
      // A grab that raises the worth says so instead.
      if (late && sim.worth === worthShown) overlay.rise('Late grab', onDeck(), 'late', 0.7);
    },
    raised(worth) {
      effects.raised(onDeck());
      play('raised');
      if (now === 'run') overlay.rise(`Worth x${worth}`, deck, 'late');
    },
    built(total, points) {
      trolley.finish();
      onDeck();
      effects.built(deck, points);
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
      effects.meatball(at);
      play('meatball');
      if (now !== 'run') return;
      overlay.rise(`Meatball +${points}`, onDeck());
      count(deck);
    },
    dodged(rider, close) {
      play(close ? 'close' : 'passed', rider.lane - 1);
      if (!close) return;
      deck.set(laneX(rider.lane), 0.5, 0.3);
      effects.close(deck);
    },
    whiff() { trolley.snatch(); play('whiff'); },
    jammed(rider, cause, need) {
      const at = riders.at(rider);
      riders.scatter(rider);
      if (cause === 'wrong') trolley.snatch();
      trolley.jolt();
      if (cause === 'sign') at.y = 0.8;
      effects.jam(at);
      jolt(0.5);
      play('jam', rider.lane - 1);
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
    sound.play('fail', 0);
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
    riders.warm();
    const under = sim.under();
    const aim = !under ? 'nothing' : under.kind === sim.need && sim.isLate(under) ? 'late' : 'part';
    trolley.update(dt, { lane: sim.lane, step: sim.step, reach: sim.reach, aim, heat: sim.warmth, stopped });
    const red = alarm > 0.02 ? alarm : 0;
    hall.update(dt, { moved: sim.moved, alarm: red, heat: sim.warmth });
    traffic.update(dt);
    effects.update(dt, sim.moved);
    pipeline.update(dt, red, sim.warmth);
    // What is on its way is heard before it arrives: the meatball rolls, a low sign beeps.
    let rolling = 0;
    let coming: Rider | null = null;
    for (const rider of sim.riders) {
      if (rider.kind === 'meatball') {
        rolling = Math.max(rolling, 1 - Math.min(1, Math.abs(rider.z) / 26));
        if (rider.z > -26) effects.steam(riders.at(rider), dt);
      } else if (rider.kind === 'sign' && rider.z < 0 && rider.z > -sim.speed * 1.5 && !warned.has(rider.id)) coming = rider;
    }
    if (coming) { warned.add(coming.id); play('warn', coming.lane - 1); }
    sound.update({ belt: sim.flow / START_SPEED, progress: sim.progress, heat: sim.warmth, scene: now, rolling, truck: traffic.nearness, stopped });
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
    effects.clear();
    warned.clear();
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
    render(renderer: THREE.WebGLRenderer) { pipeline.render(renderer); },
    resize() { refit(); fittedTo = kit.hud.layout(); },
  };
  refit();
  sim.start();
  rig.update(0, true, true);
  return game;
}

export const gameDefinition: GameDefinition = {
  title: 'Flatpack Frenzy',
  tagline: 'Build BILLY before the belt beats you.',
  briefing: 'You work the returns belt at IKEA, and it never ends. Grab the sides, then the shelves, then the back panel as each one crosses the line. Every bookcase speeds the belt up. A wrong or missed part jams it, and three jams end the run.',
  theme: { accent: '#ffdb00', ink: '#ffffff', surface: '#0b2a47' },
  actions: { primary: 'Grab' },
  options: [DIFFICULTY],
  setup,
};
