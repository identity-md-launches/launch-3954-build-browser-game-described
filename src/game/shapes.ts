// Helpers for building objects: boxes in place, pieces fused into one mesh, and
// a colour painted into each piece so that a whole object draws in one call.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export function box(w: number, h: number, d: number, x = 0, y = 0, z = 0): THREE.BufferGeometry {
  return new THREE.BoxGeometry(w, h, d).translate(x, y, z);
}

export function ball(r: number, x = 0, y = 0, z = 0, detail = 16): THREE.BufferGeometry {
  return new THREE.SphereGeometry(r, detail, Math.ceil(detail * 0.7)).translate(x, y, z);
}

export function limb(r: number, length: number, x = 0, y = 0, z = 0): THREE.BufferGeometry {
  return new THREE.CapsuleGeometry(r, length, 5, 12).translate(x, y, z);
}

/** One geometry from many. They may be a mix of indexed and plain ones. */
export function merged(list: THREE.BufferGeometry[]): THREE.BufferGeometry {
  const plain = list.map((one) => (one.index ? one.toNonIndexed() : one));
  return mergeGeometries(plain) ?? list[0];
}

/** The same, each piece in its own colour. The material needs vertexColors. */
export function painted(list: ReadonlyArray<readonly [THREE.BufferGeometry, number]>): THREE.BufferGeometry {
  const tint = new THREE.Color();
  return merged(list.map(([geometry, hex]) => {
    const one = geometry.index ? geometry.toNonIndexed() : geometry;
    tint.setHex(hex);
    const count = one.getAttribute('position').count;
    const colours = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) { colours[i * 3] = tint.r; colours[i * 3 + 1] = tint.g; colours[i * 3 + 2] = tint.b; }
    one.setAttribute('color', new THREE.BufferAttribute(colours, 3));
    return one;
  }));
}
