// The squares on the field in motion: where a card may land, what it will cover, and the squares that jump when something comes down.
import * as THREE from 'three'; import { CARDS } from '../cards.js'; import { GW, GH, N, legal, cover } from '../tilemap.js';
const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
export class Tiles {
  constructor() { this.d = new Uint8Array(N * 4); this.tex = new THREE.DataTexture(this.d, GW, GH, THREE.RGBAFormat); this.tex.minFilter = this.tex.magFilter = THREE.NearestFilter; this.tex.needsUpdate = true; this.want = new Uint8Array(N); this.L = new Float32Array(N); this.G = new Float32Array(N); this.B = new Float32Array(N); this.A = new Float32Array(N); this.cov = new Float32Array(N); this.on = false; this.k = 0; this.t = 0; this.drops = []; this.busy = false; this.key = ''; }
  // g: { card, x, y } in field units.
  show(S, me, g) {
    const key = g.card + S.es.length; if (!this.on || g.card !== this.card) { this.t = 0; this.on = true; this.card = g.card; this.key = ''; } if (key !== this.key || S.tick - this.at > 5) { this.key = key; this.at = S.tick; legal(S, me, g.card, this.want); }
    const i = Math.floor(me ? GW - g.x : g.x), j = Math.floor((me ? g.y : GH - g.y) - (CARDS[g.card].where === 'river' ? 0 : 1e-6)); this.i = i; this.j = j; this.cov.fill(0); for (const [a, b, k] of cover(g.card)) { const x = i + a, y = j + b; if (x >= 0 && y >= 0 && x < GW && y < GH) this.cov[y * GW + x] = k; }
  }
  // Only the squares where the card may go, spreading up from the hand.
  open(S, me, card) { if (!this.on || card !== this.card) { this.t = 0; this.on = true; this.card = card; this.key = ''; this.i = 9; this.j = GH; } const key = card + S.es.length; if (key !== this.key || S.tick - this.at > 5) { this.key = key; this.at = S.tick; legal(S, me, card, this.want); } this.cov.fill(0); }
  hide() { this.on = false; }
  // Something came down at view place x, z: the squares jump outwards from it.
  drop(x, z, mine, r = 2, k = 1) { if (this.drops.length > 7) this.drops.shift(); this.drops.push({ i: Math.floor(x + 9) + .5, j: Math.floor(z + 16) + .5, x: x + 9, y: z + 16, mine, r, k, t: 0 }); }
  update(dt) {
    this.t += dt; const { L, G, B, A, d } = this; this.k += ((this.on ? 1 : 0) - this.k) * Math.min(1, dt * (this.on ? 16 : 11)); const show = this.k > .004, any = show || this.drops.length; if (!any) { if (this.busy) { this.busy = false; L.fill(0); G.fill(0); d.fill(0); this.tex.needsUpdate = true; } return false; } this.busy = true;
    B.fill(0); A.fill(0); let w = 0; for (const p of this.drops) { p.t += dt; const u = p.t / (.30 + p.r * .085); if (u >= 1) continue; this.drops[w++] = p; const R = p.r * (1 - (1 - u) * (1 - u)) + .3, T = p.mine ? B : A, n = Math.ceil(p.r + 1); for (let a = -n; a <= n; a++) for (let b = -n; b <= n; b++) { const x = Math.floor(p.i) + a, y = Math.floor(p.j) + b; if (x < 0 || y < 0 || x >= GW || y >= GH) continue; const q = Math.hypot(x + .5 - p.x, y + .5 - p.y), h = clamp(1 - Math.abs(q - R) / .95, 0, 1) * (1 - u * u) * p.k, o = y * GW + x; if (h > T[o]) T[o] = h; } } this.drops.length = w;
    for (let o = 0; o < N; o++) { const i = o % GW, j = (o / GW) | 0; let l = this.on && this.want[o] ? 1 : 0; if (l && this.t < 1) { const q = Math.hypot(i - this.i, (j - this.j) * .8); l = clamp((this.t - q * .011) / .10, 0, 1); } L[o] += (l - L[o]) * Math.min(1, dt * (l > L[o] ? 40 : 14)); const c = this.on ? this.cov[o] : 0; G[o] += (c - G[o]) * Math.min(1, dt * (c > G[o] ? 34 : 11)); const k = o * 4; d[k] = L[o] * 255; d[k + 1] = G[o] * 255; d[k + 2] = B[o] * 255; d[k + 3] = A[o] * 255; }
    this.tex.needsUpdate = true; return true;
  }
}
