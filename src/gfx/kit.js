// Everything a battle needs to be drawn, loaded in the order it is needed. `io` hides where files come from.
import * as THREE from 'three'; import { parseModel, packTextures } from './model.js';
export function env(r, [top, mid, low], sunDir = [-0.62, 0.72, 0.30]) { // a small sky for metal and wet things to reflect
  const W = 64, H = 32, d = new Uint16Array(W * H * 4), hf = THREE.DataUtils.toHalfFloat, l = Math.hypot(...sunDir), s = sunDir.map((q) => q / l);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const th = (y + 0.5) / H * Math.PI, a = ((x + 0.5) / W - 0.5) * 2 * Math.PI, v = Math.cos(th), sx = Math.sin(th) * Math.cos(a), sz = Math.sin(th) * Math.sin(a), i = (y * W + x) * 4, g = Math.max(0, sx * s[0] + v * s[1] + sz * s[2]); for (let c = 0; c < 3; c++) { let q = v > 0 ? mid[c] + (top[c] - mid[c]) * Math.min(1, v * 1.7) : mid[c] * 0.5 + (low[c] - mid[c] * 0.5) * Math.min(1, -v * 3); q += [5, 4.2, 3][c] * mid[c] * Math.pow(g, 14); d[i + c] = hf(q); } d[i + 3] = hf(1); }
  const t = new THREE.DataTexture(d, W, H, THREE.RGBAFormat, THREE.HalfFloatType); t.mapping = THREE.EquirectangularReflectionMapping; t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; const p = new THREE.PMREMGenerator(r), o = p.fromEquirectangular(t).texture; p.dispose(); t.dispose(); return o;
}
export class Kit {
  constructor(io) { this.io = io; this.units = {}; this.wait = {}; this.arenas = {}; this.env = env; }
  unit(c) { return this.wait['u' + c] || (this.wait['u' + c] = Promise.all([this.io.buf(`u/${c}.bin`), this.io.pixels(`u/${c}.webp`), this.io.pixels(`u/${c}_d.webp`)]).then(([b, a, d]) => (this.units[c] = { model: parseModel(b), tex: packTextures(a, d) }))); }
  // fx and water come as two halves side by side: colours, then what would be the see-through part.
  common() { const two = (q) => { const w = q.width >> 1, h = q.height, d = q.data, o = new Uint8Array(w * h * 4); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y * w * 2 + x) * 4, j = (y * w + x) * 4; o[j] = d[i]; o[j + 1] = d[i + 1]; o[j + 2] = d[i + 2]; o[j + 3] = d[i + w * 4]; } return { data: o, width: w, height: h }; };
    return this.wait.common || (this.wait.common = Promise.all([this.io.pixels('fx/fx.webp'), this.io.pixels('fx/water.webp')]).then(([a, b]) => { const f = two(a), t = new THREE.DataTexture(f.data, f.width, f.height, THREE.RGBAFormat); t.flipY = false; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.needsUpdate = true; this.fx = t; this.water = two(b); })); }
  arena(n) { return this.arenas[n] || (this.arenas[n] = Promise.all([this.io.pixels(`a/${n}_c0.webp`), this.io.pixels(`a/${n}_h0.webp`), this.io.pixels(`a/${n}_m0.webp`), this.io.json(`a/${n}.json`)]).then(([c0, h0, m0, meta]) => ({ c0, h0, m0, meta }))); }
  async broken(n, ground) { for (const q of [1, 2]) { try { const [c, h, m] = await Promise.all([this.io.pixels(`a/${n}_c${q}.webp`), this.io.pixels(`a/${n}_h${q}.webp`), this.io.pixels(`a/${n}_m${q}.webp`)]); if (ground.tC) ground.addState(q, { c, h, m }); } catch (e) { if (this.io.warn) this.io.warn(e); } } }
}
