// The things that ride the belt, each told apart by its outline first and its
// colour second: a long birch side panel, a short white shelf laid across, a
// wide dark back panel with fold lines, a deep cardboard box, a glass door the
// size of a side panel, a meatball, and a low sign that hangs in one lane.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import type { Kit } from '../platform/kit/types';
import type { Need, PartKind } from './tuning';
import { box, merged } from './shapes';
import type { Surfaces } from './surfaces';
import { lowSignTexture, stripeTexture } from './textures';

export type RiderKind = PartKind | 'meatball' | 'sign';
export type Piece = [THREE.BufferGeometry, THREE.Material];

/** Width, thickness and length of the three parts as they lie on the belt. */
export const SIDE = { w: 0.5, t: 0.1, l: 2.3 };
export const SHELF = { w: 1.5, t: 0.1, l: 0.46 };
export const BACK = { w: 1.66, t: 0.07, l: 2.3 };

export interface Parts {
  make(kind: RiderKind): THREE.Group;
  /** The shapes and materials a part is made of. */
  pieces(kind: RiderKind): Piece[];
  /** The see-through outline that shows where the next part goes. */
  ghost(kind: Need): THREE.Mesh;
  readonly ghostMaterial: THREE.MeshStandardMaterial;
}

/** A ball of mince: round, but not smooth. */
function lumpy(radius: number): THREE.BufferGeometry {
  const geometry = new THREE.SphereGeometry(radius, 40, 28);
  const place = geometry.getAttribute('position');
  const at = new THREE.Vector3();
  for (let i = 0; i < place.count; i += 1) {
    at.set(place.getX(i), place.getY(i), place.getZ(i));
    const n = Math.sin(at.x * 11 + 1) * Math.sin(at.y * 13 + 2) * Math.sin(at.z * 12 + 3) * 0.05 + Math.sin(at.x * 23) * Math.sin(at.y * 27 + 1) * Math.sin(at.z * 25) * 0.028;
    at.multiplyScalar(1 + n);
    place.setXYZ(i, at.x, at.y, at.z);
  }
  geometry.computeVertexNormals();
  return geometry;
}

export function createParts(kit: Kit, surfaces: Surfaces): Parts {
  const { grain, birch, white, walnut, kraft, steel } = surfaces;
  const tape = surfaces.paint(0x2f6fb0, 0.32, 0);
  const dark = surfaces.paint(0x2a2d31, 0.6, 0.2);
  const frame = surfaces.paint(0x8a1f18, 0.38, 0.1);
  const herb = surfaces.paint(0x5f8f35, 0.75, 0);
  const glass = new THREE.MeshStandardMaterial({ color: 0x9fdcf0, roughness: 0.05, metalness: 0.35, transparent: true, opacity: 0.58, bumpMap: grain, bumpScale: 0.05, envMapIntensity: 2.4 });
  const meat = new THREE.MeshStandardMaterial({ color: 0x7d4120, roughness: 0.6, bumpMap: grain, bumpScale: 4 });
  const gravy = new THREE.MeshStandardMaterial({ color: 0x4a2210, roughness: 0.12, bumpMap: grain, bumpScale: 0.6, envMapIntensity: 2 });
  const lowFace = new THREE.MeshStandardMaterial({ map: lowSignTexture(kit), roughness: 0.4, bumpMap: grain, bumpScale: 0.2, emissive: 0xff4a1a, emissiveIntensity: 0.14 });
  const warning = new THREE.MeshStandardMaterial({ color: 0xff3a20, emissive: 0xff2a10, emissiveIntensity: 2.6, roughness: 0.3, bumpMap: grain, bumpScale: 0.1 });
  const danger = new THREE.MeshStandardMaterial({
    map: stripeTexture(kit, '#ff3b1f', '#5c0d05'), color: 0xffffff, emissive: 0xff2a10, emissiveIntensity: 0.45, roughness: 0.8, transparent: true, opacity: 0.74, depthWrite: false, bumpMap: grain, bumpScale: 0.3,
  });

  const holes = (): THREE.BufferGeometry[] => {
    const list: THREE.BufferGeometry[] = [];
    for (let i = 0; i < 9; i += 1) for (const x of [-0.16, 0.16]) list.push(new THREE.CylinderGeometry(0.024, 0.024, 0.012, 8).translate(x, SIDE.t / 2 + 0.002, -0.92 + i * 0.23));
    return list;
  };
  const crumbs = (): THREE.BufferGeometry[] => {
    const list: THREE.BufferGeometry[] = [];
    for (let i = 0; i < 16; i += 1) {
      const a = i * 2.4;
      const y = 1 - (i + 0.5) / 8;
      const r = Math.sqrt(1 - y * y) * 0.515;
      list.push(box(0.07, 0.018, 0.035).rotateY(a).translate(Math.cos(a) * r, y * 0.515, Math.sin(a) * r));
    }
    return list;
  };
  const shapes: Record<RiderKind, Piece[]> = {
    side: [
      [new RoundedBoxGeometry(SIDE.w, SIDE.t, SIDE.l, 2, 0.02), birch],
      [merged([...holes(), box(SIDE.w + 0.01, 0.012, 0.05, 0, SIDE.t / 2 + 0.004)]), dark],
    ],
    shelf: [
      [new RoundedBoxGeometry(SHELF.w, SHELF.t, SHELF.l, 2, 0.02), white],
      [merged([-0.12, 0.12].flatMap((z) => [-1, 1].map((x) => new THREE.CylinderGeometry(0.022, 0.022, 0.1, 10).rotateZ(Math.PI / 2).translate((x * SHELF.w) / 2, 0, z)))), steel],
    ],
    back: [
      [new RoundedBoxGeometry(BACK.w, BACK.t, BACK.l, 1, 0.012), walnut],
      [merged([box(0.03, 0.01, BACK.l, -BACK.w / 6, BACK.t / 2 + 0.004), box(0.03, 0.01, BACK.l, BACK.w / 6, BACK.t / 2 + 0.004), box(BACK.w, 0.012, 0.05, 0, BACK.t / 2 + 0.004)]), white],
    ],
    box: [
      [new RoundedBoxGeometry(1.5, 0.42, 1.9, 2, 0.03), kraft],
      [merged([box(1.52, 0.43, 0.1, 0, 0.002, 0.72), box(1.52, 0.43, 0.1, 0, 0.002, -0.72)]), tape],
    ],
    door: [
      [merged([box(0.12, 0.12, 2.3, -0.3), box(0.12, 0.12, 2.3, 0.3), box(0.72, 0.12, 0.14, 0, 0, -1.08), box(0.72, 0.12, 0.14, 0, 0, 1.08), box(0.6, 0.12, 0.08)]), frame],
      [box(0.5, 0.05, 2.1), glass],
      [new THREE.SphereGeometry(0.075, 12, 8).translate(0.3, 0.11, 0.35), steel],
    ],
    meatball: [
      [lumpy(0.5), meat],
      [new THREE.SphereGeometry(0.525, 28, 12, 0, Math.PI * 2, 0, 0.95), gravy],
      [merged(crumbs()), herb],
    ],
    // The board and its rods lift clear once past the line. The last piece is the warning painted under it.
    sign: [
      [new RoundedBoxGeometry(1.62, 0.92, 0.1, 2, 0.04).translate(0, 0.78, 0), lowFace],
      [merged([box(0.05, 7, 0.05, -0.6, 4.7), box(0.05, 7, 0.05, 0.6, 4.7), box(1.7, 0.08, 0.16, 0, 1.27), box(1.7, 0.08, 0.16, 0, 0.29)]), frame],
      [merged([new THREE.CylinderGeometry(0.075, 0.09, 0.13, 14).translate(-0.74, 1.37, 0), new THREE.CylinderGeometry(0.075, 0.09, 0.13, 14).translate(0.74, 1.37, 0)]), warning],
      [new THREE.PlaneGeometry(1.9, 1.5).rotateX(-Math.PI / 2).translate(0, 0.02, 0), danger],
    ],
  };

  const ghostMaterial = new THREE.MeshStandardMaterial({
    color: 0xffdb00, emissive: 0xffc400, emissiveIntensity: 0.8, roughness: 0.5, transparent: true, opacity: 0.5, depthWrite: false, bumpMap: grain, bumpScale: 0.1,
  });

  return {
    ghostMaterial,
    make(kind) {
      const group = new THREE.Group();
      for (const [geometry, material] of shapes[kind]) {
        const mesh = new THREE.Mesh(geometry, material);
        mesh.castShadow = material !== glass && material !== danger && material !== herb && material !== dark;
        mesh.receiveShadow = true;
        group.add(mesh);
      }
      return group;
    },
    pieces(kind) { return shapes[kind]; },
    ghost(kind) { return new THREE.Mesh(shapes[kind][0][0], ghostMaterial); },
  };
}

/** How high the middle of a part sits when it lies on the belt. */
export const LIE: Record<RiderKind, number> = { side: 0.06, shelf: 0.06, back: 0.045, box: 0.22, door: 0.07, meatball: 0.5, sign: 0 };
/** Width and depth of the dark patch under each. */
export const PATCH: Record<RiderKind, [number, number]> = { side: [0.8, 2.7], shelf: [1.85, 0.8], back: [2, 2.7], box: [1.95, 2.4], door: [1.05, 2.7], meatball: [1.15, 1.15], sign: [0, 0] };
