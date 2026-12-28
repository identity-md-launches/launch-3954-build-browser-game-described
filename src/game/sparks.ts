// Small bright chips that burst from a grab, a finished bookcase or a jam.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import type { Surfaces } from './surfaces';

interface Chip { x: number; y: number; z: number; vx: number; vy: number; vz: number; life: number; span: number; size: number; turn: number }

export class Sparks {
  private readonly mesh: THREE.InstancedMesh;
  private readonly chips: Chip[] = [];
  private readonly at = new THREE.Matrix4();
  private readonly place = new THREE.Vector3();
  private readonly turn = new THREE.Quaternion();
  private readonly euler = new THREE.Euler();
  private readonly size = new THREE.Vector3();
  private readonly tint = new THREE.Color();
  private next = 0;
  private readonly most: number;

  constructor(private readonly kit: Kit, scene: THREE.Scene, surfaces: Surfaces) {
    this.most = kit.quality === 'low' ? 90 : 220;
    this.mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 0.35, 0.7), new THREE.MeshStandardMaterial({ roughness: 0.55, bumpMap: surfaces.grain, bumpScale: 0.5 }), this.most);
    this.mesh.frustumCulled = false;
    this.at.makeScale(0, 0, 0);
    for (let i = 0; i < this.most; i += 1) {
      this.chips.push({ x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, life: 0, span: 1, size: 0, turn: 0 });
      this.mesh.setMatrixAt(i, this.at);
      this.mesh.setColorAt(i, this.tint.setHex(0xffffff));
    }
    this.mesh.castShadow = true;
    scene.add(this.mesh);
  }

  burst(at: THREE.Vector3, count: number, force: number, colours: readonly number[]): void {
    const amount = this.kit.reducedMotion ? Math.ceil(count / 4) : count;
    for (let i = 0; i < amount; i += 1) {
      const chip = this.chips[this.next];
      const a = Math.random() * Math.PI * 2;
      const push = force * (0.3 + Math.random() * 0.7);
      chip.x = at.x + (Math.random() - 0.5) * 0.7; chip.y = at.y + 0.1; chip.z = at.z + (Math.random() - 0.5) * 0.7;
      chip.vx = Math.cos(a) * push * 0.7; chip.vy = push * (0.6 + Math.random() * 0.8); chip.vz = Math.sin(a) * push * 0.7;
      chip.span = 0.45 + Math.random() * 0.5; chip.life = chip.span;
      chip.size = 0.06 + Math.random() * 0.1; chip.turn = Math.random() * 6;
      this.mesh.setColorAt(this.next, this.tint.setHex(colours[Math.floor(Math.random() * colours.length)]));
      this.next = (this.next + 1) % this.most;
    }
    if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
  }

  update(dt: number): void {
    for (let i = 0; i < this.most; i += 1) {
      const chip = this.chips[i];
      if (chip.life <= 0 && chip.size === 0) continue;
      chip.life -= dt;
      chip.vy -= 15 * dt;
      chip.x += chip.vx * dt; chip.y = Math.max(0.05, chip.y + chip.vy * dt); chip.z += chip.vz * dt;
      chip.turn += dt * 11;
      if (chip.life <= 0) chip.size = 0;
      const s = chip.size * Math.max(0, Math.min(1, (chip.life / chip.span) * 2));
      this.turn.setFromEuler(this.euler.set(chip.turn, chip.turn * 0.7, 0));
      this.mesh.setMatrixAt(i, this.at.compose(this.place.set(chip.x, chip.y, chip.z), this.turn, this.size.set(s, s, s)));
    }
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}
