// Draws a whole army cheaply. Every unit on the field gets one row of a small float picture (its colours, then three texels for each bone);
// all units of one kind are then a single draw, whoever owns them. No bone textures, materials or uniforms per unit.
import * as THREE from 'three';
import { unitMaterial, makeRig } from './model.js';
const W = 5 + 26 * 3, ROWS = 120;
const HEAD = `attribute vec4 skinIndex, skinWeight; uniform highp sampler2D tBones; uniform int uStart; vec4 cM0, cM1, cM2;`,
  FETCH = `{ int r=uStart+gl_InstanceID; ivec4 k=ivec4(skinIndex+.5)*3+5; vec4 w=skinWeight/max(dot(skinWeight,vec4(1.)),1e-4);
cM0=texelFetch(tBones,ivec2(k.x,r),0)*w.x+texelFetch(tBones,ivec2(k.y,r),0)*w.y+texelFetch(tBones,ivec2(k.z,r),0)*w.z+texelFetch(tBones,ivec2(k.w,r),0)*w.w;
cM1=texelFetch(tBones,ivec2(k.x+1,r),0)*w.x+texelFetch(tBones,ivec2(k.y+1,r),0)*w.y+texelFetch(tBones,ivec2(k.z+1,r),0)*w.z+texelFetch(tBones,ivec2(k.w+1,r),0)*w.w;
cM2=texelFetch(tBones,ivec2(k.x+2,r),0)*w.x+texelFetch(tBones,ivec2(k.y+2,r),0)*w.y+texelFetch(tBones,ivec2(k.z+2,r),0)*w.z+texelFetch(tBones,ivec2(k.w+2,r),0)*w.w; }`,
  MOVE = `{ vec4 p=vec4(transformed,1.); transformed=vec3(dot(cM0,p),dot(cM1,p),dot(cM2,p)); }`;
const N = (n) => `#include <${n}>`;

export class Crowd {
  constructor(scene) {
    this.scene = scene; this.data = new Float32Array(W * ROWS * 4); this.tex = new THREE.DataTexture(this.data, W, ROWS, THREE.RGBAFormat, THREE.FloatType); this.tex.minFilter = this.tex.magFilter = THREE.NearestFilter; this.tex.needsUpdate = true;
    this.kinds = new Map(); this.live = 0; this.box = new THREE.Sphere(new THREE.Vector3(), 100);
  }
  kind(name, model, tex) {
    let K = this.kinds.get(name); if (K) return K; const src = model.geo, full = src.index.array, L = this.lods?.[name]; let all = src.index, at = null;
    if (L) { const n = full.length, a = L[0].length, b = L[1].length, I = new Uint16Array(n + a + b); I.set(full); I.set(L[0], n); I.set(L[1], n + a); all = new THREE.BufferAttribute(I, 1); at = [[0, n], [n, a], [n + a, b]]; } // whole, light and shadow lists behind each other in one buffer
    const g = (inst) => { const q = new THREE.InstancedBufferGeometry(); for (const a of ['position', 'normal', 'uv', 'skinIndex', 'skinWeight']) q.setAttribute(a, src.attributes[a]); q.setIndex(all); q.instanceCount = 0; q.boundingSphere = this.box; return q; };
    const solid = this.mesh(g(), unitMaterial(tex, { crowd: 1 }), true), ghost = this.mesh(g(), unitMaterial(tex, { crowd: 1 }), false), pre = this.mesh(g(), new THREE.MeshBasicMaterial({ colorWrite: false, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 2 }), false);
    if (at) { const put = (m, k) => m.geometry.setDrawRange(at[k][0], at[k][1]); for (const m of [solid, ghost, pre]) put(m, this.fine ? 0 : 1); solid.onBeforeShadow = () => put(solid, 2); solid.onAfterShadow = () => put(solid, this.fine ? 0 : 1); }
    ghost.material.transparent = true; ghost.renderOrder = 3; pre.renderOrder = 2; pre.material.transparent = true; this.scene.add(solid, ghost, pre);
    this.kinds.set(name, K = { name, model, solid, ghost, pre, live: [] }); return K;
  }
  mesh(g, m, shadow) {
    const M = new THREE.Mesh(g, m), start = { value: 0 }, bones = { value: this.tex }, patch = (s, full) => { s.uniforms.uStart = start; s.uniforms.tBones = bones; let v = s.vertexShader.replace(N('common'), `${N('common')}\n${HEAD}${full ? '\nflat varying vec4 cA, cB, cC, cD, cE;' : ''}`).replace(N('skinbase_vertex'), FETCH + (full ? '\n{ int r=uStart+gl_InstanceID; cA=texelFetch(tBones,ivec2(0,r),0); cB=texelFetch(tBones,ivec2(1,r),0); cC=texelFetch(tBones,ivec2(2,r),0); cD=texelFetch(tBones,ivec2(3,r),0); cE=texelFetch(tBones,ivec2(4,r),0); }' : '')).replace(N('skinnormal_vertex'), 'objectNormal=vec3(dot(cM0.xyz,objectNormal),dot(cM1.xyz,objectNormal),dot(cM2.xyz,objectNormal));').replace(N('skinning_vertex'), MOVE); return v; };
    if (m.isMeshStandardMaterial) { const old = m.onBeforeCompile; m.onBeforeCompile = (s, r) => { old(s, r); s.vertexShader = patch(s, true); }; m.customProgramCacheKey = () => 'crowd1'; }
    else { m.onBeforeCompile = (s) => { s.vertexShader = patch(s, false).replace('#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )', '#if 0').replace(N('begin_vertex'), FETCH + '\n' + N('begin_vertex')); }; m.customProgramCacheKey = () => 'crowdP1'; }
    if (shadow) { const d = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }); d.onBeforeCompile = (s) => { s.vertexShader = patch(s, false).replace(N('project_vertex'), `if(texelFetch(tBones,ivec2(4,uStart+gl_InstanceID),0).w<.5) transformed=vec3(0.,-90.,0.);\n${N('project_vertex')}`); }; d.customProgramCacheKey = () => 'crowdD1'; M.customDepthMaterial = d; M.castShadow = true; }
    M.receiveShadow = shadow; M.frustumCulled = false; M.matrixAutoUpdate = false; M.visible = false; M.userData.start = start; return M;
  }
  // One puppet: the same handles as a normal skinned model, but nothing of it is in the scene.
  make(name) {
    const K = this.kinds.get(name), rig = makeRig(K.model), mesh = new THREE.Object3D(); mesh.castShadow = true; for (const b of rig.bones) b.matrixAutoUpdate = false;
    const n = rig.bones.length, u = { mesh, ...rig, model: K.model, par: K.model.bones.map((b) => b[1]), W: new Float32Array(n * 12) }, V = (v) => ({ value: v }), un = { uTeam: V(new THREE.Color()), uFlash: V(0), uFlashCol: V(new THREE.Color(1, 1, 1)), uDis: V(0), uTint: V(new THREE.Vector4(1, 1, 1, 0)), uSun: V(1), uGhost: V(0), uGlow: V(1), uGain: V(new THREE.Vector4(1, 1, 1, 0.05)) };
    mesh.material = { userData: { u: un } }; return { u, un, K, mat: {} };
  }
  add(o) { o.K.live.push(o); this.live++; } remove(o) { const L = o.K.live, i = L.indexOf(o); if (i >= 0) { L[i] = L[L.length - 1]; L.pop(); this.live--; } }
  // World matrices of a puppet, parent times child, in one flat pass.
  solve(u) {
    const w = u.W, B = u.bones, P = u.par, M = u.mesh; let q = M.quaternion, s = M.scale, p = M.position, x = q.x, y = q.y, z = q.z, k = q.w, a0 = (1 - 2 * (y * y + z * z)) * s.x, a1 = 2 * (x * y - z * k) * s.y, a2 = 2 * (x * z + y * k) * s.z, a3 = p.x, b0 = 2 * (x * y + z * k) * s.x, b1 = (1 - 2 * (x * x + z * z)) * s.y, b2 = 2 * (y * z - x * k) * s.z, b3 = p.y, c0 = 2 * (x * z - y * k) * s.x, c1 = 2 * (y * z + x * k) * s.y, c2 = (1 - 2 * (x * x + y * y)) * s.z, c3 = p.z;
    for (let i = 0, o = 0; i < B.length; i++, o += 12) {
      const b = B[i], pi = P[i] * 12; q = b.quaternion; s = b.scale; p = b.position; x = q.x; y = q.y; z = q.z; k = q.w; const X = p.x, Y = p.y, Z = p.z, m0 = (1 - 2 * (y * y + z * z)) * s.x, m1 = 2 * (x * y - z * k) * s.y, m2 = 2 * (x * z + y * k) * s.z, n0 = 2 * (x * y + z * k) * s.x, n1 = (1 - 2 * (x * x + z * z)) * s.y, n2 = 2 * (y * z - x * k) * s.z, l0 = 2 * (x * z - y * k) * s.x, l1 = 2 * (y * z + x * k) * s.y, l2 = (1 - 2 * (x * x + y * y)) * s.z;
      let A0 = a0, A1 = a1, A2 = a2, A3 = a3, B0 = b0, B1 = b1, B2 = b2, B3 = b3, C0 = c0, C1 = c1, C2 = c2, C3 = c3; if (pi >= 0) { A0 = w[pi]; A1 = w[pi + 1]; A2 = w[pi + 2]; A3 = w[pi + 3]; B0 = w[pi + 4]; B1 = w[pi + 5]; B2 = w[pi + 6]; B3 = w[pi + 7]; C0 = w[pi + 8]; C1 = w[pi + 9]; C2 = w[pi + 10]; C3 = w[pi + 11]; }
      w[o] = A0 * m0 + A1 * n0 + A2 * l0; w[o + 1] = A0 * m1 + A1 * n1 + A2 * l1; w[o + 2] = A0 * m2 + A1 * n2 + A2 * l2; w[o + 3] = A0 * X + A1 * Y + A2 * Z + A3;
      w[o + 4] = B0 * m0 + B1 * n0 + B2 * l0; w[o + 5] = B0 * m1 + B1 * n1 + B2 * l1; w[o + 6] = B0 * m2 + B1 * n2 + B2 * l2; w[o + 7] = B0 * X + B1 * Y + B2 * Z + B3;
      w[o + 8] = C0 * m0 + C1 * n0 + C2 * l0; w[o + 9] = C0 * m1 + C1 * n1 + C2 * l1; w[o + 10] = C0 * m2 + C1 * n2 + C2 * l2; w[o + 11] = C0 * X + C1 * Y + C2 * Z + C3;
    }
  }
  row(o, r) {
    const u = o.u, U = o.un, w = u.W, d = this.data, B = u.bones; let k = r * W * 4; if (u.rig?.fresh) u.rig.fresh = 0; else this.solve(u); const T = U.uTeam.value, I = U.uTint.value, G = U.uGain.value, F = U.uFlashCol.value;
    d[k] = T.r; d[k + 1] = T.g; d[k + 2] = T.b; d[k + 3] = U.uFlash.value; d[k + 4] = I.x; d[k + 5] = I.y; d[k + 6] = I.z; d[k + 7] = I.w; d[k + 8] = G.x; d[k + 9] = G.y; d[k + 10] = G.z; d[k + 11] = G.w; d[k + 12] = U.uDis.value; d[k + 13] = U.uSun.value; d[k + 14] = U.uGhost.value; d[k + 15] = U.uGlow.value; d[k + 16] = F.r; d[k + 17] = F.g; d[k + 18] = F.b; d[k + 19] = u.mesh.castShadow && !U.uGhost.value && !U.uDis.value ? 1 : 0; k += 20;
    for (let i = 0, q = 0; i < B.length; i++, q += 12, k += 12) { const a = B[i].userData.at, X = a[0], Y = a[1], Z = a[2]; for (let j = 0; j < 12; j += 4) { const e = w[q + j], f = w[q + j + 1], g = w[q + j + 2]; d[k + j] = e; d[k + j + 1] = f; d[k + j + 2] = g; d[k + j + 3] = w[q + j + 3] - e * X - f * Y - g * Z; } }
  }
  // Fills the picture for this frame and sets how many of each kind to draw.
  update() {
    let r = 0; for (const K of this.kinds.values()) {
      const L = K.live, a = r; for (let i = 0; i < L.length && r < ROWS; i++) if (L[i].u.mesh.visible && !(L[i].un.uGhost.value > 0)) this.row(L[i], r++); const b = r; for (let i = 0; i < L.length && r < ROWS; i++) if (L[i].u.mesh.visible && L[i].un.uGhost.value > 0) this.row(L[i], r++);
      this.set(K.solid, a, b - a); this.set(K.ghost, b, r - b); this.set(K.pre, b, r - b);
    } this.rows = r; if (r) this.tex.needsUpdate = true;
  }
  set(m, start, n) { m.userData.start.value = start; m.geometry.instanceCount = n; m.visible = n > 0; }
  // Where a spot fixed to a bone is in the world right now (after update).
  at(o, name, x = 0, y = 0, z = 0, out = [0, 0, 0]) { const i = o.u.bones.indexOf(o.u.by[name]) * 12, w = o.u.W; if (i < 0) return null; for (let j = 0; j < 3; j++) out[j] = w[i + j * 4] * x + w[i + j * 4 + 1] * y + w[i + j * 4 + 2] * z + w[i + j * 4 + 3]; return out; }
  dispose() { this.tex.dispose(); for (const K of this.kinds.values()) for (const m of [K.solid, K.ghost, K.pre]) { m.geometry.dispose(); m.material.dispose(); m.customDepthMaterial?.dispose(); } }
}
