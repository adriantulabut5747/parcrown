// Everything that needs WebGL, kept apart so the first screen can show before it arrives.
import * as THREE from 'three'; import { Kit } from './kit.js'; import { BattleView } from './view.js'; import { Stage } from './stage.js';
export function makeRenderer(canvas) {
  const o = { canvas, antialias: true, alpha: false, stencil: false, powerPreference: 'high-performance' }; const gl = canvas.getContext('webgl2', { antialias: true, alpha: false, stencil: false, depth: true, powerPreference: 'high-performance' }); if (!gl) return null;
  const r = new THREE.WebGLRenderer({ ...o, context: gl }); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.toneMapping = THREE.NeutralToneMapping; r.debug.checkShaderErrors = false; return r;
}
export { Kit, BattleView, Stage };
