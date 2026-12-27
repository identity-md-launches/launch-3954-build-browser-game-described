// What the player drives: a trolley at the end of the belt with a worker at its
// side, a yellow frame that reaches over the belt to grab with, and the
// bookcase going together on the deck. Finished bookcases stand up and line
// the right side of the hall.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { grainTexture, stripeTexture } from './textures';
import { BACK, SHELF, SIDE, type Parts } from './parts';
import { LATE_FROM, PLAN, TROLLEY_Z, laneX } from './tuning';

interface Slot { at: THREE.Vector3; turn: THREE.Quaternion }
interface Piece { group: THREE.Group; from: THREE.Vector3; fromTurn: THREE.Quaternion; t: number }
interface Case { root: THREE.Group; pieces: Piece[] }
interface Leaving { made: Case; t: number; from: THREE.Vector3; to: THREE.Vector3 }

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
  jolt(): void;
  /** Pushed against the edge of the belt. */
  bump(way: number): void;
  update(dt: number, state: TrolleyState): void;
}

const HOVER = 0.66;
const FLIGHT = 0.2;
const KEPT = 7;

const turned = (x: number, y: number, z: number): THREE.Quaternion => new THREE.Quaternion().setFromEuler(new THREE.Euler(x, y, z));

/** Where each part of PLAN ends up in a bookcase lying on its face. */
const SLOTS: Slot[] = [
  { at: new THREE.Vector3(-(SHELF.w / 2 + SIDE.t / 2), SIDE.w / 2 + 0.03, 0), turn: turned(0, 0, Math.PI / 2) },
  { at: new THREE.Vector3(SHELF.w / 2 + SIDE.t / 2, SIDE.w / 2 + 0.03, 0), turn: turned(0, 0, Math.PI / 2) },
  { at: new THREE.Vector3(0, SHELF.l / 2 + 0.04, -SIDE.l / 2 + 0.08), turn: turned(Math.PI / 2, 0, 0) },
  { at: new THREE.Vector3(0, SHELF.l / 2 + 0.04, 0), turn: turned(Math.PI / 2, 0, 0) },
  { at: new THREE.Vector3(0, SHELF.l / 2 + 0.04, SIDE.l / 2 - 0.08), turn: turned(Math.PI / 2, 0, 0) },
  { at: new THREE.Vector3(0, SIDE.w + 0.03 + BACK.t / 2, 0), turn: turned(0, 0, 0) },
];

export function createTrolley(kit: Kit, scene: THREE.Scene, parts: Parts): Trolley {
  const grain = grainTexture(kit);
  const material = (color: number, roughness: number, metalness = 0): THREE.MeshStandardMaterial =>
    new THREE.MeshStandardMaterial({ color, roughness, metalness, bumpMap: grain, bumpScale: 0.4 });
  const steel = material(0x99a5b0, 0.36, 0.7);
  const blue = material(0x0058a3, 0.6);
  const yellow = material(0xffdb00, 0.45);
  const skin = material(0xc98a62, 0.7);
  const dark = material(0x22262b, 0.7);
  const deckTop = material(0x4d5964, 0.75);
  const frameMaterial = new THREE.MeshStandardMaterial({ color: 0xffdb00, emissive: 0xffc800, emissiveIntensity: 0.35, roughness: 0.4, bumpMap: grain, bumpScale: 0.2 });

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

  // The deck and its wheels.
  solid(new THREE.BoxGeometry(1.98, 0.1, 2.7), deckTop, 0, -0.07, 0);
  solid(new THREE.BoxGeometry(2.08, 0.14, 0.1), blue, 0, -0.07, 1.36);
  solid(new THREE.BoxGeometry(2.08, 0.14, 0.1), blue, 0, -0.07, -1.36);
  const wheel = new THREE.CylinderGeometry(0.2, 0.2, 0.12, 16).rotateZ(Math.PI / 2);
  const wheels: THREE.Mesh[] = [];
  for (const x of [-0.85, 0.85]) for (const z of [-1.1, 1.1]) {
    solid(new THREE.BoxGeometry(0.1, 0.5, 0.1), steel, x, -0.36, z);
    wheels.push(solid(wheel, dark, x, -0.7, z));
  }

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

  // The band of belt a grab reaches, drawn across all three lanes.
  const bandMaterial = new THREE.MeshStandardMaterial({ color: 0xffdb00, emissive: 0xffdb00, emissiveIntensity: 0.25, transparent: true, opacity: 0.2, depthWrite: false, roughness: 0.9 });
  const band = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 2).rotateX(-Math.PI / 2), bandMaterial);
  band.position.y = 0.012;
  scene.add(band);
  // The late part of the window, in orange bars: a grab in here is worth more.
  const lateMap = stripeTexture(kit, '#ff7a1a', '#7a2a00');
  lateMap.repeat.set(9, 1);
  const lateMaterial = new THREE.MeshStandardMaterial({ map: lateMap, emissive: 0xff5a00, emissiveIntensity: 0.35, transparent: true, opacity: 0.6, depthWrite: false, roughness: 0.85 });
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
  const line = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 0.1).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xffdb00, emissive: 0xffdb00, emissiveIntensity: 0.7, roughness: 0.8 }));
  line.position.y = 0.016;
  scene.add(line);

  // The worker.
  const worker = new THREE.Group();
  worker.position.set(-1.42, -0.9, 0.25);
  root.add(worker);
  solid(new THREE.CapsuleGeometry(0.14, 0.62, 4, 10), blue, -0.15, 0.45, 0, worker);
  solid(new THREE.CapsuleGeometry(0.14, 0.62, 4, 10), blue, 0.15, 0.45, 0, worker);
  const torso = new THREE.Group();
  torso.position.y = 0.88;
  worker.add(torso);
  solid(new THREE.CapsuleGeometry(0.29, 0.5, 6, 14), yellow, 0, 0.42, 0, torso);
  solid(new THREE.BoxGeometry(0.42, 0.5, 0.1), blue, 0, 0.3, -0.26, torso);
  solid(new THREE.SphereGeometry(0.23, 18, 14), skin, 0, 1.12, 0, torso);
  solid(new THREE.SphereGeometry(0.25, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), blue, 0, 1.16, 0, torso);
  solid(new THREE.BoxGeometry(0.34, 0.04, 0.26), blue, 0, 1.17, -0.28, torso);
  const arms: THREE.Group[] = [];
  for (const x of [-0.36, 0.36]) {
    const shoulder = new THREE.Group();
    shoulder.position.set(x, 0.68, 0);
    torso.add(shoulder);
    solid(new THREE.CapsuleGeometry(0.09, 0.36, 4, 10), yellow, 0, -0.22, 0, shoulder);
    solid(new THREE.CapsuleGeometry(0.075, 0.22, 4, 10), skin, 0, -0.55, 0, shoulder);
    arms.push(shoulder);
  }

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
  for (let i = 0; i < KEPT + 2; i += 1) pool.push(buildCase());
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
  const settle = (made: Case) => made.pieces.forEach((piece, i) => {
    piece.group.visible = true;
    piece.t = 1;
    piece.group.position.copy(SLOTS[i].at);
    piece.group.quaternion.copy(SLOTS[i].turn);
  });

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
  let shaken = 0;
  let bumped = 0;
  let lit = 0;
  let lastLane = 1;
  const warm = new THREE.Color(0xffc800);
  const hot = new THREE.Color(0xff4a00);
  const paintWarm = new THREE.Color(0xffdb00);
  const paintHot = new THREE.Color(0xff5a08);
  let lean = 0;
  const scratch = new THREE.Vector3();
  layOut();

  return {
    position: root.position,
    reset() {
      leaving = [];
      sent = 0;
      current = 0;
      snatching = 0;
      shaken = 0;
      bumped = 0;
      lastLane = 1;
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
      leaving.push({ made, t: -FLIGHT * 1.1, from, to: new THREE.Vector3(5.35, -0.9 + SIDE.l / 2 + 0.02, -1.5 - place * 2.5) });
      sent += 1;
      current = (current + 1) % pool.length;
      leaving = leaving.filter((one) => one.made !== pool[current]);
      layOut();
    },
    snatch() { snatching = 1; },
    jolt() { shaken = 1; },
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
      worker.rotation.z = lean;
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
      frameMaterial.emissiveIntensity = late ? 1.3 : over ? 1.1 : 0.35 + state.heat * 0.35;
      // The frame swells in the orange as well as changing colour.
      frame.scale.setScalar(late ? 1.06 : 1);
      bandMaterial.opacity = over ? 0.34 : 0.18;
      band.scale.z = state.reach;
      lateMaterial.opacity = late ? 0.95 : 0.55;
      lateMaterial.emissiveIntensity = late ? 1.1 : 0.3 + state.heat * 0.3;
      lateBand.scale.z = state.reach * (1 - LATE_FROM);
      lateBand.position.z = (state.reach * (1 + LATE_FROM)) / 2;
      laneGlow.position.x = root.position.x;
      laneMaterial.opacity = state.stopped ? 0.08 : 0.3 + lit * 0.5;
      for (const one of arms) one.rotation.x = 1.15 + drop * 0.75 - shaken * 1.9;
      torso.rotation.x = -0.12 - drop * 0.22 + shaken * 0.2;
      torso.position.y = 0.88 + (state.stopped ? 0 : Math.abs(Math.sin(clock * 7)) * 0.03);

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
        if (t >= 1) settle(one.made);
        scratch.lerpVectors(one.from, one.to, k);
        one.made.root.position.set(scratch.x, scratch.y + Math.sin(t * Math.PI) * 2.4, scratch.z);
        one.made.root.rotation.x = (-Math.PI / 2) * k;
        one.made.root.rotation.y = -0.75 * k;
      }
      leaving = leaving.filter((one) => one.t < 1);
    },
  };
}
