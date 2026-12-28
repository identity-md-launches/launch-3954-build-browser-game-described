// The rest of the shift: a forklift that carries stock up and down the left
// aisle with its lamp turning, and a co-worker who walks the racks with a list.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { createFigure, type Pose } from './figure';
import { box, merged, painted } from './shapes';
import type { Surfaces } from './surfaces';

const FLOOR = -0.9;
const NEAR = 9;
const FAR = -46;

export interface Traffic {
  update(dt: number): void;
  /** 0 to 1: how close the forklift is, for its sound. */
  readonly nearness: number;
}

const still = (): Pose => ({ stride: 0, going: 0, side: false, hold: 0, reach: 0, cheer: 0, dismay: 0, look: 0, breath: 0 });

export function createTraffic(kit: Kit, scene: THREE.Scene, surfaces: Surfaces): Traffic {
  // ---- the forklift, front towards -z --------------------------------------
  const truck = new THREE.Group();
  scene.add(truck);
  const put = (geometry: THREE.BufferGeometry, material: THREE.Material, to: THREE.Object3D = truck): THREE.Mesh => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    to.add(mesh);
    return mesh;
  };
  const orange = 0xf0a010;
  const dark = 0x23282e;
  put(painted([
    [box(1.05, 0.42, 1.5, 0, 0.5, 0.1), orange],
    [box(1.0, 0.5, 0.55, 0, 0.92, 0.72), orange],
    [box(0.9, 0.1, 0.4, 0, 1.2, 0.72), dark],
    [box(0.62, 0.12, 0.5, 0, 0.78, 0.2), dark],
    [box(0.62, 0.46, 0.1, 0, 1.05, 0.46), dark],
    [box(0.9, 0.5, 0.12, 0, 0.9, -0.6), orange],
    [box(1.08, 0.08, 0.3, 0, 0.42, 0.7), 0x0058a3],
    [box(0.07, 1.25, 0.07, -0.46, 1.6, 0.6), dark], [box(0.07, 1.25, 0.07, 0.46, 1.6, 0.6), dark],
    [box(0.07, 1.4, 0.07, -0.46, 1.5, -0.56), dark], [box(0.07, 1.4, 0.07, 0.46, 1.5, -0.56), dark],
    [box(1.0, 0.06, 1.3, 0, 2.22, 0.02), dark],
  ]), surfaces.enamel);
  put(merged([box(0.1, 2.3, 0.12, -0.34, 1.3, -0.78), box(0.1, 2.3, 0.12, 0.34, 1.3, -0.78), box(0.78, 0.1, 0.12, 0, 2.4, -0.78), new THREE.TorusGeometry(0.17, 0.025, 8, 18).rotateX(-0.7).translate(0, 1.2, -0.36)]), surfaces.steel);
  const wheels = [-0.45, 0.62].map((z) => {
    const axle = put(merged([-0.5, 0.5].flatMap((x) => [
      new THREE.CylinderGeometry(0.27, 0.27, 0.2, 18).rotateZ(Math.PI / 2).translate(x, 0, 0),
      box(0.22, 0.3, 0.05, x, 0, 0),
    ])), surfaces.rubber);
    axle.position.set(0, 0.27, z);
    return axle;
  });
  const fork = new THREE.Group();
  truck.add(fork);
  put(merged([box(0.12, 0.05, 1.1, -0.26, 0.05, -1.4), box(0.12, 0.05, 1.1, 0.26, 0.05, -1.4), box(0.8, 0.5, 0.06, 0, 0.3, -0.88)]), surfaces.steel, fork);
  put(merged([box(1.2, 0.05, 1.1, 0, 0.12, -1.5), box(1.2, 0.05, 1.1, 0, 0.24, -1.5), box(0.12, 0.1, 1.1, -0.5, 0.18, -1.5), box(0.12, 0.1, 1.1, 0.5, 0.18, -1.5)]), surfaces.birch, fork);
  put(merged([box(1.1, 0.32, 1, 0, 0.43, -1.5), box(1.02, 0.32, 0.96, 0.03, 0.75, -1.5), box(1.08, 0.32, 0.98, -0.02, 1.07, -1.5)]), surfaces.kraft, fork);
  const beaconLook = new THREE.MeshStandardMaterial({ color: 0xff9a1a, emissive: 0xff8a10, emissiveIntensity: 1, roughness: 0.3, bumpMap: surfaces.grain, bumpScale: 0.1 });
  const beacon = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.1, 0.16, 14).translate(0, 2.33, 0.4), beaconLook);
  const headLook = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff0cc, emissiveIntensity: 3, roughness: 0.2, bumpMap: surfaces.grain, bumpScale: 0.1 });
  const heads = new THREE.Mesh(merged([box(0.16, 0.12, 0.06, -0.38, 2.12, -0.64), box(0.16, 0.12, 0.06, 0.38, 2.12, -0.64)]), headLook);
  truck.add(beacon, heads);
  const underTruck = surfaces.patch(2.2, 3.6, 0.7);
  underTruck.position.set(0, 0.012, -0.2);
  truck.add(underTruck);
  const driver = createFigure(surfaces, { shirt: 0xffdb00, trousers: 0x0058a3, cap: 0x0058a3, skin: 0x8a5a3c, hair: 0x1b1512 }, false);
  driver.root.scale.setScalar(0.72);
  const seat = new THREE.Group();
  seat.position.set(0, 0.32, 0.22);
  seat.add(driver.root);
  truck.add(seat);
  const driving = still();
  driving.hold = 0.75;

  // ---- the co-worker with the list -----------------------------------------
  const walker = createFigure(surfaces, { shirt: 0xffdb00, trousers: 0x0058a3, cap: 0xffdb00, skin: 0xe0ab85, hair: 0x9a4a1c });
  scene.add(walker.root);
  const ground = new THREE.Group();
  ground.position.set(-6.55, FLOOR, -9);
  scene.add(ground);
  ground.add(walker.root);
  const underWalker = surfaces.patch(1.1, 1, 0.55);
  underWalker.position.y = 0.012;
  ground.add(underWalker);
  const list = new THREE.Mesh(box(0.34, 0.03, 0.44), surfaces.white);
  list.position.set(-0.05, 1.32, -0.62);
  list.rotation.x = 0.7;
  walker.root.add(list);
  const walking = still();

  let clock = 0;
  let way = -1;
  let z = -14;
  let speed = 0;
  let rest = 0;
  let turn = 0;
  let near = 0;
  let walkZ = -9;
  let walkWay = -1;
  let facing = 0;
  let pause = 1.5;

  return {
    get nearness() { return near; },
    update(dt) {
      clock += dt;
      const calm = kit.reducedMotion;
      // Down the aisle, a wait out of sight, and back.
      if (rest > 0) { rest -= dt; speed = 0; if (rest <= 0) way = -way; } else {
        speed += (4.2 - speed) * Math.min(1, dt * 1.2);
        z += way * speed * dt;
        if (z > NEAR || z < FAR) { rest = 2.5 + Math.random() * 4; z = Math.max(FAR, Math.min(NEAR, z)); }
      }
      turn = way < 0 ? 0 : Math.PI;
      truck.position.set(-4.85, FLOOR + (calm ? 0 : Math.sin(clock * 21) * 0.008 * Math.min(1, speed)), z);
      truck.rotation.y = turn;
      for (const wheel of wheels) wheel.rotation.x -= (speed * dt) / 0.27;
      fork.position.y = 0.16 + Math.sin(clock * 0.35) * 0.1;
      beaconLook.emissiveIntensity = calm ? 1.4 : 0.5 + 3.6 * Math.pow(Math.max(0, Math.sin(clock * 6)), 3);
      near = rest > 0 ? 0 : Math.max(0, 1 - Math.abs(z - 2) / 24) * Math.min(1, speed / 3);
      driving.look = Math.sin(clock * 0.9) * 0.45;
      driving.breath = Math.sin(clock * 3);
      driver.pose(driving);

      // The co-worker walks a few bays, stops to read a shelf, and walks on.
      pause -= dt;
      const going = pause > 0 ? 0 : 1;
      if (pause < -3.2) {
        pause = 1.8 + Math.random() * 2;
        if (walkZ < -22) walkWay = 1; else if (walkZ > -3) walkWay = -1; else if (Math.random() < 0.3) walkWay = -walkWay;
      }
      walking.going += (going - walking.going) * Math.min(1, dt * 6);
      walkZ += walkWay * 1.35 * walking.going * dt;
      const wanted = going === 0 ? Math.PI / 2 : walkWay < 0 ? 0 : Math.PI;
      facing += (wanted - facing) * Math.min(1, dt * 5);
      ground.position.z = walkZ;
      ground.rotation.y = facing;
      walking.stride += dt * 6.4 * walking.going;
      walking.hold = 0.85;
      walking.look = going === 0 ? Math.sin(clock * 1.4) * 0.5 : 0;
      walking.breath = Math.sin(clock * 2.2);
      walker.pose(walking);
    },
  };
}
