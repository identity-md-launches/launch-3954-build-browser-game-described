// The place: a returns hall at night with racks down both sides, lamps over the
// aisles, a belt that comes out of a hatch at the far end with a row of lights
// chasing along it, and blue and yellow signs that ride a chain past the
// player faster than the belt runs.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import type { Kit } from '../platform/kit/types';
import { shaftMaterial } from './air';
import { buildRacks } from './racks';
import { box, merged } from './shapes';
import type { Surfaces } from './surfaces';
import { BELT_END, BELT_HALF, SPAWN_Z } from './tuning';
import { beadTexture, beltRelief, beltTexture, concreteGloss, concreteRelief, concreteTexture, glowTexture, hazardTexture, signTexture, walkwayTexture, type SignFace } from './textures';

export interface HallState { moved: number; alarm: number; heat: number }

export interface Warehouse {
  /** The belt has gone up a step: its arrows light and the glow runs down towards the player. */
  surge(strength: number): void;
  /** moved: how far the belt ran. alarm and heat are 0 to 1. */
  update(dt: number, state: HallState): void;
}

const FAR = SPAWN_Z - 1.5;
const BELT_LENGTH = BELT_END - FAR;
const TILE = 3.2;
const BEAD = 1.5;
const FLOOR = -0.9;
const SIGNS: SignFace[] = [
  { ground: 'blue', lines: ['IKEA'], oval: true },
  { ground: 'yellow', lines: ['RETURNS'] },
  { ground: 'blue', lines: ['BILLY'] },
  { ground: 'yellow', lines: ['HEJ!'] },
  { ground: 'blue', lines: ['AISLE', '24'] },
  { ground: 'yellow', lines: ['KEEP', 'LEFT'] },
  { ground: 'blue', lines: ['SELF', 'SERVE'] },
  { ground: 'yellow', lines: ['TACK!'] },
];

/** One sky for every surface: a dark hall with rows of strip lights and the colours of the racks. */
function hallLight(kit: Kit): THREE.Texture {
  const room = new THREE.Scene();
  room.background = new THREE.Color(0x1b2a3a);
  const panel = (w: number, h: number, d: number, x: number, y: number, z: number, r: number, g: number, b: number) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshBasicMaterial({ color: new THREE.Color(r, g, b) }));
    mesh.position.set(x, y, z);
    room.add(mesh);
  };
  for (const x of [-5, 5]) for (const z of [-9, -3, 3, 9]) panel(1.1, 0.1, 3.4, x, 6, z, 9, 7.6, 5.4);
  panel(1.4, 0.1, 18, 0, 7, 0, 3.6, 4.2, 5.2);
  panel(40, 0.1, 40, 0, -5, 0, 0.09, 0.11, 0.13);
  for (const x of [-9, 9]) { panel(0.4, 1.2, 30, x, 1.5, 0, 0.75, 0.36, 0.05); panel(0.4, 1, 30, x, -1.5, 0, 0.02, 0.12, 0.34); }
  const maker = new THREE.PMREMGenerator(kit.renderer);
  const map = maker.fromScene(room, 0.03).texture;
  maker.dispose();
  return map;
}

export function buildWarehouse(kit: Kit, scene: THREE.Scene, surfaces: Surfaces): Warehouse {
  const { grain, steel } = surfaces;
  const haze = new THREE.Color(0x22384e);
  scene.background = haze;
  scene.fog = new THREE.Fog(haze, 22, 60);
  scene.environment = hallLight(kit);
  scene.environmentIntensity = 0.5;

  // ---- light ---------------------------------------------------------------
  scene.add(new THREE.HemisphereLight(0xc4dcff, 0x4a4238, 0.62));
  const sun = new THREE.DirectionalLight(0xffe9c8, 2.35);
  sun.position.set(-6, 15, 5);
  sun.target.position.set(0, 0, -8);
  const shade = sun.shadow.camera;
  shade.left = -12; shade.right = 12; shade.top = 18; shade.bottom = -20; shade.near = 1; shade.far = 45;
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.03;
  // A warm lamp on the end of the belt, where the player looks.
  const work = new THREE.SpotLight(0xffe2b4, 26, 22, 0.62, 0.95, 1.6);
  work.position.set(0, 9, 4.5);
  work.target.position.set(0, 0, 0.6);
  // A cool one from behind the hatch, to edge what comes down the belt.
  const rim = new THREE.DirectionalLight(0x7fb4ff, 0.32);
  rim.position.set(4, 7, -20);
  scene.add(sun, sun.target, work, work.target, rim);
  let quality = '';
  let shafts: THREE.Mesh | null = null;
  const applyQuality = () => {
    quality = kit.quality;
    const size = quality === 'high' ? 2048 : 1024;
    sun.castShadow = quality !== 'low';
    // The edge light and the shafts are looks alone, so low quality does without them.
    rim.visible = quality !== 'low';
    if (shafts) shafts.visible = quality !== 'low';
    if (sun.shadow.mapSize.x !== size) {
      sun.shadow.mapSize.set(size, size);
      sun.shadow.map?.dispose();
      sun.shadow.map = null;
    }
  };

  const blue = surfaces.paint(0x0058a3, 0.36, 0.2);
  const orange = surfaces.paint(0xffb300, 0.42, 0.1);

  // ---- the floor -----------------------------------------------------------
  const tiled = (map: THREE.Texture): THREE.Texture => { map.repeat.set(9, 12); return map; };
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(72, 96).rotateX(-Math.PI / 2),
    new THREE.MeshStandardMaterial({ map: tiled(concreteTexture(kit)), color: 0x74818f, roughness: 0.78, roughnessMap: tiled(concreteGloss(kit)), bumpMap: tiled(concreteRelief(kit)), bumpScale: 1.4 }),
  );
  floor.position.set(0, FLOOR, -24);
  floor.receiveShadow = true;
  scene.add(floor);
  const walkway = walkwayTexture(kit);
  walkway.repeat.set(1, 14);
  const paintLook = new THREE.MeshStandardMaterial({ map: walkway, roughness: 0.6, bumpMap: grain, bumpScale: 0.6, transparent: true, opacity: 0.82, depthWrite: false });
  for (const x of [-6.95, -4.05, 4.05, 6.95]) {
    const stripe = new THREE.Mesh(new THREE.PlaneGeometry(0.13, 56).rotateX(-Math.PI / 2), paintLook);
    stripe.position.set(x, FLOOR + 0.008, -18);
    stripe.receiveShadow = true;
    scene.add(stripe);
  }

  // ---- the belt ------------------------------------------------------------
  const beltMap = beltTexture(kit);
  const beltBump = beltRelief(kit);
  for (const map of [beltMap, beltBump]) map.repeat.set(1, BELT_LENGTH / TILE);
  const beltMaterial = new THREE.MeshStandardMaterial({ map: beltMap, roughness: 0.68, bumpMap: beltBump, bumpScale: 2.2, emissive: 0xffc400, emissiveMap: beltMap, emissiveIntensity: 0 });
  const middle = (BELT_END + FAR) / 2;
  const belt = new THREE.Mesh(new THREE.PlaneGeometry(BELT_HALF * 2, BELT_LENGTH).rotateX(-Math.PI / 2), beltMaterial);
  belt.position.set(0, 0, middle);
  belt.receiveShadow = true;
  scene.add(belt);
  const hazardMap = hazardTexture(kit);
  hazardMap.repeat.set(1, BELT_LENGTH / 1.4);
  const hazard = new THREE.MeshStandardMaterial({ map: hazardMap, roughness: 0.5, bumpMap: grain, bumpScale: 0.3 });
  const beads = beadTexture(kit);
  beads.repeat.set(1, BELT_LENGTH / BEAD);
  const beadLook = new THREE.MeshStandardMaterial({ map: beads, emissive: 0xffc93a, emissiveMap: beads, emissiveIntensity: 2.4, roughness: 0.3, bumpMap: grain, bumpScale: 0.1 });
  for (const way of [-1, 1]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.5, BELT_LENGTH), blue);
    rail.position.set(way * (BELT_HALF + 0.13), -0.08, middle);
    rail.castShadow = true;
    rail.receiveShadow = true;
    const cap = new THREE.Mesh(new THREE.PlaneGeometry(0.2, BELT_LENGTH).rotateX(-Math.PI / 2), hazard);
    cap.position.set(way * (BELT_HALF + 0.13), 0.176, middle);
    cap.receiveShadow = true;
    const strip = new THREE.Mesh(new THREE.PlaneGeometry(0.09, BELT_LENGTH).rotateX(-Math.PI / 2), beadLook);
    strip.position.set(way * (BELT_HALF - 0.055), 0.03, middle);
    scene.add(rail, cap, strip);
  }
  // The box of the belt, its legs, and the motor on its flank.
  const bed = new THREE.Mesh(new THREE.BoxGeometry(BELT_HALF * 2 - 0.1, 0.3, BELT_LENGTH - 0.6), surfaces.plate);
  bed.position.set(0, -0.2, middle - 0.3);
  bed.castShadow = true;
  scene.add(bed);
  const at = new THREE.Matrix4();
  const legs = new THREE.InstancedMesh(merged([box(0.14, 0.7, 0.14, 0, 0.35, 0), box(0.34, 0.05, 0.34, 0, 0.025, 0)]), surfaces.many(steel), 22);
  for (let i = 0; i < 22; i += 1) legs.setMatrixAt(i, at.makeTranslation(i % 2 === 0 ? -3.3 : 3.3, FLOOR, 0.6 - Math.floor(i / 2) * 3.8));
  legs.castShadow = true;
  scene.add(legs);
  const under = surfaces.patch(8.6, BELT_LENGTH + 2, 0.8);
  under.position.set(0, FLOOR + 0.016, middle);
  scene.add(under);
  const roller = new THREE.Mesh(merged([new THREE.CylinderGeometry(0.3, 0.3, BELT_HALF * 2, 28).rotateZ(Math.PI / 2), ...[-2.6, -0.9, 0.9, 2.6].map((x) => new THREE.TorusGeometry(0.3, 0.018, 8, 26).rotateY(Math.PI / 2).translate(x, 0, 0)), box(0.1, 0.62, 0.05, 3.2), box(0.1, 0.62, 0.05, -3.2)]), steel);
  roller.position.set(0, -0.3, BELT_END);
  roller.castShadow = true;
  scene.add(roller);
  const motor = new THREE.Mesh(merged([box(0.5, 0.42, 0.7, 3.72, -0.25, 1.1), new THREE.CylinderGeometry(0.19, 0.19, 0.62, 18).rotateX(Math.PI / 2).translate(3.78, 0.06, 1.1), ...[0, 1, 2, 3].map((i) => new THREE.CylinderGeometry(0.225, 0.225, 0.04, 18).rotateX(Math.PI / 2).translate(3.78, 0.06, 0.9 + i * 0.13))]), orange);
  motor.castShadow = true;
  motor.receiveShadow = true;
  scene.add(motor);

  // ---- the hatch the parts come out of -------------------------------------
  const wall = new THREE.Mesh(new THREE.BoxGeometry(72, 9, 0.6), surfaces.paint(0x27435f, 0.8, 0));
  wall.position.set(0, 7.1, FAR - 0.2);
  const hatch = new THREE.Mesh(merged([box(BELT_HALF * 2 + 1.4, 0.6, 1, 0, 2.5), box(0.6, 3.4, 1, -BELT_HALF - 0.4, 0.8), box(0.6, 3.4, 1, BELT_HALF + 0.4, 0.8)]), orange);
  hatch.position.z = FAR + 0.4;
  const hatchSign = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 2.6), new THREE.MeshStandardMaterial({ map: signTexture(kit, { ground: 'yellow', lines: ['RETURNS'] }), roughness: 0.4, bumpMap: grain, bumpScale: 0.2 }));
  hatchSign.position.set(0, 4.5, FAR + 0.3);
  scene.add(wall, hatch, hatchSign);
  const strips = new THREE.InstancedMesh(new THREE.BoxGeometry(0.5, 2.3, 0.04).translate(0, -1.15, 0), new THREE.MeshStandardMaterial({ color: 0xa9c4d8, roughness: 0.2, bumpMap: grain, bumpScale: 0.3 }), 13);
  scene.add(strips);

  buildRacks(kit, scene, surfaces);

  // ---- the lamps over the aisles, their shafts and the pools they throw -----
  const lampSpots = [-1, 1].flatMap((way) => [4, -4, -12, -20, -28].map((z): [number, number] => [way * 5.3, z]));
  const shades = new THREE.InstancedMesh(merged([new THREE.CylinderGeometry(0.16, 0.66, 0.42, 24, 1, true), new THREE.CylinderGeometry(0.17, 0.17, 0.3, 16).translate(0, 0.34, 0), box(0.04, 3, 0.04, 0, 1.9)]), surfaces.paint(0x24506f, 0.35, 0.3), lampSpots.length);
  const bulbs = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.56, 0.56, 0.05, 24), new THREE.MeshBasicMaterial({ color: new THREE.Color(4, 3.4, 2.4), fog: false }), lampSpots.length);
  lampSpots.forEach(([x, z], i) => { shades.setMatrixAt(i, at.makeTranslation(x, 8.6, z)); bulbs.setMatrixAt(i, at.makeTranslation(x, 8.42, z)); });
  const { material: shaftLook, strength: shaftStrength } = shaftMaterial();
  shafts = new THREE.Mesh(merged(lampSpots.map(([x, z]) => new THREE.CylinderGeometry(0.6, 2.3, 9.2, 28, 1, true).translate(x, 3.75, z))), shaftLook);
  shafts.frustumCulled = false;
  const poolLook = new THREE.MeshBasicMaterial({ map: glowTexture(kit), color: 0xffcf96, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false });
  const pools = new THREE.InstancedMesh(new THREE.PlaneGeometry(6.6, 7.6).rotateX(-Math.PI / 2), poolLook, lampSpots.length);
  lampSpots.forEach(([x, z], i) => pools.setMatrixAt(i, at.makeTranslation(x, FLOOR + 0.02, z)));
  scene.add(shades, bulbs, shafts, pools);
  applyQuality();

  // ---- the signs on their chain -------------------------------------------
  const faces = SIGNS.map((face) => {
    const map = signTexture(kit, face);
    return new THREE.MeshStandardMaterial({ map, roughness: 0.32, bumpMap: grain, bumpScale: 0.15, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: 0.1 });
  });
  const board = new RoundedBoxGeometry(2.5, 1.56, 0.12, 2, 0.05);
  const face = new THREE.PlaneGeometry(2.38, 1.44).translate(0, 0, 0.065);
  const hanger = merged([box(0.05, 6, 0.05, -0.7, 3.7), box(0.05, 6, 0.05, 0.7, 3.7), box(1.7, 0.07, 0.1, 0, 0.82)]);
  const signs: THREE.Group[] = [];
  const spacing = 6.5;
  SIGNS.forEach((_, i) => {
    const group = new THREE.Group();
    const plate = new THREE.Mesh(board, i % 2 === 0 ? orange : blue);
    plate.castShadow = true;
    group.add(plate, new THREE.Mesh(face, faces[i]), new THREE.Mesh(hanger, steel));
    group.position.set(i % 2 === 0 ? -5.1 : 5.1, 2.9, 6 - i * spacing);
    signs.push(group);
    scene.add(group);
  });

  // ---- the warning lamps ---------------------------------------------------
  const lampMaterial = new THREE.MeshStandardMaterial({ color: 0x6a1712, emissive: 0xff2a1a, emissiveIntensity: 0, roughness: 0.18, bumpMap: grain, bumpScale: 0.1 });
  const lampLight = new THREE.PointLight(0xff3a24, 0, 16, 1.6);
  scene.add(lampLight);
  for (const way of [-1, 1]) {
    const x = way * (BELT_HALF + 0.5);
    const post = new THREE.Mesh(merged([new THREE.CylinderGeometry(0.07, 0.07, 1.9, 12).translate(0, 0.05, 0), new THREE.CylinderGeometry(0.24, 0.26, 0.08, 18).translate(0, 1, 0), new THREE.CylinderGeometry(0.2, 0.22, 0.06, 18).translate(0, -0.87, 0)]), steel);
    post.position.set(x, 0, -1.6);
    post.castShadow = true;
    const lamp = new THREE.Mesh(merged([new THREE.CylinderGeometry(0.19, 0.21, 0.26, 20), new THREE.SphereGeometry(0.19, 20, 8, 0, Math.PI * 2, 0, Math.PI / 2).translate(0, 0.13, 0)]), lampMaterial);
    lamp.position.set(x, 1.17, -1.6);
    lamp.castShadow = true;
    scene.add(post, lamp);
  }

  const calmBead = new THREE.Color(0xffc93a);
  const hotBead = new THREE.Color(0xff5a10);
  const jamBead = new THREE.Color(0xff1a10);
  const turn = new THREE.Quaternion();
  const side = new THREE.Vector3(1, 0, 0);
  const one = new THREE.Vector3(1, 1, 1);
  const place = new THREE.Vector3();
  let surging = 0;
  let surgeSize = 1;
  let blink = 0;
  let clock = 0;
  return {
    surge(strength) { surging = 1; surgeSize = strength; },
    update(dt, { moved, alarm, heat }) {
      if (quality !== kit.quality) applyQuality();
      const calm = kit.reducedMotion;
      clock += dt;
      surging = Math.max(0, surging - dt * 1.5);
      beltMaterial.emissiveIntensity = surging * surgeSize * (calm ? 0.5 : 1.7);
      beltMap.offset.y = (beltMap.offset.y + moved / TILE) % 1;
      beltBump.offset.y = beltMap.offset.y;
      beads.offset.y = (beads.offset.y + (moved * 1.5) / BEAD) % 1;
      beadLook.emissive.copy(calmBead).lerp(hotBead, heat).lerp(jamBead, alarm);
      beadLook.emissiveIntensity = 1.5 + heat * 1.6 + surging * (calm ? 0.5 : 3) + alarm;
      roller.rotation.x += moved / 0.3;
      signs.forEach((sign, i) => {
        sign.position.z += moved * 1.5;
        sign.rotation.x = calm ? 0 : Math.sin(sign.position.z * 0.7) * 0.05 - Math.min(0.16, moved * 0.35);
        if (sign.position.z > 9) sign.position.z -= SIGNS.length * spacing;
        // Each flashes as it goes by, and all of them when the belt speeds up.
        const by = Math.max(0, 1 - Math.abs(sign.position.z - 1) / 5);
        faces[i].emissiveIntensity = 0.1 + (calm ? 0 : by * 0.28 + surging * 0.5);
      });
      for (let i = 0; i < 13; i += 1) {
        turn.setFromAxisAngle(side, calm ? 0.1 : 0.16 + Math.sin(clock * 5 + i * 1.7) * 0.14);
        strips.setMatrixAt(i, at.compose(place.set((i - 6) * 0.54, 2.4, FAR + 0.2 + (i % 2) * 0.06), turn, one));
      }
      strips.instanceMatrix.needsUpdate = true;
      shaftStrength.value = 0.12 + (calm ? 0 : Math.sin(clock * 0.7) * 0.02);
      blink += dt * (calm ? 0 : 13);
      const lit = alarm > 0 ? alarm * (calm ? 0.8 : 0.55 + 0.45 * Math.sin(blink)) : 0;
      lampMaterial.emissiveIntensity = lit * 7;
      // One lamp does both: red over the line in a jam, or yellow running down the belt when it speeds up.
      if (lit > 0 || surging === 0) {
        lampLight.color.setHex(0xff3a24);
        lampLight.position.set(0, 3.2, 0.5);
        lampLight.intensity = lit * 34;
      } else {
        lampLight.color.setHex(0xffd23a);
        lampLight.position.set(0, 1.6, -30 * surging);
        lampLight.intensity = calm ? 0 : Math.sin(surging * Math.PI) * 40 * surgeSize;
      }
    },
  };
}
