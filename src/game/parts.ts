// The things that ride the belt, each told apart by its outline first and its
// colour second: a long birch side panel, a short white shelf laid across, a
// wide dark back panel with fold lines, a deep cardboard box, a glass door the
// size of a side panel, a meatball, and a low sign that hangs in one lane.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import type { Kit } from '../platform/kit/types';
import type { Need, PartKind } from './tuning';
import { boxTexture, grainTexture, lowSignTexture, stripeTexture, woodTexture } from './textures';

export type RiderKind = PartKind | 'meatball' | 'sign';

/** Width, thickness and length of the three parts as they lie on the belt. */
export const SIDE = { w: 0.5, t: 0.1, l: 2.3 };
export const SHELF = { w: 1.5, t: 0.1, l: 0.46 };
export const BACK = { w: 1.66, t: 0.07, l: 2.3 };

export interface Parts {
  make(kind: RiderKind): THREE.Group;
  /** The see-through outline that shows where the next part goes. */
  ghost(kind: Need): THREE.Mesh;
  readonly ghostMaterial: THREE.MeshStandardMaterial;
}

function box(w: number, h: number, d: number, x = 0, y = 0, z = 0): THREE.BufferGeometry {
  return new THREE.BoxGeometry(w, h, d).translate(x, y, z);
}

function merged(list: THREE.BufferGeometry[]): THREE.BufferGeometry {
  const made = mergeGeometries(list);
  return made ?? list[0];
}

export function createParts(kit: Kit): Parts {
  const grain = grainTexture(kit);
  const standard = (map: THREE.Texture | null, color: number, roughness: number, bump = 0.6, metalness = 0): THREE.MeshStandardMaterial =>
    new THREE.MeshStandardMaterial({ map, color, roughness, metalness, bumpMap: grain, bumpScale: bump });

  const birch = standard(woodTexture(kit, '#e3b86c', '#8a5a1f'), 0xffffff, 0.55);
  const white = standard(woodTexture(kit, '#f4f3ee', '#c9c6bb'), 0xffffff, 0.42);
  const walnut = standard(woodTexture(kit, '#6d4630', '#2c170d'), 0xffffff, 0.72);
  const kraft = standard(boxTexture(kit), 0xffffff, 0.85, 1);
  const tape = standard(null, 0x2f6fb0, 0.4, 0.2);
  const dark = standard(null, 0x2a2d31, 0.6);
  const steel = standard(null, 0xaeb6be, 0.32, 0.2, 0.8);
  const frame = standard(null, 0x7a1f1a, 0.5);
  const glass = new THREE.MeshStandardMaterial({ color: 0x9fdcf0, roughness: 0.08, metalness: 0.3, transparent: true, opacity: 0.62, bumpMap: grain, bumpScale: 0.05 });
  const meat = standard(null, 0x7d4120, 0.62, 5);
  const gravy = standard(null, 0x4a2210, 0.2, 1);
  const lowFace = new THREE.MeshStandardMaterial({ map: lowSignTexture(kit), roughness: 0.45, bumpMap: grain, bumpScale: 0.2, emissive: 0xff4a1a, emissiveIntensity: 0.12 });
  const danger = new THREE.MeshStandardMaterial({
    map: stripeTexture(kit, '#ff3b1f', '#5c0d05'), color: 0xffffff, emissive: 0xff2a10, emissiveIntensity: 0.35, roughness: 0.8, transparent: true, opacity: 0.72, depthWrite: false,
  });

  const holes = (): THREE.BufferGeometry => {
    const list: THREE.BufferGeometry[] = [];
    for (let i = 0; i < 9; i += 1) for (const x of [-0.16, 0.16]) list.push(new THREE.CylinderGeometry(0.024, 0.024, 0.012, 8).translate(x, SIDE.t / 2 + 0.002, -0.92 + i * 0.23));
    return merged(list);
  };
  const shapes: Record<RiderKind, Array<[THREE.BufferGeometry, THREE.Material]>> = {
    side: [
      [new RoundedBoxGeometry(SIDE.w, SIDE.t, SIDE.l, 2, 0.02), birch],
      [merged([holes(), box(SIDE.w + 0.01, 0.012, 0.05, 0, SIDE.t / 2 + 0.004)]), dark],
    ],
    shelf: [
      [new RoundedBoxGeometry(SHELF.w, SHELF.t, SHELF.l, 2, 0.02), white],
      [merged([box(0.03, 0.05, 0.05, -SHELF.w / 2, 0, 0.12), box(0.03, 0.05, 0.05, SHELF.w / 2, 0, 0.12), box(0.03, 0.05, 0.05, -SHELF.w / 2, 0, -0.12), box(0.03, 0.05, 0.05, SHELF.w / 2, 0, -0.12)]), steel],
    ],
    back: [
      [new THREE.BoxGeometry(BACK.w, BACK.t, BACK.l), walnut],
      [merged([box(0.03, 0.01, BACK.l, -BACK.w / 6, BACK.t / 2 + 0.004), box(0.03, 0.01, BACK.l, BACK.w / 6, BACK.t / 2 + 0.004), box(BACK.w, 0.012, 0.05, 0, BACK.t / 2 + 0.004)]), white],
    ],
    box: [
      [new THREE.BoxGeometry(1.5, 0.42, 1.9), kraft],
      [merged([box(1.52, 0.43, 0.1, 0, 0.002, 0.72), box(1.52, 0.43, 0.1, 0, 0.002, -0.72)]), tape],
    ],
    door: [
      [merged([box(0.12, 0.12, 2.3, -0.3), box(0.12, 0.12, 2.3, 0.3), box(0.72, 0.12, 0.14, 0, 0, -1.08), box(0.72, 0.12, 0.14, 0, 0, 1.08), box(0.6, 0.12, 0.08)]), frame],
      [box(0.5, 0.05, 2.1), glass],
      [new THREE.SphereGeometry(0.075, 12, 8).translate(0.3, 0.11, 0.35), steel],
    ],
    meatball: [
      [new THREE.IcosahedronGeometry(0.5, 4), meat],
      [new THREE.SphereGeometry(0.506, 20, 8, 0, Math.PI * 2, 0, 0.95), gravy],
    ],
    // The board and its rods lift clear once past the line. The last piece is the warning painted under it.
    sign: [
      [new THREE.BoxGeometry(1.62, 0.92, 0.1).translate(0, 0.78, 0), lowFace],
      [merged([box(0.05, 7, 0.05, -0.6, 4.7), box(0.05, 7, 0.05, 0.6, 4.7), box(1.7, 0.08, 0.16, 0, 1.27), box(1.7, 0.08, 0.16, 0, 0.29)]), frame],
      [new THREE.PlaneGeometry(1.9, 1.5).rotateX(-Math.PI / 2).translate(0, 0.02, 0), danger],
    ],
  };

  const ghostMaterial = new THREE.MeshStandardMaterial({
    color: 0xffdb00, emissive: 0xffc400, emissiveIntensity: 0.7, roughness: 0.5, transparent: true, opacity: 0.5, depthWrite: false,
  });

  return {
    ghostMaterial,
    make(kind) {
      const group = new THREE.Group();
      for (const [geometry, material] of shapes[kind]) {
        const mesh = new THREE.Mesh(geometry, material);
        mesh.castShadow = material !== glass && material !== danger;
        mesh.receiveShadow = true;
        group.add(mesh);
      }
      return group;
    },
    ghost(kind) { return new THREE.Mesh(shapes[kind][0][0], ghostMaterial); },
  };
}

/** How high the middle of a part sits when it lies on the belt. */
export const LIE: Record<RiderKind, number> = { side: 0.06, shelf: 0.06, back: 0.045, box: 0.22, door: 0.07, meatball: 0.5, sign: 0 };
