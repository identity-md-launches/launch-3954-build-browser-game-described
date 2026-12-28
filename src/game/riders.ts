// Draws what is on the belt from the rules' list of riders, and throws it all
// in the air when the belt jams.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import type { Rider } from './sim';
import { LIE, PATCH, type Parts, type RiderKind } from './parts';
import type { Surfaces } from './surfaces';
import { BELT_END, SIGN_HIT, SPAWN_Z, laneX } from './tuning';

interface Loose { kind: RiderKind; group: THREE.Group; speed: THREE.Vector3; spin: THREE.Vector3; age: number }

const LOOSE_SECONDS = 1.05;
const PATCHES = 48;
const KINDS: readonly RiderKind[] = ['side', 'shelf', 'back', 'box', 'door', 'meatball', 'sign'];

export class RiderView {
  private readonly spare = new Map<RiderKind, THREE.Group[]>();
  private readonly live = new Map<number, { kind: RiderKind; group: THREE.Group }>();
  private loose: Loose[] = [];
  private rolled = 0;
  private warming = 4;
  private readonly unseen: Array<{ kind: RiderKind; group: THREE.Group }> = [];
  /** The dark patch each thing presses into the belt, all drawn in one call. */
  private readonly patches: THREE.InstancedMesh;
  private readonly spot = new THREE.Matrix4();
  private readonly flat = new THREE.Quaternion();
  private readonly place = new THREE.Vector3();
  private readonly size = new THREE.Vector3();

  constructor(private readonly kit: Kit, private readonly scene: THREE.Scene, private readonly parts: Parts, surfaces: Surfaces) {
    const { geometry, material } = surfaces.patch(1, 1, 0.62);
    this.patches = new THREE.InstancedMesh(geometry, material, PATCHES);
    this.patches.frustumCulled = false;
    this.patches.renderOrder = -1;
    this.patches.count = 0;
    scene.add(this.patches);
  }

  /**
   * Draws one of everything under the floor for the first few frames of the title screen, so that nothing
   * has to be made ready in the middle of a run, where it would hold a frame up.
   */
  warm(): void {
    if (this.warming === 0) return;
    this.warming -= 1;
    if (this.unseen.length === 0) {
      for (const kind of KINDS) {
        const group = this.borrow(kind);
        group.position.set(0, -4, -6);
        this.unseen.push({ kind, group });
      }
    }
    if (this.warming > 0) return;
    for (const one of this.unseen) this.giveBack(one.kind, one.group);
    this.unseen.length = 0;
  }

  /** Puts every rider where the rules say it is. */
  sync(riders: readonly Rider[], moved: number): void {
    this.rolled += moved;
    const seen = new Set<number>();
    let patched = 0;
    for (const rider of riders) {
      seen.add(rider.id);
      let held = this.live.get(rider.id);
      if (!held) { held = { kind: rider.kind, group: this.borrow(rider.kind) }; this.live.set(rider.id, held); }
      const { group } = held;
      // Laid on the belt after a jam, a part drops in from above. Out of the hatch it just rides.
      const drop = rider.z > SPAWN_Z + 6 && rider.age < 0.3 ? Math.pow(1 - rider.age / 0.3, 2) * 2.6 : 0;
      const crooked = Math.sin(rider.id * 12.9898) * 0.07;
      // Past the last roller it tips over the edge and drops out of sight.
      const over = Math.max(0, rider.z - BELT_END - 0.1);
      const fall = over * over * 0.7;
      if (rider.kind === 'meatball') {
        const hop = Math.abs(Math.sin(this.rolled * 0.9)) * 0.45;
        group.position.set(laneX(rider.lane) + Math.sin(this.rolled * 0.5) * 0.14, LIE.meatball + hop + drop - fall, rider.z);
        group.rotation.set(this.rolled * 1.6, 0, 0);
      } else if (rider.kind === 'sign') {
        // Let down from the roof as it comes in, and hoisted clear of the trolley once it is past the line.
        const down = Math.max(0, Math.min(1, (SPAWN_Z + 11 - rider.z) / 8));
        const past = Math.max(0, rider.z - SIGN_HIT);
        const lift = down * down * 4 + past * past * 1.5 + past * 0.9;
        const sway = this.kit.reducedMotion ? 0 : Math.sin(this.rolled * 0.45 + rider.id) * 0.06;
        group.position.set(laneX(rider.lane), 0, rider.z);
        group.rotation.set(0, 0, 0);
        group.children.forEach((piece, i) => {
          if (i < 3) { piece.position.y = lift; piece.rotation.x = sway; } else piece.visible = past === 0 && down < 1;
        });
      } else {
        // The rollers under the belt make it all tremble a little, more the faster it runs.
        const tremble = this.kit.reducedMotion || moved === 0 ? 0 : Math.abs(Math.sin(this.rolled * 2.6 + rider.id * 1.7)) * Math.min(0.022, moved * 0.09);
        group.position.set(laneX(rider.lane), LIE[rider.kind] + drop - fall + tremble, rider.z);
        group.rotation.set(Math.min(1.3, over * 0.75), crooked, 0);
      }
      group.scale.setScalar(Math.max(0.01, Math.min(1, (2.3 - over) * 1.4)));
      if (rider.kind !== 'sign' && over === 0 && patched < PATCHES) {
        const [w, d] = PATCH[rider.kind];
        const height = group.position.y - LIE[rider.kind];
        const spread = 1 / (1 + height * 1.6);
        this.patches.setMatrixAt(patched, this.spot.compose(this.place.set(group.position.x, 0.013, rider.z), this.flat, this.size.set(w * spread, 1, d * spread)));
        patched += 1;
      }
    }
    this.patches.count = patched;
    this.patches.instanceMatrix.needsUpdate = true;
    for (const [id, held] of this.live) if (!seen.has(id)) { this.live.delete(id); this.giveBack(held.kind, held.group); }
  }

  /** Where a rider is drawn now. */
  at(rider: Rider): THREE.Vector3 {
    const held = this.live.get(rider.id);
    return held ? held.group.position.clone() : new THREE.Vector3(laneX(rider.lane), 0.1, rider.z);
  }

  /** The belt jams: everything on it jumps, hardest near the part that did it. */
  scatter(cause: Rider): void {
    const calm = this.kit.reducedMotion;
    for (const [id, { kind, group }] of this.live) {
      const near = Math.max(0.35, 1 - Math.abs(group.position.z - cause.z) / 22);
      const kick = id === cause.id ? 1.5 : near;
      this.loose.push({
        kind, group, age: 0,
        speed: new THREE.Vector3((group.position.x * 0.9 + (Math.random() - 0.5) * 3) * kick, (calm ? 2 : 5 + Math.random() * 4) * kick, (Math.random() - 0.7) * 4 * kick),
        spin: new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).multiplyScalar(calm ? 1 : 12 * kick),
      });
    }
    this.live.clear();
  }

  update(dt: number): void {
    for (const one of this.loose) {
      one.age += dt;
      one.speed.y -= 21 * dt;
      one.group.position.addScaledVector(one.speed, dt);
      one.group.rotation.x += one.spin.x * dt;
      one.group.rotation.y += one.spin.y * dt;
      one.group.rotation.z += one.spin.z * dt;
      if (one.group.position.y < 0.15 && one.speed.y < 0) { one.group.position.y = 0.15; one.speed.y *= -0.35; one.spin.multiplyScalar(0.5); }
      one.group.scale.setScalar(Math.max(0.01, Math.min(1, (LOOSE_SECONDS - one.age) * 4)));
    }
    for (const one of this.loose) if (one.age >= LOOSE_SECONDS) this.giveBack(one.kind, one.group);
    this.loose = this.loose.filter((one) => one.age < LOOSE_SECONDS);
  }

  clear(): void {
    for (const [, held] of this.live) this.giveBack(held.kind, held.group);
    this.live.clear();
    for (const one of this.loose) this.giveBack(one.kind, one.group);
    this.loose = [];
  }

  private borrow(kind: RiderKind): THREE.Group {
    const group = this.spare.get(kind)?.pop() ?? this.parts.make(kind);
    group.visible = true;
    group.scale.setScalar(1);
    if (!group.parent) this.scene.add(group);
    return group;
  }

  private giveBack(kind: RiderKind, group: THREE.Group): void {
    group.visible = false;
    const list = this.spare.get(kind);
    if (list) list.push(group); else this.spare.set(kind, [group]);
  }
}
