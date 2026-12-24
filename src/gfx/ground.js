// The arena: one path-traced picture laid behind everything, with the height of every point, so live things can walk behind walls, throw
// shade on it, wade in its river and light it up. Water, wind, falling water and clouds are done here, on top of the picture.
import * as THREE from 'three';
import { TILT, DIST, FW, FV, ST, CT, NEAR, FAR, WATER, project, unproject } from './place.js'; export { TILT, DIST, FW, FV, ST, CT, NEAR, FAR, WATER, project, unproject };
export const UP = new THREE.Vector3(0, CT, -ST), EYE = new THREE.Vector3(0, DIST * ST, DIST * CT);

const VERT = `varying vec2 vS; uniform vec4 uView; void main(){ vS=uView.xy+position.xy*uView.zw; gl_Position=vec4(position.xy,1.,1.); }`;
const FRAG = `
precision highp float; precision highp sampler2DShadow;
varying vec2 vS; uniform sampler2D tC, tM, tW; uniform sampler2DShadow tS; uniform mat4 uShM; uniform float uT, uShOn, uWind, uZone, uGrid, uPx, uQ, uFlash, uDark; uniform sampler2D tG; uniform vec3 uDeep, uScat, uSky, uSunC; uniform vec4 uL[4]; uniform vec3 uLC[4]; uniform vec4 uRing; uniform vec3 uZC;
const float ST=${ST}, CT=${CT}, D=${DIST.toFixed(1)}; const vec3 E=vec3(0.,${EYE.y},${EYE.z});
vec3 at(vec2 s,float h,out float t){ vec3 P=vec3(s.x,s.y*CT,-s.y*ST); t=(h-E.y)/(P.y-E.y); return E+t*(P-E); }
float sh(vec3 w){ if(uShOn<.5) return 1.; vec4 c=uShM*vec4(w,1.); vec3 q=c.xyz/c.w; if(any(greaterThan(abs(q.xy-.5),vec2(.495)))) return 1.; q.z-=.0012; vec2 px=vec2(1.1)/vec2(textureSize(tS,0));
  return (texture(tS,q+vec3(-px.x,-px.y*.4,0.))+texture(tS,q+vec3(px.x*.4,-px.y,0.))+texture(tS,q+vec3(px.x,px.y*.4,0.))+texture(tS,q+vec3(-px.x*.4,px.y,0.)))*.25; }
void main(){
  vec2 uv=vec2(vS.x/${FW},vS.y/${FV})*.5+.5, m=texture2D(tM,uv).rg; float fall=smoothstep(.505,.53,m.g), wd=min(m.g,.45)*(1.-fall);
  if(wd>.02){ float a=vS.x*.8+vS.y*.33; uv+=vec2(sin(uT*1.5+a)*.62+sin(uT*2.9+a*2.7+vS.y)*.3, sin(uT*1.9+a*1.3)*.22)*wd*uWind*vec2(.0062,.0030); }
  vec4 c=texture2D(tC,uv); float h=c.a*7.*1.0039-1., t; if(abs(h)<.03) h=0.; vec3 w=at(vS,h,t); float ratio=m.r, d=0., gl=0.; vec3 col=c.rgb;
  if(h<${WATER}&&fall<.5){
    float ts; vec3 s=at(vS,${WATER},ts); d=${WATER}-h; bool river=abs(s.z)<1.7; vec2 fl=river?vec2(1.,.06):vec2(.15,1.); vec2 p=s.xz*.21;
    vec4 a=texture2D(tW,p*vec2(1.,1.25)-fl*uT*.050), b=texture2D(tW,p.yx*1.9+.37-fl.yx*uT*.085); vec2 n=(a.rg+b.gr)-1., nb=(texture2D(tW,p*vec2(.8,1.)-fl*uT*.045,3.).rg+texture2D(tW,p.yx*1.3+.37-fl.yx*uT*.07,3.).gr)-1.; // the bed bends in long slow swells, not in splinters
    vec2 u2=uv+nb*vec2(.0085,.0042)*min(d*1.6,1.); vec4 c2=texture2D(tC,u2); if(c2.a*7.-1.<${WATER}) { col=c2.rgb; d=mix(d,${WATER}-(c2.a*7.-1.),.5); }
    float net=texture2D(tW,s.xz*.33+n*.09+uT*vec2(.012,.02)).a*texture2D(tW,s.zx*.27-n*.07-uT*vec2(.016,.01)).a; float lit=1.-ratio; col*=1.+net*3.2*lit*exp(-d*1.4);
    vec3 ab=exp(-uDeep*d*2.3); col=col*ab+uScat*(1.-exp(-d*1.7))*(.45+.55*(1.-ratio*.5));
    float spec=smoothstep(.30,.52,n.x*.7-n.y*.75)*lit; col+=uSky*(.045+.10*clamp(n.y*1.6+.3,0.,1.)); col+=uSunC*spec*.55;
    if(d<.3){ vec2 q=vec2(2./1200.,2./2502.); float lo=min(min(texture2D(tC,uv+vec2(q.x,0.)).a,texture2D(tC,uv-vec2(q.x,0.)).a),min(texture2D(tC,uv+vec2(0.,q.y)).a,texture2D(tC,uv-vec2(0.,q.y)).a)); d=max(d,${WATER}-(lo*7.-1.)-.10); } // foam lies on shallows, not on the outline of whatever stands in front
    float edge=smoothstep(.24,.03,d+(a.b-.5)*.20+sin(uT*1.3+s.x*2.+s.z*3.)*.03); float fm=edge*smoothstep(.18,.75,b.b*.7+a.a*.5)*.85+smoothstep(.45,.9,a.b*b.b*1.5)*.28; col=mix(col,vec3(.78,.87,.85)*(1.-ratio*.45),clamp(fm,0.,.62)); w=s; h=${WATER};
  } else if(fall>.02){ // water coming down in strands, faster as it falls, over the wet rock painted behind it
    float al=clamp((m.g-.5)*2.4,0.,1.);
    float X=vS.x+sin(vS.y*1.7+vS.x*3.)*.05+sin(vS.y*.6+1.)*.06, Y=vS.y+sin(vS.x*7.)*.12; float g0=texture2D(tW,vec2(X*.23,Y*.020+uT*.10)).b, g1=texture2D(tW,vec2(X*.62+.21,Y*.055+uT*.33)).b, g2=texture2D(tW,vec2(X*1.7+.31,Y*.13+uT*.80)).b, g3=texture2D(tW,vec2(X*4.3+.13,Y*.29+uT*1.75)).b, g4=texture2D(tW,vec2(X*1.3+.71,vS.y*.004)).b;
    float up=(texture2D(tM,uv+vec2(0.,.0035)).g+texture2D(tM,uv+vec2(0.,.0075)).g+texture2D(tM,uv+vec2(0.,.0125)).g+texture2D(tM,uv+vec2(0.,.0180)).g)*.5-1., dn=texture2D(tM,uv-vec2(0.,.004+.030*g3*g2)).g*.5+texture2D(tM,uv-vec2(0.,.040*g1)).g*.5; up=clamp(up*2.2-.1,0.,1.); float foot=smoothstep(.68,.40,dn), rag=al+(g4-.5)*1.1+(g1-.5)*.5+(g3-.5)*.25;
    float q=g0*.36+g1*.34+g2*.20+g3*.10; float body=smoothstep(.20,.46,q+(al-.5)*.26), white=smoothstep(.36,.66,q+(al-.5)*.14+foot*.15+(1.-up)*.05), glint=smoothstep(.62,.82,g2*.5+g3*.5);
    vec3 tone=mix(vec3(1.),uSky*1.7/max(max(uSky.r,uSky.g),uSky.b)*.62,.55); vec3 wt=mix(col*.50+vec3(.030,.050,.052),vec3(.34,.42,.42),body); wt=mix(wt,vec3(.80,.87,.86),white*.86); wt+=vec3(.12,.13,.12)*glint*body; wt*=tone*(1.-ratio*.30); col=mix(col,wt,smoothstep(.02,.50,rag)*smoothstep(0.,.55,up+(g4-.5)*.9+(g2-.5)*.4+.10)*(.50+.50*body)); }
  float cl=sin(w.x*.21+uT*.10)*sin(w.z*.17-uT*.07+1.)+.5*sin(w.x*.37-uT*.13+w.z*.29); col*=1.-(1.-ratio)*.34*smoothstep(.15,.95,cl);
  float s=sh(w+vec3(0.,.01,0.)); col*=mix(min(ratio*1.05,1.),1.,s);
  for(int i=0;i<4;i++){ if(uL[i].w>0.){ vec3 q=w-uL[i].xyz; float r=dot(q,q)/(uL[i].w*uL[i].w); if(r<1.) col+=(col*2.6+.03)*uLC[i]*(1.-r)*(1.-r); } }
  if(uGrid>0.&&h<.6&&abs(w.x)<9.&&abs(w.z)<16.){
    vec2 g=w.xz+vec2(9.,16.), id=floor(g), f=g-id-.5, q=abs(f); vec4 k=texture2D(tG,(id+.5)/vec2(18.,32.)); float a=uPx, sd=length(max(q-.335,0.))-.105, tile=smoothstep(a,-a,sd), rim=smoothstep(a*1.6,a*.2,abs(sd+a)), ch=mod(id.x+id.y,2.);
    if(uZone>0.){ float il=uZone*(1.-k.r); vec3 dk=mix(vec3(dot(col,vec3(.3,.5,.2))),col,.45)*vec3(.62,.36,.33)+vec3(.030,.004,.004); dk+=vec3(.10,.012,.010)*rim; col=mix(col,dk,il*.60);
      float le=k.r*uZone; vec3 lt=col*(1.16+.16*ch)+vec3(.030,.042,.055)*(.6+.8*ch); col=mix(col,mix(col*.93,lt,tile),le); col+=vec3(.16,.20,.25)*rim*le*.55;
      vec2 n=vec2(texture2D(tG,(id+vec2(sign(f.x),0.)+.5)/vec2(18.,32.)).r,texture2D(tG,(id+vec2(0.,sign(f.y))+.5)/vec2(18.,32.)).r); vec2 bd=step(n,vec2(.4))*step(.4,k.r)*(smoothstep(a*4.2,a*2.6,.5-q)+.30*exp(-(.5-q)*9.)); col+=vec3(.55,.80,1.)*max(bd.x,bd.y)*le*.85; }
    if(k.g>.004){ float z=k.g, sq=smoothstep(a,-a,max(q.x,q.y)-.47*min(1.,z*1.5+.12)); col=mix(col,uZC*(.55+.45*z)+col*.35,sq*z*.62); col+=uZC*rim*z*.75; }
    vec2 rp=k.ba; if(rp.x+rp.y>.004){ float z=max(rp.x,rp.y), sq=smoothstep(a,-a,max(q.x,q.y)-.49*min(1.,z*1.35)); vec3 tc=rp.x>=rp.y?vec3(.16,.50,1.):vec3(1.,.20,.10); col=mix(col,tc*1.05+vec3(.22)*z*z,sq*z*.74); }
  }
  if(uRing.w>0.&&h<.6){ float q=length(w.xz-uRing.xy), r=uRing.z, an=atan(w.z-uRing.y,w.x-uRing.x), dash=smoothstep(.0,.10,abs(fract(an*floor(r*3.6+4.)/3.14159*.5+uT*.12)-.5)-.13); float ins=smoothstep(r,r-.06,q); col=mix(col,col*(.85+uZC*.45)+uZC*.03,ins*uRing.w*.40*smoothstep(r*.45,r,q)); col+=uZC*uRing.w*(smoothstep(uPx*2.4,uPx*1.2,abs(q-r))*(.35+.65*dash)*1.0+exp(-abs(q-r)*5.)*.12); }
  col=mix(col,vec3(.75,.85,1.)*(.10+col*1.6),uFlash); col*=uDark; vec2 v=vS/vec2(11.,23.5); col*=1.-.30*smoothstep(.72,1.25,length(v));
  gl_FragColor=vec4(mix(col*12.92,1.055*pow(max(col,vec3(1e-5)),vec3(.41666))-.055,step(.0031308,col)),1.);
  float zc=t*D; gl_FragDepth=clamp(.5+.5*(${((FAR + NEAR) / (FAR - NEAR)).toFixed(7)}-${(2 * FAR * NEAR / (FAR - NEAR)).toFixed(5)}/zc),0.,1.);
}`;

// px: { c0, h0, m0 } pictures as { width, height, data }. look: colours of this arena's water and air.
export class Ground {
  constructor(px, water, look, scale = 1) {
    const { width: W, height: H } = px.c0; this.W = W; this.H = H; this.look = look; this.meta = px.meta; const rgba = this.pack(px.c0, px.h0);
    this.tC = new THREE.DataTexture(rgba, W, H, THREE.RGBAFormat); this.tC.colorSpace = THREE.SRGBColorSpace; this.tC.minFilter = this.tC.magFilter = THREE.LinearFilter; this.tC.generateMipmaps = false; this.tC.needsUpdate = true;
    this.mw = px.m0.width >> 1; this.mh = px.m0.height; this.mask = this.packMask(px.m0); this.tM = new THREE.DataTexture(this.mask, this.mw, this.mh, THREE.RGFormat); this.tM.minFilter = this.tM.magFilter = THREE.LinearFilter; this.tM.needsUpdate = true;
    this.tW = new THREE.DataTexture(new Uint8Array(water.data.buffer.slice(water.data.byteOffset, water.data.byteOffset + water.data.byteLength)), water.width, water.height, THREE.RGBAFormat); this.tW.wrapS = this.tW.wrapT = THREE.RepeatWrapping; this.tW.generateMipmaps = true; this.tW.minFilter = THREE.LinearMipmapLinearFilter; this.tW.magFilter = THREE.LinearFilter; this.tW.needsUpdate = true;
    const V = (a) => new THREE.Vector3(...a), u = this.u = { tC: { value: this.tC }, tM: { value: this.tM }, tW: { value: this.tW }, tS: { value: null }, uShM: { value: new THREE.Matrix4() }, uShOn: { value: 0 }, uT: { value: 0 }, uWind: { value: 1 }, uZone: { value: 0 }, uQ: { value: 1 }, uFlash: { value: 0 }, uDark: { value: 1 }, tG: { value: null }, uGrid: { value: 0 }, uPx: { value: 0.03 }, uDeep: { value: V(look.deep) }, uScat: { value: V(look.scat) }, uSky: { value: V(look.sky) }, uSunC: { value: V(look.sun) }, uView: { value: new THREE.Vector4(0, 0, FW, FV) }, uL: { value: [0, 0, 0, 0].map(() => new THREE.Vector4()) }, uLC: { value: [0, 0, 0, 0].map(() => new THREE.Vector3()) }, uRing: { value: new THREE.Vector4() }, uZC: { value: new THREE.Vector3(1, 1, 1) } };
    this.mesh = new THREE.Mesh(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3)), new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms: u, depthFunc: THREE.AlwaysDepth, depthWrite: true, toneMapped: false })); this.mesh.frustumCulled = false; this.mesh.renderOrder = -100; this.states = [0, 0, 0, 0, 0, 0]; this.patch = {}; this.ready = {};
  }
  pack(c, h, x0 = 0, y0 = 0, w = c.width, ht = c.height) { const o = new Uint8Array(w * ht * 4), a = c.data, b = h.data, W = c.width, H = c.height; for (let y = 0; y < ht; y++) { const sy = H - 1 - (y0 + y); let i = (sy * W + x0) * 4, j = y * w * 4; for (let x = 0; x < w; x++, i += 4, j += 4) { o[j] = a[i]; o[j + 1] = a[i + 1]; o[j + 2] = a[i + 2]; o[j + 3] = b[i]; } } return o; }
  packMask(m, x0 = 0, y0 = 0, w = m.width >> 1, h = m.height) { const o = new Uint8Array(w * h * 2), W = m.width, k = W >> 1, d = m.data; for (let y = 0; y < h; y++) { const s = (m.height - 1 - y0 - y) * W; for (let x = 0; x < w; x++) { const j = (y * w + x) * 2; o[j] = d[(s + x0 + x) * 4]; o[j + 1] = d[(s + k + x0 + x) * 4]; } } return o; }
  addState(q, px) { // cut the six towers' pieces out of a picture of the whole arena with every tower in state q
    this.meta.boxes.forEach((b, i) => { const x = Math.round(b[0] * this.W), y = Math.round(b[2] * this.H), w = Math.min(this.W - x, Math.round((b[1] - b[0]) * this.W)), h = Math.min(this.H - y, Math.round((b[3] - b[2]) * this.H)), mx = x >> 1, my = y >> 1, mw = w >> 1, mh = h >> 1, F = (this.meta.from || [])[i], fx = F ? Math.round(F[0] * this.W) : x, fy = F ? Math.round(F[1] * this.H) : y; this.patch[q + '_' + i] = { x, y, w, h, c: this.soft(this.pack(px.c, px.h, fx, fy, w, h), this.tC.image.data, w, h, 4, x, y, this.W, 30), mx, my, mw, mh, m: this.soft(this.packMask(px.m, fx >> 1, fy >> 1, mw, mh), this.mask, mw, mh, 2, mx, my, this.mw, 15) }; });
  }
  soft(o, base, w, h, n, x0, y0, W, F) { // melt a piece's rim into the picture round it, so a neighbour's shadow never ends in a straight line
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const e = Math.min(x, y, w - 1 - x, h - 1 - y); if (e >= F) { x = Math.max(x, w - 1 - F); continue; } let k = e / F; k = k * k * (3 - 2 * k); const j = (y * w + x) * n, b = ((y0 + y) * W + x0 + x) * n; for (let c = 0; c < n; c++) o[j + c] = base[b + c] + (o[j + c] - base[b + c]) * k + 0.5; } return o;
  }
  // Towers' pieces overlap (the king's shadow lies across a side tower's grass), so each spot takes the piece that changed it most.
  *blend(st, base, W, n, X, Y, w, h, key) {
    const o = new Uint8Array(w * h * n), P = []; st.forEach((q, k) => { const p = q && this.patch[q + '_' + k]; if (p) P.push(key === 'c' ? [p.c, p.x, p.y, p.w, p.h] : [p.m, p.mx, p.my, p.mw, p.mh]); });
    for (let y = 0; y < h; y++) { if ((y & 3) === 3) yield; for (let x = 0; x < w; x++) {
      const b = ((Y + y) * W + X + x) * n, t = (y * w + x) * n; let best = -1, src = base, at = b;
      for (const p of P) { const u = X + x - p[1], v = Y + y - p[2]; if (u < 0 || v < 0 || u >= p[3] || v >= p[4]) continue; const a = (v * p[3] + u) * n, d = p[0]; let e = 0; for (let c = 0; c < n; c++) e += Math.abs(d[a + c] - base[b + c]); if (e > best) { best = e; src = d; at = a; } }
      for (let c = 0; c < n; c++) o[t + c] = src[at + c];
    } } return o;
  }
  *piece(i, q) { const p = this.patch[q + '_' + i], st = this.states.slice(); st[i] = q; const key = i + ':' + st.join(''); if (!p || this.ready[key]) return this.ready[key]; const c = yield* this.blend(st, this.tC.image.data, this.W, 4, p.x, p.y, p.w, p.h, 'c'), m = yield* this.blend(st, this.mask, this.mw, 2, p.mx, p.my, p.mw, p.mh, 'm'); return (this.ready[key] = { c, m }); }
  // Mixes the pictures of what may fall next a little at a time, so nothing has to be mixed the moment it does.
  prep(ms) {
    const end = performance.now() + ms; do { if (!this.job) { const now = this.states.join(''); if (this.done === now) return false; if (this.for !== now) { this.for = now; this.ready = {}; this.todo = []; for (const d of [1, 2]) for (let i = 0; i < 6; i++) if (this.states[i] + d <= 2 && this.patch[this.states[i] + d + '_' + i]) this.todo.push([i, this.states[i] + d]); } const n = this.todo.shift(); if (!n) { this.done = now; return false; } this.job = this.piece(...n); } if (this.job.next().done) this.job = null; } while (performance.now() < end); return true;
  }
  setTower(r, i, q) {
    const p = this.patch[q + '_' + i]; if (!p || this.states[i] === q) return false; const g = this.piece(i, q); let n = g.next(); while (!n.done) n = g.next(); const o = n.value; this.states[i] = q; this.job = null;
    const put = (d, w, h, f, t, x, y, srgb) => { const s = new THREE.DataTexture(d, w, h, f); if (srgb) s.colorSpace = THREE.SRGBColorSpace; s.needsUpdate = true; r.copyTextureToTexture(s, t, null, new THREE.Vector2(x, y)); s.dispose(); };
    put(o.c, p.w, p.h, THREE.RGBAFormat, this.tC, p.x, p.y, true); put(o.m, p.mw, p.mh, THREE.RGFormat, this.tM, p.mx, p.my); return true;
  }
  sunAt(x, z) { const [sx, sy] = project(x, 0, z), u = Math.min(this.mw - 1, Math.max(0, ((sx / FW + 1) / 2 * this.mw) | 0)), v = Math.min(this.mh - 1, Math.max(0, ((sy / FV + 1) / 2 * this.mh) | 0)); const k = this.mask[(v * this.mw + u) * 2] / 255; return Math.min(1, Math.max(0.12, 1.5 - k * 1.45)); }
  dispose() { this.tC.dispose(); this.tM.dispose(); this.tW.dispose(); this.mesh.geometry.dispose(); this.mesh.material.dispose(); }
}
