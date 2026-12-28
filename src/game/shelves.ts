// The bookcase: where each part goes, and the row of finished ones down the
// right side of the hall. A bookcase that lands there fills with books. The
// whole row draws in a handful of calls, however many stand in it.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { BACK, SHELF, SIDE, type Parts } from './parts';
import { spineTexture } from './textures';
import type { Surfaces } from './surfaces';
import { PLAN, type Need } from './tuning';

export interface Slot { at: THREE.Vector3; turn: THREE.Quaternion }

const turned = (x: number, y: number, z: number): THREE.Quaternion => new THREE.Quaternion().setFromEuler(new THREE.Euler(x, y, z));

/** Where each part of PLAN ends up in a bookcase lying on its face. */
export const SLOTS: Slot[] = [
  { at: new THREE.Vector3(-(SHELF.w / 2 + SIDE.t / 2), SIDE.w / 2 + 0.03, 0), turn: turned(0, 0, Math.PI / 2) },
  { at: new THREE.Vector3(SHELF.w / 2 + SIDE.t / 2, SIDE.w / 2 + 0.03, 0), turn: turned(0, 0, Math.PI / 2) },
  { at: new THREE.Vector3(0, SHELF.l / 2 + 0.04, -SIDE.l / 2 + 0.08), turn: turned(Math.PI / 2, 0, 0) },
  { at: new THREE.Vector3(0, SHELF.l / 2 + 0.04, 0), turn: turned(Math.PI / 2, 0, 0) },
  { at: new THREE.Vector3(0, SHELF.l / 2 + 0.04, SIDE.l / 2 - 0.08), turn: turned(Math.PI / 2, 0, 0) },
  { at: new THREE.Vector3(0, SIDE.w + 0.03 + BACK.t / 2, 0), turn: turned(0, 0, 0) },
];

export const KEPT = 8;
const BOOKS = 18;
const COVERS = [0xc4412f, 0x2c6fae, 0xe8b423, 0x3f7a56, 0xece6d6, 0x7a3f63, 0xd9803a, 0x24425c];

interface Book { at: THREE.Vector3; turn: THREE.Quaternion; size: THREE.Vector3; delay: number }
interface Stand { age: number; root: THREE.Matrix4; books: Book[]; busy: boolean }

export class Row {
  private readonly frames: Array<{ mesh: THREE.InstancedMesh; steps: number[] }> = [];
  private readonly books: THREE.InstancedMesh;
  private readonly stands: Stand[] = [];
  private readonly gone = new THREE.Matrix4().makeScale(0, 0, 0);
  private readonly scratch = new THREE.Matrix4();
  private readonly size = new THREE.Vector3();
  private readonly tint = new THREE.Color();

  constructor(kit: Kit, scene: THREE.Scene, surfaces: Surfaces, parts: Parts) {
    for (const kind of ['side', 'shelf', 'back'] as Need[]) {
      const steps = PLAN.flatMap((need, i) => (need === kind ? [i] : []));
      for (const [geometry, material] of parts.pieces(kind)) {
        const mesh = new THREE.InstancedMesh(geometry, surfaces.many(material), KEPT * steps.length);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        mesh.frustumCulled = false;
        scene.add(mesh);
        this.frames.push({ mesh, steps });
      }
    }
    const cover = new THREE.MeshStandardMaterial({ map: spineTexture(kit), roughness: 0.62, bumpMap: surfaces.grain, bumpScale: 0.4 });
    this.books = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), cover, KEPT * BOOKS);
    this.books.receiveShadow = true;
    this.books.frustumCulled = false;
    for (let i = 0; i < KEPT * BOOKS; i += 1) this.books.setColorAt(i, this.tint.setHex(COVERS[i % COVERS.length]));
    scene.add(this.books);
    for (let i = 0; i < KEPT; i += 1) this.stands.push({ age: 0, root: new THREE.Matrix4(), books: [], busy: false });
    this.clear();
  }

  clear(): void { for (let i = 0; i < KEPT; i += 1) this.vacate(i); }

  /** Takes away what stands in that place, so that the next can land there. */
  vacate(place: number): void {
    this.stands[place].busy = false;
    for (const { mesh, steps } of this.frames) {
      for (let k = 0; k < steps.length; k += 1) mesh.setMatrixAt(place * steps.length + k, this.gone);
      mesh.instanceMatrix.needsUpdate = true;
    }
    for (let i = 0; i < BOOKS; i += 1) this.books.setMatrixAt(place * BOOKS + i, this.gone);
    this.books.instanceMatrix.needsUpdate = true;
  }

  /** A bookcase has come to rest: it stands here from now on, and its books pop in. */
  land(place: number, root: THREE.Matrix4): void {
    const stand = this.stands[place];
    stand.root.copy(root);
    stand.age = 0;
    stand.busy = true;
    stand.books = this.fill();
    this.size.set(1, 1, 1);
    for (const { mesh, steps } of this.frames) {
      steps.forEach((step, k) => {
        this.scratch.compose(SLOTS[step].at, SLOTS[step].turn, this.size).premultiply(root);
        mesh.setMatrixAt(place * steps.length + k, this.scratch);
      });
      mesh.instanceMatrix.needsUpdate = true;
    }
    for (let i = 0; i < BOOKS; i += 1) this.books.setColorAt(place * BOOKS + i, this.tint.setHex(COVERS[Math.floor(Math.random() * COVERS.length)]));
    if (this.books.instanceColor) this.books.instanceColor.needsUpdate = true;
  }

  update(dt: number): void {
    let changed = false;
    this.stands.forEach((stand, place) => {
      if (!stand.busy || stand.age > 1.6) return;
      stand.age += dt;
      changed = true;
      stand.books.forEach((book, i) => {
        const t = Math.max(0, Math.min(1, (stand.age - 0.1 - book.delay) / 0.2));
        // Out past its size and back, as if pushed in by hand.
        const s = t <= 0 ? 0 : t >= 1 ? 1 : 1 + Math.sin(t * Math.PI) * 0.35 - (1 - t) * (1 - t);
        this.size.copy(book.size).multiplyScalar(Math.max(0, s));
        this.scratch.compose(book.at, book.turn, this.size).premultiply(stand.root);
        this.books.setMatrixAt(place * BOOKS + i, this.scratch);
      });
    });
    if (changed) this.books.instanceMatrix.needsUpdate = true;
  }

  /** Books for the two shelves, standing in a run with the last one leaning. */
  private fill(): Book[] {
    const list: Book[] = [];
    for (const bottom of [-SIDE.l / 2 + 0.14, 0.05]) {
      let x = -SHELF.w / 2 + 0.05;
      const count = 6 + Math.floor(Math.random() * 4);
      for (let i = 0; i < count; i += 1) {
        const w = 0.09 + Math.random() * 0.08;
        const h = 0.52 + Math.random() * 0.34;
        const leans = i === count - 1;
        if (x + w > SHELF.w / 2 - 0.12) break;
        list.push({
          at: new THREE.Vector3(x + w / 2 + (leans ? 0.09 : 0), 0.25, bottom + h / 2),
          turn: turned(Math.PI / 2, 0, 0).premultiply(turned(0, leans ? 0.2 : 0, 0)),
          size: new THREE.Vector3(w, h, 0.36),
          delay: list.length * 0.045,
        });
        x += w + 0.008;
      }
    }
    return list;
  }
}
