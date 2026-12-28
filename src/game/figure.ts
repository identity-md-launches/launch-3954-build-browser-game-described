// A person of the hall, built from jointed pieces: hips, knees, shoulders,
// elbows and a head that turns. Seen mostly from behind, so the back carries
// the detail: crossed straps, a pocket, hair under a cap.
import * as THREE from 'three';
import { ball, box, limb, painted } from './shapes';
import type { Surfaces } from './surfaces';

export interface FigureLook { shirt: number; trousers: number; cap: number; skin: number; hair: number }

/** All 0 to 1 unless said. stride is a running count of steps, side turns the steps sideways. */
export interface Pose { stride: number; going: number; side: boolean; hold: number; reach: number; cheer: number; dismay: number; look: number; breath: number }

export interface Figure { readonly root: THREE.Group; pose(p: Pose): void }

const BOOT = 0x2b2623;
const GLOVE = 0xd8dde2;

export function createFigure(surfaces: Surfaces, look: FigureLook, shadow = true): Figure {
  const root = new THREE.Group();
  const add = (geometry: THREE.BufferGeometry, to: THREE.Object3D): void => {
    const mesh = new THREE.Mesh(geometry, surfaces.cloth);
    mesh.castShadow = shadow;
    mesh.receiveShadow = shadow;
    to.add(mesh);
  };
  const joint = (x: number, y: number, z: number, to: THREE.Object3D): THREE.Group => {
    const group = new THREE.Group();
    group.position.set(x, y, z);
    to.add(group);
    return group;
  };

  const hips: THREE.Group[] = [];
  const knees: THREE.Group[] = [];
  for (const way of [-1, 1]) {
    const hip = joint(way * 0.15, 0.88, 0, root);
    add(painted([[limb(0.145, 0.26, 0, -0.2, 0), look.trousers]]), hip);
    const knee = joint(0, -0.42, 0, hip);
    add(painted([
      [limb(0.12, 0.24, 0, -0.16, 0), look.trousers],
      [box(0.2, 0.13, 0.36, 0, -0.38, -0.06), BOOT],
      [box(0.22, 0.05, 0.38, 0, -0.44, -0.06), 0xe8e2d4],
    ]), knee);
    hips.push(hip);
    knees.push(knee);
  }

  const torso = joint(0, 0.88, 0, root);
  add(painted([
    [limb(0.28, 0.42, 0, 0.44, 0), look.shirt],
    [limb(0.295, 0.06, 0, 0.12, 0), look.trousers],
    [box(0.44, 0.4, 0.08, 0, 0.36, -0.25), look.trousers],
    [box(0.24, 0.16, 0.03, 0, 0.42, -0.3), look.shirt],
    // The straps cross on the back; the pocket has a tape measure in it.
    [box(0.07, 0.62, 0.03).rotateZ(0.42).translate(0, 0.52, 0.285), look.trousers],
    [box(0.07, 0.62, 0.03).rotateZ(-0.42).translate(0, 0.52, 0.283), look.trousers],
    [box(0.16, 0.14, 0.04, 0.13, 0.13, 0.285), 0x003f78],
    [box(0.07, 0.1, 0.05, 0.13, 0.19, 0.3), 0xe23b2a],
    [box(0.5, 0.05, 0.5, 0, 0.0, 0), 0x3a2a1c],
  ]), torso);

  const neck = joint(0, 0.92, 0, torso);
  add(painted([
    [limb(0.09, 0.08, 0, 0, 0), look.skin],
    [ball(0.225, 0, 0.24, 0, 20), look.skin],
    [ball(0.05, 0, 0.22, -0.225, 10), look.skin],
    [ball(0.05, -0.22, 0.23, 0, 8), look.skin],
    [ball(0.05, 0.22, 0.23, 0, 8), look.skin],
    [ball(0.03, -0.085, 0.28, -0.2, 8), 0x1c1a18],
    [ball(0.03, 0.085, 0.28, -0.2, 8), 0x1c1a18],
    [new THREE.TorusGeometry(0.07, 0.014, 6, 12, Math.PI).rotateZ(Math.PI).translate(0, 0.17, -0.205), 0x7a2c20],
    // Hair at the back, and a tail of it through the cap.
    [new THREE.SphereGeometry(0.24, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.62).rotateX(0.55).translate(0, 0.235, 0.012), look.hair],
    [limb(0.06, 0.16, 0, 0.12, 0.27), look.hair],
    [new THREE.SphereGeometry(0.255, 20, 10, 0, Math.PI * 2, 0, Math.PI * 0.46).translate(0, 0.27, 0), look.cap],
    [new THREE.CylinderGeometry(0.2, 0.22, 0.035, 18, 1, false, Math.PI * 0.5, Math.PI).translate(0, 0.3, -0.16), look.cap],
    [ball(0.03, 0, 0.525, 0, 8), 0xffdb00],
    [box(0.18, 0.09, 0.02, 0, 0.36, -0.245), 0xffdb00],
  ]), neck);

  const shoulders: THREE.Group[] = [];
  const elbows: THREE.Group[] = [];
  for (const way of [-1, 1]) {
    const shoulder = joint(way * 0.345, 0.72, 0, torso);
    add(painted([[limb(0.1, 0.22, 0, -0.14, 0), look.shirt], [limb(0.105, 0.02, 0, -0.27, 0), look.trousers]]), shoulder);
    const elbow = joint(0, -0.32, 0, shoulder);
    add(painted([[limb(0.072, 0.2, 0, -0.13, 0), look.skin], [ball(0.1, 0, -0.32, 0, 10), GLOVE], [limb(0.03, 0.05, way * -0.08, -0.32, -0.02), GLOVE]]), elbow);
    shoulders.push(shoulder);
    elbows.push(elbow);
  }

  return {
    root,
    pose(p) {
      const swing = Math.sin(p.stride) * p.going;
      for (let i = 0; i < 2; i += 1) {
        const way = i === 0 ? -1 : 1;
        const step = swing * way;
        const lift = Math.max(0, Math.cos(p.stride) * way) * p.going;
        hips[i].rotation.set(p.side ? lift * 0.55 : step * 0.65 + lift * 0.2, 0, p.side ? step * 0.38 + way * 0.04 : way * 0.03);
        knees[i].rotation.x = -lift * (p.side ? 1.1 : 0.8) - p.cheer * 0.3;
        const arm = p.hold * 0.95 + p.reach * 0.75 + (1 - p.hold) * -step * 0.55;
        const up = p.cheer * 1.75 + p.dismay * 1.45;
        shoulders[i].rotation.set(arm + up, 0, way * (0.1 + p.cheer * 0.35 + p.dismay * 0.45));
        elbows[i].rotation.x = Math.max(0.05, 0.45 * p.hold - p.reach * 0.35 - p.cheer * 0.35) + p.dismay * 1.35;
        elbows[i].rotation.z = -way * p.dismay * 0.5;
      }
      const hop = Math.abs(Math.sin(p.cheer * Math.PI * 1.5)) * 0.24 * p.cheer;
      root.position.y = hop;
      torso.position.y = 0.88 + p.breath * 0.022 - Math.abs(swing) * 0.02 - p.dismay * 0.05;
      torso.rotation.x = -0.12 * p.hold - p.reach * 0.26 - p.dismay * 0.1 + p.cheer * 0.12;
      neck.rotation.set(-p.reach * 0.12 - p.dismay * 0.35 + p.cheer * 0.25, p.look, p.breath * 0.02);
    },
  };
}
