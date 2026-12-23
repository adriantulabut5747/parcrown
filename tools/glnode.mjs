// A three.js renderer inside Node, to take stills without a browser.
import createGL from 'gl'; import * as THREE from 'three'; import { createCanvas, loadImage, ImageData } from '@napi-rs/canvas'; import fs from 'fs';
export function renderer(W, H, o = {}) {
  const gl = createGL(W, H, { antialias: true, alpha: false, preserveDrawingBuffer: true, ...o }, { contextType: 'webgl2' });
  const gau = gl.getActiveUniform.bind(gl); gl.getActiveUniform = (p, i) => { const u = gau(p, i); if (u && u.size > 1 && !u.name.endsWith(']')) return { name: u.name + '[0]', size: u.size, type: u.type }; return u; };
  const canvas = { width: W, height: H, style: {}, addEventListener() {}, removeEventListener() {}, getContext: () => gl };
  const r = new THREE.WebGLRenderer({ canvas, context: gl, antialias: true }); r.setSize(W, H, false);
  r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.debug.checkShaderErrors = true;
  return { r, gl, canvas };
}
export function shot(gl, W, H) { const b = new Uint8Array(W * H * 4); gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, b); const c = createCanvas(W, H), g = c.getContext('2d'), im = g.createImageData(W, H); for (let y = 0; y < H; y++) im.data.set(b.subarray((H - 1 - y) * W * 4, (H - y) * W * 4), y * W * 4); for (let i = 3; i < im.data.length; i += 4) im.data[i] = 255; g.putImageData(im, 0, 0); return c; }
export async function pixels(path) { const i = await loadImage(path), c = createCanvas(i.width, i.height), g = c.getContext('2d'); g.drawImage(i, 0, 0); return g.getImageData(0, 0, i.width, i.height); }
export const buf = (p) => { const b = fs.readFileSync(p); return b.buffer.slice(b.byteOffset, b.byteOffset + b.length); };
export { createCanvas, loadImage, THREE, fs };
// A quiet sky to light things by: warm key, cool fill.
export function sky(r, top = [0.55, 0.72, 1.0], mid = [0.95, 0.93, 0.85], low = [0.26, 0.24, 0.17], k = 1) {
  const W = 64, H = 32, d = new Float32Array(W * H * 4);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const v = 1 - (y + 0.5) / H * 2, i = (y * W + x) * 4, a = (x + 0.5) / W * 6.283; for (let c = 0; c < 3; c++) { let q = v > 0 ? mid[c] + (top[c] - mid[c]) * Math.min(1, v * 1.7) : mid[c] * 0.55 + (low[c] - mid[c] * 0.55) * Math.min(1, -v * 3); const s = Math.max(0, Math.cos(a - 2.4)) * Math.max(0, 1 - Math.abs(v - 0.55) * 1.6); q += [5, 4.2, 3][c] * Math.pow(s, 6); d[i + c] = q * k; } d[i + 3] = 1; }
  const t = new THREE.DataTexture(d, W, H, THREE.RGBAFormat, THREE.FloatType); t.mapping = THREE.EquirectangularReflectionMapping; t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true;
  const p = new THREE.PMREMGenerator(r); return p.fromEquirectangular(t).texture;
}
