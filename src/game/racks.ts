// The racks down both sides: slotted blue uprights, orange beams, pallets of
// cartons, a plate with the bay's number, and the dark they keep under them.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { box, merged } from './shapes';
import type { Surfaces } from './surfaces';
import { signTexture, uprightTexture } from './textures';

export function buildRacks(kit: Kit, scene: THREE.Scene, surfaces: Surfaces): void {
  const bays = kit.quality === 'low' ? 9 : 13;
  const levels = 3;
  const bay = 4;
  const upright = uprightTexture(kit);
  upright.repeat.set(1, 26);
  const postLook = new THREE.MeshStandardMaterial({ map: upright, bumpMap: upright, bumpScale: 1.4, roughness: 0.42, metalness: 0.25 });
  const beamLook = surfaces.paint(0xf59a10, 0.42, 0.15);
  const posts = new THREE.InstancedMesh(new THREE.BoxGeometry(0.2, 9, 0.2), postLook, (bays + 1) * 4);
  const feet = new THREE.InstancedMesh(merged([box(0.42, 0.05, 0.42, 0, 0.025, 0), box(0.28, 0.34, 0.28, 0, 0.2, 0)]), surfaces.paint(0xffc400, 0.5), (bays + 1) * 2);
  const beams = new THREE.InstancedMesh(new THREE.BoxGeometry(0.14, 0.26, bay), beamLook, bays * levels * 4);
  const pallet = merged([box(2.3, 0.05, 1.18, 0, 0.13), box(2.3, 0.05, 1.18, 0, 0.0), ...[-0.5, 0, 0.5].map((z) => box(2.3, 0.1, 0.12, 0, 0.065, z))]);
  const pallets = new THREE.InstancedMesh(pallet, surfaces.many(surfaces.birch), bays * levels * 2 * 3);
  const cartons = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), surfaces.many(surfaces.kraft), bays * levels * 2 * 6);
  const plateLook = new THREE.MeshStandardMaterial({ map: signTexture(kit, { ground: 'yellow', lines: ['24'] }), roughness: 0.4, bumpMap: surfaces.grain, bumpScale: 0.2 });
  const plates = new THREE.InstancedMesh(new THREE.BoxGeometry(0.04, 0.5, 0.8), plateLook, bays * 2);
  const tints = [0xffffff, 0xf0dcc0, 0xd8c3a5, 0x8fbce4, 0xf6e08a, 0xc9ad8c];
  const tint = new THREE.Color();
  const at = new THREE.Matrix4();
  const place = new THREE.Vector3();
  const turn = new THREE.Quaternion();
  const up = new THREE.Vector3(0, 1, 0);
  const size = new THREE.Vector3();
  let p = 0;
  let b = 0;
  let c = 0;
  let w = 0;
  for (const way of [-1, 1]) {
    for (let i = 0; i <= bays; i += 1) {
      for (const x of [7.4, 9.8]) { posts.setMatrixAt(p, at.makeTranslation(way * x, 3.6, 7 - i * bay)); p += 1; }
      feet.setMatrixAt((way + 1) / 2 * (bays + 1) + i, at.makeTranslation(way * 7.4, -0.9, 7 - i * bay));
    }
    for (let i = 0; i < bays; i += 1) {
      const z = 7 - (i + 0.5) * bay;
      plates.setMatrixAt((way + 1) / 2 * bays + i, at.makeTranslation(way * 7.28, 0.5 + 2.6, z));
      for (let level = 0; level < levels; level += 1) {
        const y = 0.5 + level * 2.6;
        for (const x of [7.4, 9.8]) { beams.setMatrixAt(b, at.makeTranslation(way * x, y, z)); b += 1; }
        for (let n = 0; n < 3; n += 1) {
          const middle = z + (n - 1) * 1.26;
          pallets.setMatrixAt(w, at.makeTranslation(way * 8.6, y + 0.13, middle));
          w += 1;
          // One tall carton, or two of different widths with the upper one set askew.
          const stacked = Math.random() < 0.55;
          let foot = y + 0.29;
          for (let k = 0; k < 2; k += 1) {
            if (k === 1 && !stacked) { cartons.setMatrixAt(c, at.makeScale(0, 0, 0)); c += 1; continue; }
            const h = stacked ? 0.5 + Math.random() * 0.45 : 0.9 + Math.random() * 0.8;
            size.set(k === 0 ? 2.1 : 1.5 + Math.random() * 0.4, h, k === 0 ? 1.02 + Math.random() * 0.1 : 0.8 + Math.random() * 0.2);
            place.set(way * 8.6, foot + h / 2, middle);
            turn.setFromAxisAngle(up, k === 0 ? 0 : (Math.random() - 0.5) * 0.3);
            cartons.setMatrixAt(c, at.compose(place, turn, size));
            cartons.setColorAt(c, tint.setHex(tints[Math.floor(Math.random() * tints.length)]));
            c += 1;
            foot += h;
          }
        }
      }
    }
    const dark = surfaces.patch(4.4, bays * bay + 3, 0.72);
    dark.position.set(way * 8.6, -0.884, 7 - (bays * bay) / 2);
    scene.add(dark);
  }
  for (const mesh of [posts, beams, cartons, pallets, feet]) mesh.castShadow = true;
  for (const mesh of [posts, beams, cartons, pallets, feet, plates]) mesh.receiveShadow = true;
  scene.add(posts, feet, beams, pallets, cartons, plates);
}
