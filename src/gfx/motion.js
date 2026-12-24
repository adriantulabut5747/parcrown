// What makes a body move like a body. Four parts, all for the eye only (nothing here ever reaches the simulation):
//   gait     captured human walking and running, blended by speed (motion data: DeepMimic set in PyBullet, zlib/MIT)
//   Rig      loose bones on springs with weight, drag and a floor (after the spring bones of three-vrm, MIT); in death every limb goes loose
//   Follow   each joint chases its pose on its own spring, so chest, head, arms and hands arrive one after the other and settle
//   Tumble   a body thrown through the air as one heavy thing: it spins, lands on its side, bounces once and lies still
import { CLIPS } from './clips.js';
const D = Math.PI / 180, { sin, cos, sqrt, abs, min, max, exp, PI } = Math, TAU = PI * 2;

// ---- Captured motion.
const NAMES = ['hips', 'chest', 'neck', 'legR', 'shinR', 'footR', 'armR', 'foreR', 'legL', 'shinL', 'footL', 'armL', 'foreL'], C = {};
for (const k in CLIPS) { const c = CLIPS[k], o = C[k] = { n: c.n, t: c.t, e: {}, m: {}, lift: c.lift.map((v) => v / 1000), side: c.side.map((v) => v / 1000), hy: c.hy.map((v) => (v - c.hy[0]) / 890) }; for (const b of NAMES) { const e = o.e[b] = Float32Array.from(c.e[b]), m = o.m[b] = [0, 0, 0]; for (let i = 0; i < e.length; i++) m[i % 3] += e[i] / c.n; } }
const E = [0, 0, 0], read = (c, b, i, j, f, out = E) => { const e = c.e[b]; for (let a = 0; a < 3; a++) out[a] = e[i * 3 + a] + (e[j * 3 + a] - e[i * 3 + a]) * f; return out; }, W0 = [0, 0, 0], W1 = [0, 0, 0];
// How much bigger than life each part swings: these bodies are short and are seen from high up.
const BIG = { hips: [1, 1.9, 2.4], chest: [1.3, 2.0, 2.0], legL: [1.12, 1, 1], legR: [1.12, 1, 1], armL: [1.5, 0.5, 0.5], armR: [1.5, 0.5, 0.5], foreL: [0.9, 1, 1], foreR: [0.9, 1, 1] }, ONE = [1, 1, 1];
// Adds one moment of walking (run 0) or running (run 1) to an actor's pose. p: where in the two steps, sl / sr: how freely each arm swings.
export function gait(A, p, run, W, sl, sr) {
  const n = 24, q = ((p / TAU) % 1 + 1) % 1 * n, i = q | 0, j = (i + 1) % n, f = q - i, w = C.walk, r = C.run; for (const b of NAMES) {
    if (b === 'neck') continue; const a = read(w, b, i, j, f, W0), z = read(r, b, i, j, f, W1), g = BIG[b] || ONE, arm = b[0] === 'a' || b.startsWith('fore'), k = arm ? (b.endsWith('L') ? sl : sr) * W : W, ma = w.m[b], mz = r.m[b], still = arm || b === 'hips' || b === 'chest';
    const v = (o) => { const x = still ? ma[o] : 0, y = still ? mz[o] : 0; return ((a[o] - x) * (1 - run) + (z[o] - y) * run) * g[o] * k; }; if (b === 'chest') { A.add('spine', v(0) * 0.5, v(1) * 0.5, v(2) * 0.5); A.add('chest', v(0) * 0.5, v(1) * 0.5, v(2) * 0.5); } else A.add(b, v(0), v(1), v(2));
  }
  const at = (o) => (o[i] + (o[j] - o[i]) * f); A.lift = (at(w.lift) * (1 - run) * 1.6 + at(r.lift) * run * 1.15) * W; A.sway = at(w.side) * (1 - run) * 3.2 * W;
}
// Adds a whole captured move (a dance, a back flip) at time t. Returns how high the hips are over their rest, in leg lengths.
export function perform(A, name, t, k, loop) {
  const c = C[name], q = min(c.n - 1.001, max(0, loop ? (1 - abs(((t / c.t) % 2) - 1)) * (c.n - 1) : t / c.t * (c.n - 1))), i = q | 0, j = min(c.n - 1, i + 1), f = q - i; for (const b of NAMES) { const a = read(c, b, i, j, f); if (b === 'chest') { A.add('spine', a[0] * 0.5 * k, a[1] * 0.5 * k, a[2] * 0.5 * k); A.add('chest', a[0] * 0.5 * k, a[1] * 0.5 * k, a[2] * 0.5 * k); } else A.add(b === 'neck' ? 'head' : b, a[0] * k, a[1] * k, a[2] * k); } return (c.hy[i] + (c.hy[j] - c.hy[i]) * f) * k;
}
export const LONG = { dance: C.dance.t, flip: C.flip.t };

// ---- Follow-through: [how fast, how damped] for each part. The further from the hips, the later it comes and the more it overshoots.
const LATE = { hips: [62, 0.85], body: [62, 0.8], spine: [54, 0.75], chest: [44, 0.62], neck: [36, 0.52], shell: [50, 0.6], head: [33, 0.46], jaw: [60, 0.7], armL: [40, 0.55], armR: [44, 0.6], foreL: [36, 0.5], foreR: [42, 0.55], wL: [36, 0.5], wR: [46, 0.55], handL: [34, 0.5], handR: [40, 0.5], shield: [44, 0.55] };
// The exact answer of a damped spring over one frame, worked out once for all bodies.
const step = { dt: -1, k: {} }, coef = (dt) => { if (step.dt === dt) return; step.dt = dt; for (const b in LATE) { const [w, z] = LATE[b], o = w * sqrt(1 - z * z), e = exp(-z * w * dt), c = cos(o * dt), s = sin(o * dt), q = z * w / o; step.k[b] = [e * (c + q * s), e * s / o, -e * s * (o + q * q * o), e * (c - q * s)]; } };
export class Follow {
  constructor() { this.s = {}; } reset() { this.s = {}; }
  kick(b, x, y, z) { const s = this.s[b]; if (s) { s[3] += x; s[4] += y; s[5] += z; } }
  step(b, r, dt) {
    coef(dt); const c = step.k[b]; if (!c) return r; let s = this.s[b]; if (!s) { this.s[b] = [r[0], r[1], r[2], 0, 0, 0, r[0], r[1], r[2]]; return r; }
    for (let a = 0; a < 3; a++) { const t = r[a], j = t - s[6 + a]; if (j > 200) s[a] += 360; else if (j < -200) s[a] -= 360; s[6 + a] = t; const x = s[a] - t, v = s[3 + a]; r[a] = s[a] = t + x * c[0] + v * c[1]; s[3 + a] = x * c[2] + v * c[3]; } return r;
  }
}

// ---- Loose bones. [spring, drag, weight, furthest bend in degrees, stays behind the back]
const SOFT = [[/^cape/, [46, 6.5, 6, 85, 1]], [/^pony/, [70, 5, 7, 95, 0]], [/^sash/, [44, 5, 6, 100, 0]], [/^ear/, [260, 11, 3, 45, 0]], [/^beard/, [80, 5.5, 5, 80, 0]], [/^cap$/, [190, 9, 2, 24, 0]]],
  TAIL = { masked: [52, 5, 6, 110, 0], fox: [120, 8, 2.5, 60, 0], hounds: [190, 9, 2, 55, 0], monkeys: [105, 7, 1.5, 65, 0], croc: [230, 15, 0, 38, 0], goat: [240, 10, 2, 50, 0], snapper: [160, 11, 1, 40, 0], tortoise: [160, 11, 1, 40, 0], parrot: [120, 8, 1, 45, 0], swifts: [140, 9, 1, 45, 0] },
  LIMP = { spine: [150, 6, 8, 40, 0], chest: [120, 5, 8, 45, 0], neck: [60, 4, 12, 60, 0], head: [46, 3.5, 13, 65, 0], jaw: [60, 5, 8, 40, 0], wR: [60, 4, 6, 60, 0], wL: [60, 4, 6, 60, 0], limb: [13, 2.6, 15, 100, 0] };
const quat = (a, i, b, j, o, k) => { const x = a[i], y = a[i + 1], z = a[i + 2], w = a[i + 3], X = b[j], Y = b[j + 1], Z = b[j + 2], V = b[j + 3]; o[k] = w * X + x * V + y * Z - z * Y; o[k + 1] = w * Y - x * Z + y * V + z * X; o[k + 2] = w * Z + x * Y - y * X + z * V; o[k + 3] = w * V - x * X - y * Y - z * Z; };
const turn = (q, i, x, y, z, o) => { const a = q[i], b = q[i + 1], c = q[i + 2], w = q[i + 3], u = 2 * (b * z - c * y), v = 2 * (c * x - a * z), t = 2 * (a * y - b * x); o[0] = x + w * u + b * t - c * v; o[1] = y + w * v + c * u - a * t; o[2] = z + w * t + a * v - b * u; }; const QM = new Float32Array(4), QL = new Float32Array(4), QG = new Float32Array(4), QD = new Float32Array(4), G = [0, 0, 0], F3 = [0, 0, 0];
export class Rig {
  constructor(u, card) {
    const B = u.bones, n = B.length, at = B.map((b) => b.userData.at); this.u = u; u.rig = this; this.par = B.map((b) => B.indexOf(b.parent)); this.W = u.W || (u.W = new Float32Array(n * 12)); this.Q = new Float32Array(n * 4); this.J = new Array(n).fill(null); this.soft = []; this.limbs = []; this.floor = 0; this.wind = 0; this.limp = 0; this.t = Math.random() * 50;
    for (let i = 0; i < n; i++) {
      const p = this.par[i], b = B[i].name; if (p < 0) continue; let v = null, kid = -1; for (let j = i + 1; j < n; j++) if (this.par[j] === i && !/^(ear|jaw|tail1$|pony1|sash1|cape1|beard|cap$|hat)/.test(B[j].name) || (this.par[j] === i && /^(tail|cape|pony|sash)/.test(b))) { kid = j; break; }
      if (kid > 0) v = [0, 1, 2].map((a) => at[kid][a] - at[i][a]); else if (b === 'head' || b === 'cap') v = [0, 0.24, 0]; else if (/^w[LR]$/.test(b)) v = [0, -0.14, 0]; else v = [0, 1, 2].map((a) => (at[i][a] - at[p][a]) * 0.9); let L = Math.hypot(...v); if (L < 0.03) { v = [0, -0.12, 0]; L = 0.12; }
      let s = SOFT.find((q) => q[0].test(b))?.[1]; if (!s && /^tail/.test(b)) s = TAIL[card]; const j = this.J[i] = { b: B[i], x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, ax: v[0] / L, ay: v[1] / L, az: v[2] / L, L, s, d: LIMP[b] || LIMP.limb, soft: !!s, on: !!s, set: false }; (s ? this.soft : this.limbs).push(j);
    }
  }
  reset() { this.limp = 0; for (const j of this.J) if (j) { j.on = j.soft; j.set = false; } }
  drop() { if (this.limp) return; this.limp = 1; for (const j of this.limbs) { j.on = true; j.set = false; } }
  // World places of every bone, parent before child, with the loose ones moved on by dt.
  solve(dt) {
    const u = this.u, w = this.W, Q = this.Q, B = u.bones, P = this.par, M = u.mesh; let q = M.quaternion, s = M.scale, p = M.position, x = q.x, y = q.y, z = q.z, k = q.w; const sc = (s.x + s.y + s.z) / 3, a0 = (1 - 2 * (y * y + z * z)) * s.x, a1 = 2 * (x * y - z * k) * s.y, a2 = 2 * (x * z + y * k) * s.z, a3 = p.x, b0 = 2 * (x * y + z * k) * s.x, b1 = (1 - 2 * (x * x + z * z)) * s.y, b2 = 2 * (y * z - x * k) * s.z, b3 = p.y, c0 = 2 * (x * z - y * k) * s.x, c1 = 2 * (y * z + x * k) * s.y, c2 = (1 - 2 * (x * x + y * y)) * s.z, c3 = p.z; QM[0] = x; QM[1] = y; QM[2] = z; QM[3] = k; this.t += dt;
    for (let i = 0, o = 0; i < B.length; i++, o += 12) {
      const b = B[i], pr = P[i], pi = pr * 12, J = this.J[i]; q = b.quaternion; s = b.scale; p = b.position; const X = p.x, Y = p.y, Z = p.z;
      let A0 = a0, A1 = a1, A2 = a2, A3 = a3, B0 = b0, B1 = b1, B2 = b2, B3 = b3, C0 = c0, C1 = c1, C2 = c2, C3 = c3; if (pr >= 0) { A0 = w[pi]; A1 = w[pi + 1]; A2 = w[pi + 2]; A3 = w[pi + 3]; B0 = w[pi + 4]; B1 = w[pi + 5]; B2 = w[pi + 6]; B3 = w[pi + 7]; C0 = w[pi + 8]; C1 = w[pi + 9]; C2 = w[pi + 10]; C3 = w[pi + 11]; }
      const hx = A0 * X + A1 * Y + A2 * Z + A3, hy = B0 * X + B1 * Y + B2 * Z + B3, hz = C0 * X + C1 * Y + C2 * Z + C3; QL[0] = q.x; QL[1] = q.y; QL[2] = q.z; QL[3] = q.w; quat(pr >= 0 ? Q : QM, pr >= 0 ? pr * 4 : 0, QL, 0, QG, 0);
      if (J && J.on) this.swing(J, dt, hx, hy, hz, sc, pr >= 0 ? pr * 4 : -1, q);
      Q[i * 4] = QG[0]; Q[i * 4 + 1] = QG[1]; Q[i * 4 + 2] = QG[2]; Q[i * 4 + 3] = QG[3]; x = q.x; y = q.y; z = q.z; k = q.w;
      const m0 = (1 - 2 * (y * y + z * z)) * s.x, m1 = 2 * (x * y - z * k) * s.y, m2 = 2 * (x * z + y * k) * s.z, n0 = 2 * (x * y + z * k) * s.x, n1 = (1 - 2 * (x * x + z * z)) * s.y, n2 = 2 * (y * z - x * k) * s.z, l0 = 2 * (x * z - y * k) * s.x, l1 = 2 * (y * z + x * k) * s.y, l2 = (1 - 2 * (x * x + y * y)) * s.z;
      w[o] = A0 * m0 + A1 * n0 + A2 * l0; w[o + 1] = A0 * m1 + A1 * n1 + A2 * l1; w[o + 2] = A0 * m2 + A1 * n2 + A2 * l2; w[o + 3] = hx; w[o + 4] = B0 * m0 + B1 * n0 + B2 * l0; w[o + 5] = B0 * m1 + B1 * n1 + B2 * l1; w[o + 6] = B0 * m2 + B1 * n2 + B2 * l2; w[o + 7] = hy; w[o + 8] = C0 * m0 + C1 * n0 + C2 * l0; w[o + 9] = C0 * m1 + C1 * n1 + C2 * l1; w[o + 10] = C0 * m2 + C1 * n2 + C2 * l2; w[o + 11] = hz;
    } this.fresh = 1;
  }
  // One loose bone: its tip wants to be where the pose puts it, but it has weight, the air holds it back and it cannot go through the floor. QG holds the posed turn and gets the real one.
  swing(j, dt, hx, hy, hz, sc, pq, q) {
    turn(QG, 0, j.ax, j.ay, j.az, G); const L = j.L * sc, c = this.limp && !j.soft ? j.d : j.s, gx = G[0], gy = G[1], gz = G[2]; if (!j.set || abs(j.x - hx) + abs(j.y - hy) + abs(j.z - hz) > L * 9 + 1.5) { j.x = hx + gx * L; j.y = hy + gy * L; j.z = hz + gz * L; j.vx = j.vy = j.vz = 0; j.set = true; return; } if (dt <= 0) dt = 1e-5;
    const n = dt > 0.02 ? 2 : 1, h = dt / n, k = this.limp && j.soft ? c[0] * 0.5 : c[0], dr = exp(-c[1] * h), wx = this.wind * (0.6 + 0.4 * sin(this.t * 5.1 + hx * 1.7 + hz)) * (c[0] < 110 ? 1 : 0), cr = cos(c[3] * D), floor = this.floor + 0.05 * sc; let x = j.x, y = j.y, z = j.z, vx = j.vx, vy = j.vy, vz = j.vz, dx, dy, dz;
    for (let i = 0; i < n; i++) {
      vx = (vx + ((hx + gx * L - x) * k + wx) * h) * dr; vy = (vy + ((hy + gy * L - y) * k - c[2]) * h) * dr; vz = (vz + ((hz + gz * L - z) * k) * h) * dr; const ox = x, oy = y, oz = z; x += vx * h; y += vy * h; z += vz * h; if (y < floor) { y = floor; }
      dx = x - hx; dy = y - hy; dz = z - hz; let l = sqrt(dx * dx + dy * dy + dz * dz) || 1e-6; dx /= l; dy /= l; dz /= l;
      if (c[4] && pq >= 0) { turn(this.Q, pq, 0, 0, 1, F3); const f = dx * F3[0] + dy * F3[1] + dz * F3[2] - 0.05; if (f > 0) { dx -= F3[0] * f; dy -= F3[1] * f; dz -= F3[2] * f; l = sqrt(dx * dx + dy * dy + dz * dz) || 1; dx /= l; dy /= l; dz /= l; } }
      const e = dx * gx + dy * gy + dz * gz; if (e < cr) { let ux = dx - gx * e, uy = dy - gy * e, uz = dz - gz * e; l = sqrt(ux * ux + uy * uy + uz * uz) || 1; const sn = sqrt(1 - cr * cr) / l; dx = gx * cr + ux * sn; dy = gy * cr + uy * sn; dz = gz * cr + uz * sn; }
      x = hx + dx * L; y = hy + dy * L; z = hz + dz * L; if (h > 1e-4) { vx = (x - ox) / h; vy = (y - oy) / h; vz = (z - oz) / h; }
    }
    j.x = x; j.y = y; j.z = z; const vm = 26, sp = sqrt(vx * vx + vy * vy + vz * vz), sl = sp > vm ? vm / sp : 1; j.vx = vx * sl; j.vy = vy * sl; j.vz = vz * sl;
    // The shortest turn from where the pose points to where the tip really is, put back into the bone.
    const w = 1 + gx * dx + gy * dy + gz * dz; if (w < 0.02) return; QD[0] = gy * dz - gz * dy; QD[1] = gz * dx - gx * dz; QD[2] = gx * dy - gy * dx; QD[3] = w; const l = 1 / sqrt(QD[0] ** 2 + QD[1] ** 2 + QD[2] ** 2 + w * w); for (let i = 0; i < 4; i++) QD[i] *= l; quat(QD, 0, QG, 0, QL, 0); QG.set(QL); const P = pq >= 0 ? this.Q : QM, o = pq >= 0 ? pq : 0; QD[0] = -P[o]; QD[1] = -P[o + 1]; QD[2] = -P[o + 2]; QD[3] = P[o + 3]; quat(QD, 0, QG, 0, QL, 0); q.set(QL[0], QL[1], QL[2], QL[3]);
  }
}

// ---- A body in the air. All in tiles and seconds; H: half its height, r: half its thickness, both as drawn.
export class Tumble {
  constructor(dx, dz, k, H, r, up = 0) { const l = Math.hypot(dx, dz) || 1; this.dx = dx / l; this.dz = dz / l; this.H = H; this.r = r; this.x = this.z = 0; this.y = H + up; this.vx = this.dx * 3.1 * k; this.vz = this.dz * 3.1 * k; this.vy = up ? 1.2 : 4.4 * sqrt(k); this.a = 0; this.w = (up ? 7 : 6.2) * (0.85 + Math.random() * 0.3); this.n = 0; this.hit = 0; this.t = 0; this.floor = up ? -99 : 0; }
  step(dt) {
    this.t += dt; this.hit = 0; const s = dt > 0.02 ? 2 : 1, h = dt / s; for (let i = 0; i < s; i++) {
      this.vy -= 19 * h; this.x += this.vx * h; this.z += this.vz * h; this.y += this.vy * h; this.a += this.w * h; const e = abs(cos(this.a)) * this.H + abs(sin(this.a)) * this.r; if (this.y <= e) {
        this.y = e; const to = (Math.floor(this.a / PI) + 0.5) * PI; if (this.vy < -1.5) { if (!this.n++) this.hit = min(1, -this.vy / 6); this.vy *= -0.34; this.vx *= 0.62; this.vz *= 0.62; this.w *= 0.55; } else { this.vy = max(0, this.vy); const f = exp(-7 * h); this.vx *= f; this.vz *= f; this.w += ((to - this.a) * 130 - this.w * 13) * h; }
      } }
  }
}
