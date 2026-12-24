// The coins in a chest: struck discs with a raised rim and a crown on both faces, a heap that lies in the box and a few that leap out with the lid.
import * as THREE from 'three';
const TAU = Math.PI * 2, V3 = (x, y, z) => new THREE.Vector3(x, y, z);
let geo = null;
function coin() {
  if (geo) return geo; const P = [[0, 0.115], [0.80, 0.115], [0.845, 0.155], [0.945, 0.155], [1, 0.105], [1, -0.105], [0.945, -0.155], [0.845, -0.155], [0.80, -0.115], [0, -0.115]], n = 20, p = [], nn = [];
  const put = (a, b) => { p.push(...a); nn.push(...b); };
  for (let i = 0; i < P.length - 1; i++) { const [r0, y0] = P[i], [r1, y1] = P[i + 1], l = Math.hypot(r1 - r0, y1 - y0), nr = -(y1 - y0) / l, ny = (r1 - r0) / l; for (let k = 0; k < n; k++) { const a = k / n * TAU, b = (k + 1) / n * TAU, q = (r, y, t) => [Math.sin(t) * r, y, Math.cos(t) * r], m = (t) => [Math.sin(t) * nr, ny, Math.cos(t) * nr]; put(q(r0, y0, a), m(a)); put(q(r1, y1, a), m(a)); put(q(r1, y1, b), m(b)); if (r0) { put(q(r0, y0, a), m(a)); put(q(r1, y1, b), m(b)); put(q(r0, y0, b), m(b)); } } }
  // The crown: a flat shape standing a hair above the field, with sides.
  const C = [[-0.44, 0.36], [0.44, 0.36], [0.54, -0.26], [0.25, 0.04], [0, -0.44], [-0.25, 0.04], [-0.54, -0.26]], T = [[0, 1, 3], [1, 2, 3], [0, 3, 5], [3, 4, 5], [0, 5, 6]];
  for (const s of [1, -1]) { const y0 = 0.112 * s, y1 = 0.165 * s; for (const t of T) { const o = s > 0 ? t : [t[0], t[2], t[1]]; for (const i of o) put([C[i][0], y1, C[i][1]], [0, s, 0]); }
    for (let i = 0; i < 7; i++) { const a = C[i], b = C[(i + 1) % 7], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz), N = [-dz / l, 0, dx / l].map((v) => v), Q = [[a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]]]; for (const j of [0, 1, 2, 0, 2, 3]) put(Q[j], N); } }
  geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(nn, 3)); return geo;
}
const M = new THREE.Matrix4(), q = new THREE.Quaternion(), up = V3(0, 1, 0), S = V3(1, 1, 1), X = V3(0, 0, 0);
export class Coins {
  constructor(tier = 0) {
    let s = 7919 + tier * 104729; const rn = () => (s = (s * 16807) % 2147483647) / 2147483647, g = () => rn() + rn() + rn() - 1.5, N = 78, F = [9, 13, 18, 26][tier]; this.r = rn;
    this.mat = new THREE.MeshStandardMaterial({ color: '#fff', metalness: 1, roughness: 0.3, side: THREE.DoubleSide }); const tone = (m, i) => m.setColorAt(i, new THREE.Color().setHSL(0.098 + rn() * 0.014, 0.9, 0.47 + rn() * 0.11));
    const heap = this.heap = new THREE.InstancedMesh(coin(), this.mat, N), fly = this.fly = new THREE.InstancedMesh(coin(), this.mat, F); heap.castShadow = heap.receiveShadow = fly.castShadow = fly.receiveShadow = true; heap.frustumCulled = fly.frustumCulled = false; fly.visible = false;
    for (let i = 0; i < N; i++) { const x = ((i * 0.618) % 1 * 2 - 1) * 0.60 + g() * 0.03, z = ((i + 0.5) / N * 2 - 1) * 0.34 + g() * 0.03, y = 0.475 + 0.085 * (1 - (x / 0.7) ** 2) * (1 - (z / 0.42) ** 2) + 0.03 * Math.sin(x * 9 + tier) * Math.cos(z * 11) + rn() * 0.035; q.setFromUnitVectors(up, V3(g() * 0.75, 1, g() * 0.75 + 0.16).normalize()); q.multiply(new THREE.Quaternion().setFromAxisAngle(up, rn() * TAU)); S.setScalar(0.074 + rn() * 0.018); heap.setMatrixAt(i, M.compose(X.set(x, y, z), q, S)); tone(heap, i); }
    this.c = []; for (let i = 0; i < F; i++) { tone(fly, i); this.c.push(null); }
  }
  // The lid is up: some of them jump.
  burst(yaw) { this.fly.visible = true; const rn = this.r, c = Math.cos(yaw), s = Math.sin(yaw); for (let i = 0; i < this.c.length; i++) { const x = (rn() - 0.5) * 0.9, z = (rn() - 0.4) * 0.3, a = (rn() - 0.5) * 2.5, v = 0.7 + rn() * 1.2; this.c[i] = { p: V3(x * c + z * s, 0.62 + rn() * 0.08, -x * s + z * c), v: V3(Math.sin(a) * v, 2.7 + rn() * 2.1, Math.cos(a) * v * 0.9 + 0.25), q: new THREE.Quaternion().setFromAxisAngle(V3(rn(), rn(), rn()).normalize(), rn() * 6), w: V3(rn() - 0.5, rn() - 0.5, rn() - 0.5).multiplyScalar(26), s: 0.078 + rn() * 0.014, on: 0, wait: rn() * 0.16 }; } }
  step(dt, ping) {
    if (!this.fly.visible) return; dt = Math.min(dt, 0.034); for (let i = 0; i < this.c.length; i++) { const o = this.c[i]; if (!o) continue; if (o.wait > 0) { o.wait -= dt; S.setScalar(0.0001); this.fly.setMatrixAt(i, M.compose(o.p, o.q, S)); continue; }
      if (o.on < 2) { o.v.y -= 11 * dt; o.p.addScaledVector(o.v, dt); const l = o.w.length(); if (l > 0.01) o.q.premultiply(q.setFromAxisAngle(X.copy(o.w).divideScalar(l), l * dt));
        const n = X.copy(up).applyQuaternion(o.q), h = o.s * (0.155 * Math.abs(n.y) + Math.sqrt(Math.max(0, 1 - n.y * n.y))); if (o.p.y < h && o.v.y < 0) { o.p.y = h; if (o.v.y < -0.8) { ping?.(Math.min(1, -o.v.y / 4)); o.v.y *= -0.34; o.v.x *= 0.62; o.v.z *= 0.62; o.w.multiplyScalar(0.55); o.w.x += (this.r() - 0.5) * 7; o.w.z += (this.r() - 0.5) * 7; } else { o.v.y = 0; o.on = 1; } }
        if (o.on === 1) { o.v.x *= Math.exp(-7 * dt); o.v.z *= Math.exp(-7 * dt); o.w.multiplyScalar(Math.exp(-9 * dt)); const f = Math.sign(n.y) || 1; q.setFromUnitVectors(n.clone(), V3(0, f, 0)); o.q.premultiply(new THREE.Quaternion().slerp(q, Math.min(1, dt * 11))); if (Math.abs(n.y) > 0.9995 && o.v.lengthSq() < 1e-4) o.on = 2; } }
      S.setScalar(o.s); this.fly.setMatrixAt(i, M.compose(o.p, o.q, S)); }
    this.fly.instanceMatrix.needsUpdate = true;
  }
  dispose() { this.heap.dispose(); this.fly.dispose(); this.mat.dispose(); }
}
