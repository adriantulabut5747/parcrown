// Reads the models made by tools/art/build.py and dresses them: one skinned mesh, two pictures, one material.
import * as THREE from 'three';
import { WATER } from './place.js';

export function parseModel(buf) {
  const dv = new DataView(buf), hl = dv.getUint32(4, true);
  const head = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 8, hl)));
  let o = 8 + hl; const { n, f, lo, size } = head;
  const q = new Uint16Array(buf.slice(o, o + n * 6)); o += n * 6;
  const uv = new Uint16Array(buf.slice(o, o + n * 4)); o += n * 4;
  const nr = new Int8Array(buf.slice(o, o + n * 3)); o += n * 3;
  const si = new Uint8Array(buf.slice(o, o + n * 4)); o += n * 4;
  const sw = new Uint8Array(buf.slice(o, o + n * 4)); o += n * 4;
  o += o % 2;
  const idx = new Uint16Array(buf.slice(o, o + f * 6));
  const pos = new Float32Array(n * 3), nrm = new Int8Array(n * 4);
  for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) { pos[i * 3 + k] = lo[k] + q[i * 3 + k] / 65535 * size[k]; nrm[i * 4 + k] = nr[i * 3 + k]; }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(nrm, 4, true));
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2, true));
  g.setAttribute('skinIndex', new THREE.BufferAttribute(si, 4));
  g.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4, true));
  g.setIndex(new THREE.BufferAttribute(idx, 1));
  g.computeBoundingSphere(); g.boundingSphere.radius *= 1.8;
  return { geo: g, bones: head.bones, meta: head.meta || {}, lo, size };
}

// col: picture of colours. dat: picture of relief x | relief y over roughness | metal and glow | team. Packed into two textures.
export function packTextures(col, dat, aniso = 4) {
  const T = col.width, H = T >> 1, A = new Uint8Array(T * T * 4), B = new Uint8Array(T * T * 4), c = col.data, d = dat.data, W = dat.width;
  for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) {
    const i = (y * T + x) * 4, h = ((T + (y >> 1)) * W + (x >> 1)) * 4;
    A[i] = c[i]; A[i + 1] = c[i + 1]; A[i + 2] = c[i + 2]; A[i + 3] = d[h + H * 8];
    B[i] = d[(y * W + x) * 4]; B[i + 1] = d[(y * W + x + T) * 4]; B[i + 2] = d[h]; B[i + 3] = d[h + H * 4];
  }
  const mk = (data, srgb) => { const t = new THREE.DataTexture(data, T, T, THREE.RGBAFormat); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = aniso; t.needsUpdate = true; return t; };
  return { a: mk(A, true), b: mk(B, false) };
}

// Things every unit's material shares: changed once a frame.
export const world = {
  uTime: { value: 0 }, uRim: { value: new THREE.Color(0.30, 0.34, 0.42) }, uRimDir: { value: new THREE.Vector3(-0.3, 0.75, -0.6) },
  uWet: { value: 0 }, uDeep: { value: new THREE.Vector3(1.15, 0.42, 0.5) }, uScat: { value: new THREE.Vector3(0.02, 0.085, 0.07) }, // the river, over whatever stands below its surface
};
// Per unit uniforms: team colour, hit flash, frozen, dissolve, fade, shade of the ground it stands on.
const CROWD = `flat varying vec4 cA, cB, cC, cD, cE;
#define uTeam cA.rgb
#define uFlash cA.a
#define uTint cB
#define uGain cC
#define uDis cD.x
#define uSun cD.y
#define uGhost cD.z
#define uGlow cD.w
#define uFlashCol cE.rgb
`; // the same numbers, read from the unit's own row when a whole kind is drawn at once
export function unitMaterial(tex, opts = {}) {
  const m = new THREE.MeshStandardMaterial({ map: tex.a, normalMap: tex.b, roughness: 1, metalness: 1, envMapIntensity: 1, side: opts.double ? THREE.DoubleSide : THREE.FrontSide });
  const u = m.userData.u = { uTeam: { value: new THREE.Color('#3f86ff') }, uFlash: { value: 0 }, uFlashCol: { value: new THREE.Color(1, 1, 1) }, uDis: { value: 0 }, uDisCol: { value: new THREE.Color(1, 0.6, 0.2) }, uTint: { value: new THREE.Vector4(1, 1, 1, 0) }, uSun: { value: 1 }, uGhost: { value: 0 }, uGlow: { value: 1 }, uGain: { value: new THREE.Vector4(1, 1, 1, .05) } };
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u, world);
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>
${opts.crowd ? CROWD : 'uniform vec3 uTeam, uFlashCol; uniform vec4 uTint, uGain; uniform float uFlash, uDis, uSun, uGhost, uGlow;'} uniform vec3 uDisCol, uRim, uRimDir, uDeep, uScat; uniform float uWet, uTime; float gTeam; vec4 gB; float gGlow;
float h13(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}`)
      .replace('#include <map_fragment>', `vec4 tA=texture2D(map,vMapUv); gTeam=tA.a; gB=texture2D(normalMap,vNormalMapUv);
diffuseColor.rgb=mix(tA.rgb*uGain.rgb, uTeam*(tA.r*1.55), gTeam);
float disN=0.;
if(uDis>0.){ disN=h13(floor(vec3(vMapUv*46.,1.)))*.55+h13(floor(vec3(vMapUv*13.,2.)))*.45; if(disN<uDis) discard; }
diffuseColor.rgb=mix(diffuseColor.rgb,uTint.rgb,uTint.a);`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=clamp(gB.b,.08,1.);')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor=gB.a<.49?clamp(gB.a/.47,0.,1.):0.; gGlow=gB.a>.49?clamp((gB.a-.5)*2.,0.,1.):0.;')
      .replace('#include <normal_fragment_maps>', `vec3 mapN=vec3(gB.rg*2.-1.,0.); mapN.z=sqrt(max(1.-dot(mapN.xy,mapN.xy),.02)); normal=normalize(tbn*mapN);`)
      .replace('#include <emissivemap_fragment>', `totalEmissiveRadiance+=diffuseColor.rgb*gGlow*2.6*uGlow;
{ vec3 vd=normalize(vViewPosition); float fr=pow(1.-clamp(dot(normal,vd),0.,1.),3.4); vec3 rd=normalize((viewMatrix*vec4(uRimDir,0.)).xyz);
  float rk=fr*smoothstep(-.25,.7,dot(normal,rd)); totalEmissiveRadiance+=uRim*rk*.85*(.35+.65*uSun)+uTeam*fr*uGain.w;
  float fk=clamp(dot(normal,normalize(vd+vec3(.12,-.42,0.)))*1.25-.25,0.,1.); totalEmissiveRadiance+=diffuseColor.rgb*(uRim*.5+.07)*fk*(1.-metalnessFactor); } // light thrown back up by the ground, so faces under a brim stay readable
totalEmissiveRadiance=mix(totalEmissiveRadiance,uFlashCol*1.1,uFlash); diffuseColor.rgb*=1.-uFlash*.8;
if(uDis>0.) totalEmissiveRadiance+=uDisCol*3.*smoothstep(uDis+.09,uDis,disN);`)
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
reflectedLight.directDiffuse*=uSun; reflectedLight.directSpecular*=uSun;`)
      .replace('#include <opaque_fragment>', `if(uGhost>0.){ vec3 vd=normalize(vViewPosition); float fr=pow(1.-clamp(dot(normal,vd),0.,1.),2.2); outgoingLight=mix(outgoingLight*1.15,uTeam*(1.1+1.7*fr),.06+.8*fr); diffuseColor.a=uGhost*(.86+.14*fr);}
if(uWet>0.){ vec3 vq=-vViewPosition-viewMatrix[3].xyz; float wy=dot(viewMatrix[1].xyz,vq), wz=dot(viewMatrix[2].xyz,vq), wx=dot(viewMatrix[0].xyz,vq), dd=${WATER.toFixed(3)}-wy+sin(wx*5.+uTime*2.6)*.018+sin(wz*7.-uTime*2.1+wx*3.)*.016;
  if(abs(wz)<1.62&&dd>0.){ outgoingLight=outgoingLight*exp(-uDeep*dd*3.4)*(1.-.25*smoothstep(0.,.3,dd))+uScat*(1.-exp(-dd*3.2)); outgoingLight=mix(outgoingLight,vec3(.72,.84,.82),smoothstep(1.9,.5,dd/max(fwidth(dd),1e-4))*.7*step(dd,.09)); } else if(abs(wz)<1.62&&dd>-.10) outgoingLight*=.62+.38*smoothstep(0.,-.10,dd); }
#include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'unit7';
  return m;
}

export function makeRig(model) {
  const bones = [], by = {};
  model.bones.forEach(([name, p, at], i) => { const b = new THREE.Bone(); b.name = name; bones.push(b); by[name] = b; b.userData.at = at; if (p >= 0) { const q = model.bones[p][2]; b.position.set(at[0] - q[0], at[1] - q[1], at[2] - q[2]); bones[p].add(b); } else b.position.set(...at); b.userData.rest = b.position.clone(); });
  return { bones, by, root: bones[0] };
}
export function makeUnit(model, material) {
  const mesh = new THREE.SkinnedMesh(model.geo, material), rig = makeRig(model);
  for (const b of rig.bones) if (!b.parent) mesh.add(b);
  mesh.updateMatrixWorld(true);
  mesh.bind(new THREE.Skeleton(rig.bones)); mesh.frustumCulled = false; mesh.castShadow = true; mesh.receiveShadow = true;
  return { mesh, ...rig, model };
}
