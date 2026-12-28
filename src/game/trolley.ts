// What the player drives: a trolley at the end of the belt with a worker at its
// side, a yellow frame that reaches over the belt to grab with, and the
// bookcase going together on the deck. Finished bookcases stand up and line
// the right side of the hall.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { createFigure, type Pose } from './figure';
import { SIDE, type Parts } from './parts';
import { box, merged } from './shapes';
import { KEPT, Row, SLOTS } from './shelves';
import type { Surfaces } from './surfaces';
import { stripeTexture } from './textures';
import { LATE_FROM, PLAN, TROLLEY_Z, WHIFF_SECONDS, laneX } from './tuning';

interface Piece { group: THREE.Group; from: THREE.Vector3; fromTurn: THREE.Quaternion; t: number }
interface Case { root: THREE.Group; pieces: Piece[] }
interface Leaving { made: Case; place: number; t: number; from: THREE.Vector3; to: THREE.Vector3 }

/** aim: what the frame is over. 'late' is a part in the orange, where a grab adds to the streak. */
export type Aim = 'nothing' | 'part' | 'late';
/** heat: 0 to 1, how far the worth of a bookcase has been raised. */
export interface TrolleyState { lane: number; step: number; reach: number; aim: Aim; heat: number; stopped: boolean }

export interface Trolley {
  readonly position: THREE.Vector3;
  reset(): void;
  /** A part leaves the belt at that place and flies to where it belongs. */
  take(step: number, from: THREE.Vector3): void;
  /** The bookcase on the deck is done: send it off and lay out the next. */
  finish(): void;
  /** The frame comes down, whether or not it takes anything. */
  snatch(): void;
  /** It comes down on empty belt. */
  miss(): void;
  jolt(): void;
  /** Pushed against the edge of the belt. */
  bump(way: number): void;
  update(dt: number, state: TrolleyState): void;
}

const HOVER = 0.66;
const FLIGHT = 0.2;
/** Bookcases with parts of their own: the one on the deck and those in the air. The row draws the rest. */
const CASES = 4;

/** landed: a finished bookcase has come down in the row, at that place. */
export function createTrolley(kit: Kit, scene: THREE.Scene, surfaces: Surfaces, parts: Parts, landed: (at: THREE.Vector3) => void): Trolley {
  const { steel, rubber } = surfaces;
  const blue = surfaces.paint(0x0058a3, 0.38, 0.15);
  const grain = surfaces.grain;
  const frameMaterial = new THREE.MeshStandardMaterial({ color: 0xffdb00, emissive: 0xffc800, emissiveIntensity: 0.35, roughness: 0.35, bumpMap: grain, bumpScale: 0.2 });
  const row = new Row(kit, scene, surfaces, parts);

  const root = new THREE.Group();
  root.position.set(laneX(1), 0, TROLLEY_Z);
  scene.add(root);
  const solid = (geometry: THREE.BufferGeometry, look: THREE.Material, x: number, y: number, z: number, to: THREE.Object3D = root): THREE.Mesh => {
    const mesh = new THREE.Mesh(geometry, look);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    to.add(mesh);
    return mesh;
  };

  // The deck, its rim and handle, and its wheels.
  const deck = solid(new THREE.BoxGeometry(1.98, 0.1, 2.7), surfaces.plate, 0, -0.07, 0);
  deck.castShadow = true;
  solid(merged([box(2.08, 0.14, 0.1, 0, -0.07, 1.36), box(2.08, 0.14, 0.1, 0, -0.07, -1.36), box(0.06, 0.12, 2.7, -1.01, -0.07), box(0.06, 0.12, 2.7, 1.01, -0.07)]), blue, 0, 0, 0);
  solid(merged([
    new THREE.CylinderGeometry(0.035, 0.035, 0.9, 10).translate(-1.09, 0.32, 0.62), new THREE.CylinderGeometry(0.035, 0.035, 0.9, 10).translate(-1.09, 0.32, -0.1),
    new THREE.CylinderGeometry(0.04, 0.04, 0.86, 10).rotateX(Math.PI / 2).translate(-1.09, 0.76, 0.26),
    ...[-0.85, 0.85].flatMap((x) => [-1.1, 1.1].map((z) => box(0.1, 0.5, 0.1, x, -0.36, z))),
  ]), steel, 0, 0, 0);
  const wheel = merged([new THREE.CylinderGeometry(0.2, 0.2, 0.12, 20).rotateZ(Math.PI / 2), box(0.14, 0.22, 0.05), box(0.14, 0.05, 0.22)]);
  const wheels: THREE.Mesh[] = [];
  for (const x of [-0.85, 0.85]) for (const z of [-1.1, 1.1]) wheels.push(solid(wheel, rubber, x, -0.7, z));
  const under = surfaces.patch(3, 3.8, 0.75);
  under.position.y = -0.888;
  root.add(under);

  // The arm and the frame that grabs.
  const arm = new THREE.Group();
  root.add(arm);
  const reachBack = TROLLEY_Z - 1.2;
  for (const x of [-0.98, 0.98]) solid(new THREE.BoxGeometry(0.07, 0.07, reachBack - 1.2), steel, x, HOVER, -(1.2 + reachBack) / 2, arm);
  for (const x of [-0.98, 0.98]) solid(new THREE.BoxGeometry(0.07, 0.74, 0.07), steel, x, HOVER - 0.34, -1.25, arm);
  const frame = new THREE.Group();
  frame.position.set(0, HOVER, -TROLLEY_Z);
  arm.add(frame);
  for (const z of [-1.2, 1.2]) solid(new THREE.BoxGeometry(2.04, 0.1, 0.1), frameMaterial, 0, 0, z, frame);
  for (const x of [-0.98, 0.98]) solid(new THREE.BoxGeometry(0.1, 0.1, 2.5), frameMaterial, x, 0, 0, frame);
  // Four suction cups on sprung rods.
  const corners = [-0.8, 0.8].flatMap((x) => [-1.0, 1.0].map((z): [number, number] => [x, z]));
  solid(merged(corners.flatMap(([x, z]) => [new THREE.CylinderGeometry(0.03, 0.03, 0.26, 10).translate(x, -0.08, z), box(0.24, 0.05, 0.06, x + Math.sign(x) * 0.1, 0.02, z)])), steel, 0, 0, 0, frame);
  solid(merged(corners.map(([x, z]) => new THREE.CylinderGeometry(0.05, 0.12, 0.09, 14).translate(x, -0.24, z))), rubber, 0, 0, 0, frame);

  // The band of belt a grab reaches, drawn across all three lanes.
  const bandMaterial = new THREE.MeshStandardMaterial({ color: 0xffdb00, emissive: 0xffdb00, emissiveIntensity: 0.25, transparent: true, opacity: 0.2, depthWrite: false, roughness: 0.9, bumpMap: grain, bumpScale: 0.4 });
  const band = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 2).rotateX(-Math.PI / 2), bandMaterial);
  band.position.y = 0.012;
  scene.add(band);
  // The late part of the window, in orange bars: a grab in here is worth more.
  const lateMap = stripeTexture(kit, '#ff7a1a', '#7a2a00');
  lateMap.repeat.set(9, 1);
  const lateMaterial = new THREE.MeshStandardMaterial({ map: lateMap, emissive: 0xff5a00, emissiveIntensity: 0.35, transparent: true, opacity: 0.6, depthWrite: false, roughness: 0.7, bumpMap: grain, bumpScale: 0.4 });
  const lateBand = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 1).rotateX(-Math.PI / 2), lateMaterial);
  lateBand.position.y = 0.014;
  scene.add(lateBand);
  // The lane the trolley stands in, lit up the belt.
  const beam = new THREE.PlaneGeometry(1.94, 13).rotateX(-Math.PI / 2).translate(0, 0, -6.5);
  const beamColours: number[] = [];
  const beamPlace = beam.getAttribute('position');
  for (let i = 0; i < beamPlace.count; i += 1) { const k = 1 + beamPlace.getZ(i) / 13; beamColours.push(k, k, k); }
  beam.setAttribute('color', new THREE.Float32BufferAttribute(beamColours, 3));
  const laneMaterial = new THREE.MeshBasicMaterial({ color: 0x3f7fc0, vertexColors: true, transparent: true, opacity: 0.3, blending: THREE.AdditiveBlending, depthWrite: false });
  const laneGlow = new THREE.Mesh(beam, laneMaterial);
  laneGlow.position.y = 0.01;
  scene.add(laneGlow);
  const line = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 0.1).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xffdb00, emissive: 0xffd000, emissiveIntensity: 1.7, roughness: 0.6, bumpMap: grain, bumpScale: 0.2 }));
  line.position.y = 0.016;
  scene.add(line);

  // The worker, at the trolley's side.
  const worker = createFigure(surfaces, { shirt: 0xffdb00, trousers: 0x0058a3, cap: 0x0058a3, skin: 0xc98a62, hair: 0x5a3218 });
  const stand = new THREE.Group();
  stand.position.set(-1.5, -0.9, 0.35);
  stand.add(worker.root);
  root.add(stand);
  const underWorker = surfaces.patch(1.2, 1.1, 0.6);
  underWorker.position.set(-1.5, -0.886, 0.35);
  root.add(underWorker);
  const pose: Pose = { stride: 0, going: 0, side: true, hold: 1, reach: 0, cheer: 0, dismay: 0, look: 0, breath: 0 };

  // ---- bookcases -----------------------------------------------------------
  const buildCase = (): Case => {
    const holder = new THREE.Group();
    holder.rotation.order = 'YXZ';
    holder.visible = false;
    const pieces = PLAN.map((kind): Piece => {
      const group = parts.make(kind);
      group.visible = false;
      holder.add(group);
      return { group, from: new THREE.Vector3(), fromTurn: new THREE.Quaternion(), t: 1 };
    });
    return { root: holder, pieces };
  };
  const pool: Case[] = [];
  for (let i = 0; i < CASES; i += 1) pool.push(buildCase());
  let current = 0;
  let sent = 0;
  let leaving: Leaving[] = [];

  const layOut = () => {
    const made = pool[current];
    root.add(made.root);
    made.root.visible = true;
    made.root.position.set(0, 0, 0);
    made.root.rotation.set(0, 0, 0);
    made.root.scale.setScalar(1);
    for (const piece of made.pieces) { piece.group.visible = false; piece.t = 1; }
  };
  const ghosts = PLAN.map((kind, i) => {
    const mesh = parts.ghost(kind);
    mesh.position.copy(SLOTS[i].at);
    mesh.quaternion.copy(SLOTS[i].turn);
    mesh.visible = false;
    root.add(mesh);
    return mesh;
  });

  let clock = 0;
  let snatching = 0;
  /** Seconds until the frame can grab again after a miss. */
  let missed = 0;
  let shaken = 0;
  let bumped = 0;
  let lit = 0;
  let lastLane = 1;
  const warm = new THREE.Color(0xffc800);
  const hot = new THREE.Color(0xff4a00);
  const paintWarm = new THREE.Color(0xffdb00);
  const paintHot = new THREE.Color(0xff5a08);
  const cold = new THREE.Color(0x8fc4ff);
  const paintCold = new THREE.Color(0xdfeaf2);
  let lean = 0;
  let cheer = 0;
  let dismay = 0;
  const scratch = new THREE.Vector3();
  /** It has arrived: the row draws it from here on, and its own parts are free for the next one. */
  const land = (one: Leaving) => {
    one.made.root.position.copy(one.to);
    one.made.root.rotation.set(-Math.PI / 2, -0.75, 0);
    one.made.root.updateMatrixWorld(true);
    row.land(one.place, one.made.root.matrixWorld);
    one.made.root.visible = false;
    landed(one.to);
  };
  layOut();

  return {
    position: root.position,
    reset() {
      leaving = [];
      sent = 0;
      current = 0;
      snatching = 0;
      missed = 0;
      shaken = 0;
      bumped = 0;
      lastLane = 1;
      cheer = 0;
      dismay = 0;
      row.clear();
      for (const made of pool) made.root.visible = false;
      root.position.x = laneX(1);
      layOut();
    },
    take(step, from) {
      const piece = pool[current].pieces[step];
      piece.group.visible = true;
      piece.from.copy(from).sub(root.position);
      piece.fromTurn.identity();
      piece.t = 0;
      piece.group.position.copy(piece.from);
      snatching = 1;
    },
    finish() {
      const made = pool[current];
      const from = root.position.clone();
      scene.add(made.root);
      made.root.position.copy(from);
      const place = sent % KEPT;
      row.vacate(place);
      leaving.push({ made, place, t: -FLIGHT * 1.1, from, to: new THREE.Vector3(5.35, -0.9 + SIDE.l / 2 + 0.02, -1.2 - place * 2.4) });
      sent += 1;
      current = (current + 1) % pool.length;
      // Built faster than they land: the one whose parts are needed lands now.
      for (const one of leaving) if (one.made === pool[current]) { land(one); one.t = 1; }
      leaving = leaving.filter((one) => one.t < 1);
      cheer = 1;
      layOut();
    },
    snatch() { snatching = 1; },
    miss() { snatching = 1; missed = WHIFF_SECONDS; },
    jolt() { shaken = 1; cheer = 0; },
    bump(way) { bumped = way; },
    update(dt, state) {
      clock += dt;
      bumped *= Math.max(0, 1 - dt * 12);
      const goal = laneX(state.lane) + bumped * 0.3;
      if (state.lane !== lastLane) { lastLane = state.lane; lit = 1; }
      lit = Math.max(0, lit - dt * 4);
      const before = root.position.x;
      root.position.x += (goal - before) * (1 - Math.exp(-dt * 22));
      const speed = (root.position.x - before) / Math.max(dt, 0.001);
      lean += (Math.max(-0.16, Math.min(0.16, -speed * 0.012)) - lean) * Math.min(1, dt * 14);
      stand.rotation.z = lean;
      for (const one of wheels) one.rotation.x -= speed * dt * 0.6;

      snatching = Math.max(0, snatching - dt * 6.5);
      shaken = Math.max(0, shaken - dt * 1.6);
      // Down hard, up slower.
      const drop = snatching > 0.75 ? (1 - snatching) * 4 : snatching / 0.75;
      frame.position.y = HOVER - drop * 0.5;
      frame.rotation.z = shaken * Math.sin(clock * 50) * (kit.reducedMotion ? 0 : 0.06);
      const over = state.aim !== 'nothing' && !state.stopped;
      const late = state.aim === 'late' && !state.stopped;
      frameMaterial.emissive.copy(late ? hot : warm);
      frameMaterial.color.copy(late ? paintHot : paintWarm);
      frameMaterial.emissiveIntensity = late ? 2.6 : over ? 1.1 : 0.3 + state.heat * 0.35;
      // Down on nothing: a short cold light, faint beside the orange, for as long as it cannot grab again.
      if (missed > 0) {
        const pulse = kit.reducedMotion ? 0.6 : missed / WHIFF_SECONDS;
        frameMaterial.emissive.copy(warm).lerp(cold, Math.min(1, pulse * 1.6));
        frameMaterial.color.copy(paintWarm).lerp(paintCold, pulse);
        frameMaterial.emissiveIntensity = 0.3 + 0.6 * pulse;
        missed = Math.max(0, missed - dt);
      }
      // The frame swells in the orange as well as changing colour.
      frame.scale.setScalar(late ? 1.06 : 1);
      bandMaterial.opacity = over ? 0.26 : 0.14;
      band.scale.z = state.reach;
      lateMaterial.opacity = late ? 1 : 0.78;
      lateMaterial.emissiveIntensity = late ? 1.6 : 0.3 + state.heat * 0.4;
      lateBand.scale.z = state.reach * (1 - LATE_FROM);
      lateBand.position.z = (state.reach * (1 + LATE_FROM)) / 2;
      laneGlow.position.x = root.position.x;
      laneMaterial.opacity = state.stopped ? 0.08 : 0.3 + lit * 0.5;
      // Steps sideways with the trolley, reaches with the frame, jumps for a finished bookcase, holds the head in a jam.
      cheer = Math.max(0, cheer - dt * 1.7);
      dismay += ((state.stopped ? 1 : 0) - dismay) * Math.min(1, dt * 9);
      pose.stride += Math.min(Math.abs(speed), 14) * dt * 2.4;
      pose.going += ((Math.abs(speed) > 0.6 ? 1 : 0) - pose.going) * Math.min(1, dt * 18);
      pose.reach = drop;
      pose.cheer = Math.sin(Math.min(1, cheer * 1.6) * Math.PI * 0.5) * (cheer > 0 ? 1 : 0) * (1 - dismay);
      pose.hold = 1 - Math.max(pose.cheer, dismay);
      pose.dismay = dismay;
      pose.look = dismay > 0.3 && !kit.reducedMotion ? Math.sin(clock * 11) * 0.35 * dismay : Math.sin(clock * 0.8) * 0.15 - lean * 1.5;
      pose.breath = Math.sin(clock * 7);
      worker.pose(pose);
      row.update(dt);

      const glow = kit.reducedMotion ? 0.5 : 0.42 + 0.16 * Math.sin(clock * 9);
      parts.ghostMaterial.opacity = glow;
      ghosts.forEach((mesh, i) => { mesh.visible = i === state.step && !state.stopped; });

      const fly = (made: Case) => made.pieces.forEach((piece, i) => {
        if (piece.t >= 1) return;
        piece.t = Math.min(1, piece.t + dt / FLIGHT);
        const k = piece.t * piece.t * (3 - 2 * piece.t);
        const slot = SLOTS[i];
        piece.group.position.lerpVectors(piece.from, slot.at, k);
        piece.group.position.y += Math.sin(piece.t * Math.PI) * 0.9;
        piece.group.quaternion.slerpQuaternions(piece.fromTurn, slot.turn, k);
      });
      fly(pool[current]);
      for (const one of leaving) {
        fly(one.made);
        one.t += dt / 0.75;
        if (one.t <= 0) continue;
        const t = Math.min(1, one.t);
        const k = t * t * (3 - 2 * t);
        scratch.lerpVectors(one.from, one.to, k);
        one.made.root.position.set(scratch.x, scratch.y + Math.sin(t * Math.PI) * 2.4, scratch.z);
        one.made.root.rotation.x = (-Math.PI / 2) * k;
        one.made.root.rotation.y = -0.75 * k;
        if (t >= 1) land(one);
      }
      leaving = leaving.filter((one) => one.t < 1);
    },
  };
}
