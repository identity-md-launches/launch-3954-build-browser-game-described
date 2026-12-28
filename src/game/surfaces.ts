// The materials every object shares, so that one look runs through the hall.
// Each has its own roughness and its own relief: wood grain, woven cloth,
// brushed steel, sprayed paint, corrugated board, ribbed rubber, tread plate.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { boardRelief, boxTexture, brushedRelief, grainTexture, plateRelief, softPatch, weaveRelief, woodTexture } from './textures';

export interface Surfaces {
  readonly grain: THREE.Texture;
  readonly birch: THREE.MeshStandardMaterial;
  readonly white: THREE.MeshStandardMaterial;
  readonly walnut: THREE.MeshStandardMaterial;
  readonly kraft: THREE.MeshStandardMaterial;
  readonly steel: THREE.MeshStandardMaterial;
  readonly rubber: THREE.MeshStandardMaterial;
  readonly plate: THREE.MeshStandardMaterial;
  /** Cloth and skin: the colour is painted into the shape. */
  readonly cloth: THREE.MeshStandardMaterial;
  /** Machine paint: the colour is painted into the shape. */
  readonly enamel: THREE.MeshStandardMaterial;
  paint(colour: number, roughness?: number, metalness?: number): THREE.MeshStandardMaterial;
  /** The same look for an instanced mesh. One material used both ways would look its shader up again at every draw. */
  many(material: THREE.Material): THREE.Material;
  /** A soft dark patch for the ground under something, that wide and deep. */
  patch(w: number, d: number, strength?: number): THREE.Mesh;
}

export function createSurfaces(kit: Kit): Surfaces {
  const grain = grainTexture(kit);
  const fibre = woodTexture(kit, '#8a8a8a', '#2c2c2c', false);
  const brushed = brushedRelief(kit);
  const weave = weaveRelief(kit);
  weave.repeat.set(5, 5);
  const plate = plateRelief(kit);
  plate.repeat.set(3, 4);
  const board = boardRelief(kit);
  const wood = (ground: string, line: string, roughness: number, depth: number) =>
    new THREE.MeshStandardMaterial({ map: woodTexture(kit, ground, line), roughness, bumpMap: fibre, bumpScale: depth });
  const twins = new Map<THREE.Material, THREE.Material>();
  const patchLook = new Map<number, THREE.MeshBasicMaterial>();
  const patchMap = softPatch(kit);
  return {
    grain,
    birch: wood('#e3b86c', '#8a5a1f', 0.52, 1.2),
    white: wood('#f1efe8', '#cbc8bd', 0.36, 0.5),
    walnut: wood('#6d4630', '#2c170d', 0.7, 1.8),
    kraft: new THREE.MeshStandardMaterial({ map: boxTexture(kit), roughness: 0.88, bumpMap: board, bumpScale: 1.6 }),
    steel: new THREE.MeshStandardMaterial({ color: 0xa6b1bc, roughness: 0.3, metalness: 0.85, bumpMap: brushed, bumpScale: 0.35 }),
    rubber: new THREE.MeshStandardMaterial({ color: 0x1f2328, roughness: 0.92, bumpMap: weave, bumpScale: 1.2 }),
    plate: new THREE.MeshStandardMaterial({ color: 0x5b6875, roughness: 0.46, metalness: 0.55, bumpMap: plate, bumpScale: 2.2 }),
    cloth: new THREE.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: 0.82, bumpMap: weave, bumpScale: 0.9 }),
    enamel: new THREE.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: 0.4, metalness: 0.12, bumpMap: grain, bumpScale: 0.25 }),
    paint: (colour, roughness = 0.45, metalness = 0.1) =>
      new THREE.MeshStandardMaterial({ color: colour, roughness, metalness, bumpMap: grain, bumpScale: 0.3 }),
    many(material) {
      const twin = twins.get(material) ?? material.clone();
      twins.set(material, twin);
      return twin;
    },
    patch(w, d, strength = 0.6) {
      let look = patchLook.get(strength);
      if (!look) {
        look = new THREE.MeshBasicMaterial({ map: patchMap, color: 0x04080d, transparent: true, opacity: strength, depthWrite: false });
        patchLook.set(strength, look);
      }
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2), look);
      mesh.renderOrder = -1;
      return mesh;
    },
  };
}
