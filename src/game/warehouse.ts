// The place: a returns hall with racks down both sides, a belt that comes out
// of a hatch at the far end, and blue and yellow signs that ride a chain past
// the player as fast as the belt runs.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { BELT_END, BELT_HALF, SPAWN_Z } from './tuning';
import { beltTexture, boxTexture, concreteTexture, grainTexture, hazardTexture, signTexture, type SignFace } from './textures';

export interface Warehouse {
  /** The belt has gone up a step: its arrows light and the glow runs down towards the player. */
  surge(strength: number): void;
  /** Moves the belt and the signs by that distance. alarm is 0 to 1. */
  update(moved: number, dt: number, alarm: number): void;
}

const FAR = SPAWN_Z - 1.5;
const BELT_LENGTH = BELT_END - FAR;
const TILE = 3.2;
const SIGNS: SignFace[] = [
  { ground: 'blue', lines: ['BILLY'] },
  { ground: 'yellow', lines: ['RETURNS'] },
  { ground: 'blue', lines: ['AISLE', '24'] },
  { ground: 'yellow', lines: ['HEJ!'] },
  { ground: 'blue', lines: ['SELF', 'SERVE'] },
  { ground: 'yellow', lines: ['KEEP', 'LEFT'] },
];

/** One sky for every surface: a dim hall with rows of strip lights. */
function hallLight(kit: Kit): THREE.Texture {
  const room = new THREE.Scene();
  room.background = new THREE.Color(0x26384a);
  const lamp = new THREE.MeshBasicMaterial({ color: new THREE.Color(5, 5.2, 5.6) });
  for (const x of [-5, 0, 5]) {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.1, 16), lamp);
    strip.position.set(x, 6, 0);
    room.add(strip);
  }
  const warm = new THREE.Mesh(new THREE.PlaneGeometry(40, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x6b6f72 }));
  warm.position.y = -5;
  room.add(warm);
  const maker = new THREE.PMREMGenerator(kit.renderer);
  const map = maker.fromScene(room, 0.05).texture;
  maker.dispose();
  return map;
}

export function buildWarehouse(kit: Kit, scene: THREE.Scene): Warehouse {
  const haze = new THREE.Color(0x31495f);
  scene.background = haze;
  scene.fog = new THREE.Fog(haze, 26, 62);
  scene.environment = hallLight(kit);
  scene.environmentIntensity = 0.55;

  scene.add(new THREE.HemisphereLight(0xdcebff, 0x5b554a, 0.9));
  const sun = new THREE.DirectionalLight(0xfff1d6, 2.3);
  sun.position.set(-6, 15, 5);
  sun.target.position.set(0, 0, -8);
  sun.castShadow = true;
  const mapSize = kit.quality === 'high' ? 2048 : 1024;
  sun.shadow.mapSize.set(mapSize, mapSize);
  const shade = sun.shadow.camera;
  shade.left = -12; shade.right = 12; shade.top = 18; shade.bottom = -20; shade.near = 1; shade.far = 45;
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.03;
  scene.add(sun, sun.target);

  const grain = grainTexture(kit);
  const steel = new THREE.MeshStandardMaterial({ color: 0x8c98a4, roughness: 0.4, metalness: 0.7, bumpMap: grain, bumpScale: 0.3 });
  const blue = new THREE.MeshStandardMaterial({ color: 0x0058a3, roughness: 0.5, metalness: 0.15, bumpMap: grain, bumpScale: 0.3 });
  const orange = new THREE.MeshStandardMaterial({ color: 0xffb300, roughness: 0.55, bumpMap: grain, bumpScale: 0.3 });

  const floorMap = concreteTexture(kit);
  floorMap.repeat.set(9, 12);
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(72, 96).rotateX(-Math.PI / 2),
    new THREE.MeshStandardMaterial({ map: floorMap, color: 0x8795a5, roughness: 0.62, bumpMap: grain, bumpScale: 0.6 }),
  );
  floor.position.set(0, -0.9, -24);
  floor.receiveShadow = true;
  scene.add(floor);

  // ---- the belt ------------------------------------------------------------
  const beltMap = beltTexture(kit);
  beltMap.repeat.set(1, BELT_LENGTH / TILE);
  const beltMaterial = new THREE.MeshStandardMaterial({ map: beltMap, roughness: 0.8, bumpMap: grain, bumpScale: 0.8, emissive: 0xffc400, emissiveMap: beltMap, emissiveIntensity: 0 });
  const belt = new THREE.Mesh(
    new THREE.PlaneGeometry(BELT_HALF * 2, BELT_LENGTH).rotateX(-Math.PI / 2),
    beltMaterial,
  );
  belt.position.set(0, 0, (BELT_END + FAR) / 2);
  belt.receiveShadow = true;
  scene.add(belt);
  const middle = (BELT_END + FAR) / 2;
  const hazardMap = hazardTexture(kit);
  hazardMap.repeat.set(1, BELT_LENGTH / 1.4);
  const hazard = new THREE.MeshStandardMaterial({ map: hazardMap, roughness: 0.6, bumpMap: grain, bumpScale: 0.3 });
  for (const way of [-1, 1]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.5, BELT_LENGTH), blue);
    rail.position.set(way * (BELT_HALF + 0.13), -0.08, middle);
    rail.castShadow = true;
    rail.receiveShadow = true;
    const cap = new THREE.Mesh(new THREE.PlaneGeometry(0.2, BELT_LENGTH).rotateX(-Math.PI / 2), hazard);
    cap.position.set(way * (BELT_HALF + 0.13), 0.176, middle);
    cap.receiveShadow = true;
    scene.add(rail, cap);
  }
  const roller = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, BELT_HALF * 2, 20).rotateZ(Math.PI / 2), steel);
  roller.position.set(0, -0.3, BELT_END);
  roller.castShadow = true;
  scene.add(roller);

  // The hatch the parts come out of.
  const wallMaterial = new THREE.MeshStandardMaterial({ color: 0x27435f, roughness: 0.8, bumpMap: grain, bumpScale: 1 });
  const wall = new THREE.Mesh(new THREE.BoxGeometry(72, 9, 0.6), wallMaterial);
  wall.position.set(0, 7.1, FAR - 0.2);
  const hatch = new THREE.Mesh(new THREE.BoxGeometry(BELT_HALF * 2 + 1.4, 0.6, 1), orange);
  hatch.position.set(0, 2.5, FAR + 0.4);
  const hatchSign = new THREE.Mesh(
    new THREE.PlaneGeometry(6.4, 2.6),
    new THREE.MeshStandardMaterial({ map: signTexture(kit, { ground: 'yellow', lines: ['RETURNS'] }), roughness: 0.5, bumpMap: grain, bumpScale: 0.2 }),
  );
  hatchSign.position.set(0, 4.5, FAR + 0.3);
  scene.add(wall, hatch, hatchSign);
  const strips = new THREE.InstancedMesh(new THREE.BoxGeometry(0.5, 2.3, 0.04), new THREE.MeshStandardMaterial({ color: 0xa9c4d8, roughness: 0.3, bumpMap: grain, bumpScale: 0.3 }), 13);
  const at = new THREE.Matrix4();
  for (let i = 0; i < 13; i += 1) strips.setMatrixAt(i, at.makeTranslation((i - 6) * 0.54, 1.3, FAR + 0.2 + (i % 2) * 0.06));
  scene.add(strips);

  // ---- the racks -----------------------------------------------------------
  const bays = kit.quality === 'low' ? 9 : 13;
  const levels = 3;
  const bay = 4;
  const posts = new THREE.InstancedMesh(new THREE.BoxGeometry(0.2, 9, 0.2), blue, (bays + 1) * 4);
  const beams = new THREE.InstancedMesh(new THREE.BoxGeometry(0.14, 0.26, bay), orange, bays * levels * 4);
  const cartons = new THREE.InstancedMesh(
    new THREE.BoxGeometry(1, 1, 1),
    new THREE.MeshStandardMaterial({ map: boxTexture(kit), roughness: 0.85, bumpMap: grain, bumpScale: 0.8 }),
    bays * levels * 2 * 3,
  );
  const tints = [0xffffff, 0xe9d6bd, 0xd8c3a5, 0x7fb0dc, 0xf6e08a];
  const tint = new THREE.Color();
  const place = new THREE.Vector3();
  const turn = new THREE.Quaternion();
  const size = new THREE.Vector3();
  let p = 0;
  let b = 0;
  let c = 0;
  for (const way of [-1, 1]) {
    for (let i = 0; i <= bays; i += 1) for (const x of [7.4, 9.8]) { posts.setMatrixAt(p, at.makeTranslation(way * x, 3.6, 7 - i * bay)); p += 1; }
    for (let i = 0; i < bays; i += 1) {
      const z = 7 - (i + 0.5) * bay;
      for (let level = 0; level < levels; level += 1) {
        const y = 0.5 + level * 2.6;
        for (const x of [7.4, 9.8]) { beams.setMatrixAt(b, at.makeTranslation(way * x, y, z)); b += 1; }
        for (let n = 0; n < 3; n += 1) {
          size.set(2.1, 0.8 + Math.random() * 1.15, 1 + Math.random() * 0.2);
          place.set(way * 8.6, y + 0.13 + size.y / 2, z + (n - 1) * 1.26);
          cartons.setMatrixAt(c, at.compose(place, turn, size));
          cartons.setColorAt(c, tint.setHex(tints[Math.floor(Math.random() * tints.length)]));
          c += 1;
        }
      }
    }
  }
  beams.castShadow = true;
  cartons.castShadow = true;
  cartons.receiveShadow = true;
  scene.add(posts, beams, cartons);

  // Strip lights under the roof.
  const glow = new THREE.InstancedMesh(new THREE.BoxGeometry(0.5, 0.1, 4), new THREE.MeshBasicMaterial({ color: 0xf4f8ff, fog: false }), 14);
  for (let i = 0; i < 14; i += 1) glow.setMatrixAt(i, at.makeTranslation(i % 2 === 0 ? -4.4 : 4.4, 10.5, 2 - Math.floor(i / 2) * 7));
  scene.add(glow);

  // ---- the signs on their chain -------------------------------------------
  const faces = SIGNS.map((face) => new THREE.MeshStandardMaterial({ map: signTexture(kit, face), roughness: 0.45, bumpMap: grain, bumpScale: 0.2 }));
  const board = new THREE.BoxGeometry(2.5, 1.56, 0.1);
  const signs: THREE.Group[] = [];
  const spacing = 6.5;
  const signCount = 8;
  for (let i = 0; i < signCount; i += 1) {
    const group = new THREE.Group();
    const face = faces[i % faces.length];
    const edge = i % 2 === 0 ? blue : orange;
    const plate = new THREE.Mesh(board, [edge, edge, edge, edge, face, edge]);
    plate.castShadow = true;
    const rod = new THREE.Mesh(new THREE.BoxGeometry(0.06, 6, 0.06), steel);
    rod.position.y = 3.7;
    group.add(plate, rod);
    group.position.set(i % 2 === 0 ? -5.1 : 5.1, 2.9, 6 - i * spacing);
    signs.push(group);
    scene.add(group);
  }

  let surging = 0;
  let surgeSize = 1;

  // ---- the warning lamps ---------------------------------------------------
  const lampMaterial = new THREE.MeshStandardMaterial({ color: 0x5a1512, emissive: 0xff2a1a, emissiveIntensity: 0, roughness: 0.35, bumpMap: grain, bumpScale: 0.1 });
  const lampLight = new THREE.PointLight(0xff3a24, 0, 16, 1.6);
  scene.add(lampLight);
  for (const way of [-1, 1]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 1.5, 10), steel);
    post.position.set(way * (BELT_HALF + 0.5), 0.3, -1.6);
    const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.36, 16), lampMaterial);
    lamp.position.set(way * (BELT_HALF + 0.5), 1.2, -1.6);
    lamp.castShadow = true;
    scene.add(post, lamp);
  }

  let blink = 0;
  return {
    surge(strength) { surging = 1; surgeSize = strength; },
    update(moved, dt, alarm) {
      surging = Math.max(0, surging - dt * 1.5);
      beltMaterial.emissiveIntensity = surging * surgeSize * (kit.reducedMotion ? 0.5 : 1.5);
      beltMap.offset.y = (beltMap.offset.y + moved / TILE) % 1;
      roller.rotation.x += moved / 0.3;
      for (const sign of signs) {
        sign.position.z += moved * 1.5;
        sign.rotation.x = Math.sin(sign.position.z * 0.7) * 0.05;
        if (sign.position.z > 9) sign.position.z -= signCount * spacing;
      }
      blink += dt * (kit.reducedMotion ? 0 : 13);
      const lit = alarm > 0 ? alarm * (kit.reducedMotion ? 0.8 : 0.55 + 0.45 * Math.sin(blink)) : 0;
      lampMaterial.emissiveIntensity = lit * 3.2;
      // One lamp does both: red over the line in a jam, or yellow running down the belt when it speeds up.
      if (lit > 0 || surging === 0) {
        lampLight.color.setHex(0xff3a24);
        lampLight.position.set(0, 3.2, 0.5);
        lampLight.intensity = lit * 34;
      } else {
        lampLight.color.setHex(0xffd23a);
        lampLight.position.set(0, 1.6, -30 * surging);
        lampLight.intensity = kit.reducedMotion ? 0 : Math.sin(surging * Math.PI) * 40 * surgeSize;
      }
    },
  };
}
