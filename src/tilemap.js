// The field as squares: which ones a card may land on and which ones it will cover. For the eye and the thumb only; the rules themselves are asked from the simulation.
import { placeAt } from './sim.js'; import { CARDS } from './cards.js';
export const GW = 18, GH = 32, N = GW * GH;
const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
// Squares a card may be put on, as its owner sees the field (row 0 is the far end).
export function legal(S, me, card, out = new Uint8Array(N)) {
  const C = CARDS[card]; for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) {
    const x = me ? GW - .5 - i : i + .5, y = me ? j + .5 : GH - .5 - j; let ok; if (C.where === 'river') ok = y > 15 && y < 17; else { const p = placeAt(S, me, card, x, y); ok = !!p && Math.abs(p.x - x) < (C.where === 'own' ? .8 : .3) && Math.abs(p.y - y) < .3; } out[j * GW + i] = ok ? 1 : 0;
  } return out;
}
// The same answer is kept for a few ticks: a finger asks far more often than it changes.
const K = { L: new Uint8Array(N) }; const known = (S, me, card) => { if (K.S !== S || K.card !== card || S.tick - K.at > 3 || S.tick < K.at || K.n !== S.es.length) { legal(S, me, card, K.L); K.S = S; K.card = card; K.at = S.tick; K.n = S.es.length; } return K.L; };
// The square nearest to the finger where the card may really go, in field units.
export function nearestTile(S, me, card, x, y) {
  const L = known(S, me, card), vx = me ? GW - x : x, vy = me ? y : GH - y; let b = -1, bd = 1e9; for (let k = 0; k < N; k++) { if (!L[k]) continue; const dx = (k % GW) + .5 - vx, dy = ((k / GW) | 0) + .5 - vy, d = dx * dx + dy * dy; if (d < bd) { bd = d; b = k; } }
  if (b < 0) return null; const i = b % GW, j = (b / GW) | 0; return placeAt(S, me, card, me ? GW - .5 - i : i + .5, me ? j + .5 : GH - .5 - j);
}
// What a card covers once it is down: a list of [column, row, strength] round the square it is put on.
const COVER = {}; export function cover(card) {
  if (COVER[card]) return COVER[card]; const C = CARDS[card], o = new Map(), put = (i, j, k) => { const q = i + ',' + j; if ((o.get(q)?.[2] || 0) < k) o.set(q, [i, j, k]); };
  if (C.type === 'troop') { for (const [a, b] of C.form) put(Math.floor(a + .5), Math.floor(.5 - b), 1); if (C.r > .8) for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) put(i, j, i && j ? .45 : .8); }
  else if (C.type === 'building') { for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) put(i, j, i || j ? .62 : 1); }
  else if (card === 'boulder') { for (let j = 1; j > -11; j--) for (let i = -1; i < 2; i++) put(i, j, clamp(1 + j * .065, .3, 1) * (i ? .72 : 1)); }
  else if (card === 'shark') { for (let i = -1; i < 2; i++) for (let j = -1; j < 1; j++) put(i, j, 1); }
  else { const R = C.radius, n = Math.ceil(R); for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) { const d = Math.hypot(i, j); if (d <= R + .12) put(i, j, .62 + .38 * clamp(1 - d / R, 0, 1)); } }
  return COVER[card] = [...o.values()];
}
