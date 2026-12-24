// Lighter copies of every unit: lists of triangles over the same points, one for the field and one for the shadow. node tools/lod.mjs after `pack.py units`.
import fs from 'fs'; import { MeshoptSimplifier as S } from 'meshoptimizer'; import { parseModel } from '../src/gfx/model.js';
await S.ready; const D = new URL('../assets/u/', import.meta.url).pathname, head = {}, parts = [];
for (const f of fs.readdirSync(D).filter((q) => q.endsWith('.bin') && !/^(bits|lod|chest)/.test(q)).sort()) {
  const b = fs.readFileSync(D + f), m = parseModel(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)), g = m.geo, P = g.attributes.position.array, n = P.length / 3, idx = new Uint32Array(g.index.array), N = g.attributes.normal.array, U = g.attributes.uv.array, I = g.attributes.skinIndex.array, W = g.attributes.skinWeight.array;
  // what must stay close: the way a point faces, where it sits in the picture, and which bones carry it (each bone is a fixed random direction)
  const K = 9, A = new Float32Array(n * K), R = Array.from({ length: 40 }, (_, i) => [0, 1, 2, 3].map((k) => Math.sin(i * 12.9898 + k * 78.233) * 43758.5453 % 1));
  for (let i = 0; i < n; i++) { for (let k = 0; k < 3; k++) A[i * K + k] = N[i * 4 + k] / 127; A[i * K + 3] = U[i * 2] / 65535; A[i * K + 4] = U[i * 2 + 1] / 65535; let s = 0; for (let j = 0; j < 4; j++) s += W[i * 4 + j]; for (let j = 0; j < 4; j++) for (let k = 0; k < 4; k++) A[i * K + 5 + k] += R[I[i * 4 + j]][k] * W[i * 4 + j] / (s || 1); }
  const cut = (share, err, w) => { const [r, e] = S.simplifyWithAttributes(idx, P, 3, A, K, w, null, Math.floor(idx.length * share / 3) * 3, err, share < 0.3 ? ['Prune'] : []); return [Uint16Array.from(r), e]; };
  const [a, ea] = cut(0.5, 0.02, [0.35, 0.35, 0.35, 1, 1, 0.2, 0.2, 0.2, 0.2]), [s, es] = cut(0.2, 0.06, [0.05, 0.05, 0.05, 0, 0, 0.2, 0.2, 0.2, 0.2]), k = f.slice(0, -4); head[k] = [a.length, s.length]; parts.push(a, s);
  console.log(k.padEnd(10), idx.length / 3, '->', a.length / 3, ea.toFixed(4), 'shadow', s.length / 3, es.toFixed(4));
}
let h = JSON.stringify(head); while ((h.length + 4) % 4) h += ' '; const l = Buffer.alloc(4); l.writeUInt32LE(h.length); const o = Buffer.concat([l, Buffer.from(h), ...parts.map((p) => Buffer.from(p.buffer, p.byteOffset, p.byteLength))]); fs.writeFileSync(D + 'lod.bin', o); console.log('lod.bin', o.length);
