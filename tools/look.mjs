// Stills of models: node tools/look.mjs name[,name] [out.png] [views]. Each from four sides, big, plus at phone size.
import { renderer, shot, pixels, buf, sky, THREE, createCanvas, fs } from './glnode.mjs'; import { parseModel, packTextures, unitMaterial, makeUnit } from '../src/gfx/model.js';
const names = process.argv[2].split(','), out = process.argv[3] || 'work/shots/look.png', S = +(process.env.S || 460), D = process.env.DIR || 'work/units';
const { r, gl } = renderer(S, S); const env = sky(r); r.toneMapping = THREE.NeutralToneMapping; r.toneMappingExposure = 1;
const V = [[0.5, 0.35], [0, 0.95], [2.3, 0.4], [-1.57, 0.15]]; const c = createCanvas(S * V.length + S / 2, S * names.length), g = c.getContext('2d');
let row = 0;
for (const n of names) {
  const sc = new THREE.Scene(); sc.background = new THREE.Color('#7d8a6e'); sc.environment = process.env.NOENV ? null : env; sc.environmentIntensity = 0.5;
  const M = parseModel(buf(`${D}/${n}.bin`)), T = packTextures(await pixels(`${D}/${n}.webp`), await pixels(`${D}/${n}_d.webp`)); const u = makeUnit(M, unitMaterial(T)); sc.add(u.mesh); if (process.env.OPEN && u.by.lid) u.by.lid.rotation.x = -+process.env.OPEN;
  const R = Math.max(M.size[0], M.size[1], M.size[2]) * 0.62, cy = M.lo[1] + M.size[1] / 2, cz = M.lo[2] + M.size[2] / 2;
  const sun = new THREE.DirectionalLight('#ffe9c4', 2.6); sun.position.set(-4, 7, 4); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -2, right: 2, top: 2, bottom: -2, near: 1, far: 20 }); sun.shadow.bias = -0.002; sun.shadow.normalBias = 0.02; sc.add(sun);
  const fl = new THREE.Mesh(new THREE.CircleGeometry(6, 40), new THREE.MeshStandardMaterial({ color: '#7d8a5e', roughness: 1 })); fl.rotation.x = -Math.PI / 2; fl.position.y = Math.min(0, M.lo[1]); fl.receiveShadow = true; sc.add(fl);
  for (let i = 0; i < V.length; i++) { const [a, e] = V[i], cam = new THREE.PerspectiveCamera(24, 1, 0.1, 50), d = R / Math.tan(12 * Math.PI / 180) * 0.86; cam.position.set(Math.sin(a) * Math.cos(e) * d, cy + Math.sin(e) * d, cz + Math.cos(a) * Math.cos(e) * d); cam.lookAt(0, cy, cz); r.render(sc, cam); g.drawImage(shot(gl, S, S), i * S, row * S); if (i < 2) g.drawImage(shot(gl, S, S), V.length * S, row * S + i * S / 2, S / 4, S / 4); }
  const er = gl.getError(); if (er) console.log('gl error', er); row++;
}
fs.writeFileSync(out, await c.encode('png')); console.log(out);
