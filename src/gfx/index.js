// Everything that needs WebGL, kept apart so the first screen can show before it arrives.
import * as THREE from 'three'; import { Kit } from './kit.js'; import { BattleView } from './view.js'; import { Stage } from './stage.js';
export function makeRenderer(canvas, fail) {
  const o = { canvas, antialias: true, alpha: false, stencil: false, powerPreference: 'high-performance' }; const gl = canvas.getContext('webgl2', { antialias: true, alpha: false, stencil: false, depth: true, powerPreference: 'high-performance' }); if (!gl) return null;
  const r = new THREE.WebGLRenderer({ ...o, context: gl }); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.toneMapping = THREE.NeutralToneMapping; 
  // A phone whose graphics driver turns one of our shaders down gets the plain drawing instead of a black screen.
  r.debug.checkShaderErrors = true; r.debug.onShaderError = (g, p, v, f) => fail?.([g.getProgramInfoLog(p), g.getShaderInfoLog(v), g.getShaderInfoLog(f)].filter(Boolean).join(' | ').slice(0, 600)); return r;
}
export { Kit, BattleView, Stage };
