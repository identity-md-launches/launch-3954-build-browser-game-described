// The light of a hit: one lamp that flares where something happened and dies
// away, and rings that open on the belt under it.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';

interface Ring { mesh: THREE.Mesh; look: THREE.MeshBasicMaterial; age: number; span: number; size: number }

export class Flash {
  private readonly lamp = new THREE.PointLight(0xffffff, 0, 13, 1.5);
  private readonly rings: Ring[] = [];
  private next = 0;
  private power = 0;
  private fade = 6;

  constructor(private readonly kit: Kit, scene: THREE.Scene) {
    scene.add(this.lamp);
    const shape = new THREE.RingGeometry(0.82, 1, 40).rotateX(-Math.PI / 2);
    for (let i = 0; i < 5; i += 1) {
      const look = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
      const mesh = new THREE.Mesh(shape, look);
      mesh.visible = false;
      scene.add(mesh);
      this.rings.push({ mesh, look, age: 1, span: 1, size: 1 });
    }
  }

  /** strength is about 1 for a grab and 3 for a jam. */
  at(where: THREE.Vector3, colour: number, strength: number): void {
    if (!this.kit.reducedMotion) {
      this.lamp.color.setHex(colour);
      this.lamp.position.set(where.x, Math.max(1.3, where.y + 0.9), where.z);
      this.power = 9 + 9 * strength;
      this.fade = 9 - strength * 1.6;
    }
    const ring = this.rings[this.next];
    this.next = (this.next + 1) % this.rings.length;
    ring.age = 0;
    ring.span = 0.24 + strength * 0.09;
    ring.size = 1.3 + strength * 0.5;
    ring.look.color.setHex(colour);
    ring.mesh.position.set(where.x, 0.05, where.z);
    ring.mesh.visible = true;
  }

  clear(): void {
    this.power = 0;
    for (const ring of this.rings) ring.mesh.visible = false;
  }

  update(dt: number): void {
    this.power *= Math.max(0, 1 - dt * this.fade);
    this.lamp.intensity = this.power < 0.2 ? 0 : this.power;
    for (const ring of this.rings) {
      if (!ring.mesh.visible) continue;
      ring.age += dt;
      const t = Math.min(1, ring.age / ring.span);
      const size = ring.size * (0.35 + 0.65 * (1 - (1 - t) * (1 - t)));
      ring.mesh.scale.set(size, 1, size);
      ring.look.opacity = (1 - t) * (this.kit.reducedMotion ? 0.3 : 0.65);
      if (t >= 1) ring.mesh.visible = false;
    }
  }
}
