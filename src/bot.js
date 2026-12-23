// The bots. Each one looks a few seconds ahead: it copies the battle, tries a card in a few sensible places, lets the copy run and keeps
// the play that leaves it best off. It sees only what a player sees (no hidden foxes or traps) and pays Ink like anyone.
import { CARDS } from './cards.js';
import { BRIDGES, H, INK, W, clone, foe, inkRate, placeAt, play, step, towerOf } from './sim.js';

export const BOTS = [
  { name: 'Cadet', think: 46, noise: 1.5, ahead: 60, tries: 4, bar: 1.0, hoard: 7.5, skip: 0.38 },
  { name: 'Captain', think: 22, noise: 0.55, ahead: 90, tries: 9, bar: 0.5, hoard: 8.5, skip: 0.08 },
  { name: 'Marshal', think: 9, noise: 0.12, ahead: 120, tries: 16, bar: 0.3, hoard: 9, skip: 0 },
];

// Slow or lasting cards pay off after the look ahead ends.
const LATE = { snapper: 2.2, storm: 0.9, shark: 1.4, kennel: 0.8, cog: 0.5, croc: 0.7, watch: 0.2 };
const worth = (e) => { // what a unit on the field is worth, in Ink
  const C = CARDS[e.card];
  if (!C) return 0;
  const per = C.cost / (C.n || 1);
  const h = e.card === 'hounds' && e.by ? 1 : per;
  return h * (0.35 + 0.65 * e.hp / e.max) * (e.kind === 'building' ? 0.75 * Math.max(0, e.life / e.lmax) + 0.1 : 1);
};
export function value(S, t) {
  let v = 0;
  for (const e of S.es) {
    const s = e.team === t ? 1 : -1;
    if (e.kind === 'tower') { const h = e.hp / e.max; v += s * (e.card === 'king' ? 16 * h + 6 * Math.min(1, h * 4) : 8 * h + 5); continue; }
    if (e.hidden && e.team !== t) continue;
    let w = worth(e);
    // Ground gained counts a little: a troop at the other side's door is a threat.
    const my = e.team ? H - e.y : e.y;
    if (e.kind === 'troop') w *= 0.82 + 0.3 * my / H;
    v += s * w;
  }
  if (S.over) v += S.winner === t ? 60 : S.winner === foe(t) ? -60 : 0;
  v += (S.ink[t] - S.ink[foe(t)]) / INK * 0.55;
  return v;
}

export class Bot {
  constructor(level, team, seed = 7) { this.L = BOTS[level]; this.level = level; this.team = team; this.rng = (seed * 7919 + 13) | 0; this.next = 60; this.job = null; this.side = this.rand() < 0.5 ? 0 : 1; }
  rand() { this.rng = (this.rng + 0x6d2b79f5) | 0; let t = Math.imul(this.rng ^ (this.rng >>> 15), 1 | this.rng); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
  g() { return (this.rand() + this.rand() + this.rand() - 1.5) * 1.15; }

  // Call every tick. Returns a command to play now, or null. budget: most ticks of looking ahead to run this call.
  tick(S, budget = 40) {
    if (S.over) return null;
    if (this.job) return this.work(S, budget);
    if (S.tick < this.next) return null;
    this.next = S.tick + Math.round(this.L.think * (0.6 + this.rand() * 0.8));
    if (this.rand() < this.L.skip) return null;
    const list = this.ideas(S);
    if (!list.length) return null;
    this.job = { list, i: -1, sim: null, base: null, best: null, born: S.tick };
    return this.work(S, budget);
  }
  work(S, budget) {
    const J = this.job;
    while (budget > 0) {
      if (!J.sim) {
        J.i++;
        if (J.i >= J.list.length) { // done: play the best if it beats standing still
          this.job = null;
          const b = J.best;
          if (!b) return null;
          const full = S.ink[this.team] / INK >= this.L.hoard;
          const need = full ? -0.6 : this.L.bar + (inkRate(S) === 1 ? 0.15 : -0.1);
          if (b.gain < need) return null;
          const c = b.idea;
          if (S.hands[this.team][c.s] !== c.card) return null;
          return { t: this.team, s: c.s, x: c.x, y: c.y };
        }
        J.sim = clone(S); J.left = this.L.ahead;
        // What it can't see isn't there.
        const f = foe(this.team);
        J.sim.zs = J.sim.zs.filter((z) => !(z.k === 'trap' && z.team === f));
        const c = J.list[J.i];
        if (c.card) { if (!play(J.sim, { t: this.team, s: c.s, x: c.x, y: c.y })) { J.sim = null; continue; } }
      }
      const n = Math.min(budget, J.left);
      for (let k = 0; k < n; k++) step(J.sim, null);
      J.left -= n; budget -= n;
      if (J.left <= 0) {
        const c = J.list[J.i];
        let v = value(J.sim, this.team);
        if (!c.card) J.base = v; else {
          const cost = CARDS[c.card].cost;
          // Ink near the cap is worth less than Ink you can still use.
          const ink = S.ink[this.team] / INK, spare = Math.max(0, ink + inkRate(S) * 1.8 - 10);
          v += this.g() * this.L.noise * 2 + Math.min(cost, spare) * 0.55 + (c.bias || 0) + (LATE[c.card] || 0);
          const gain = v - J.base;
          if (!J.best || gain > J.best.gain) J.best = { gain, idea: c };
        }
        J.sim = null;
      }
    }
    return null;
  }
  ideas(S) {
    const t = this.team, f = foe(t), out = [], up = t ? -1 : 1;
    const Y = (y) => (t ? H - y : y); // own side's depth to the field's y
    const X = (x) => (t ? W - x : x);
    const foes = S.es.filter((e) => e.team === f && e.kind !== 'tower' && !(e.hidden && !e.rev));
    const mine = S.es.filter((e) => e.team === t && e.kind === 'troop');
    const near = foes.filter((e) => e.kind === 'troop' && (t ? H - e.y : e.y) < 19).sort((a, b) => (t ? b.y - a.y : a.y - b.y));
    const ink = S.ink[t] / INK;
    const weak = ['left', 'right'].map((k) => towerOf(S, f, k)).filter(Boolean).sort((a, b) => a.hp - b.hp)[0];
    const lane = weak ? (weak.x < 9 ? 0 : 1) : this.side;
    if (this.rand() < 0.25) this.side = 1 - this.side;
    const add = (s, card, x, y, bias = 0) => { const p = placeAt(S, t, card, x, y); if (p) out.push({ s, card, x: p.x, y: p.y, bias }); };
    S.hands[t].forEach((card, s) => {
      const C = CARDS[card];
      if (!C || S.ink[t] < C.cost * INK) return;
      if (C.type === 'spell') {
        if (card === 'shark') { for (const e of near) if (Math.abs(e.y - 16) < 8 && !e.air) { add(s, card, e.x, 16); break; } return; }
        if (card === 'trap') { for (const e of near.slice(0, 2)) if (!e.air) add(s, card, e.x + e.fx * e.speed * 1.6, e.y + e.fy * e.speed * 1.6); return; }
        const L = foes.filter((e) => !e.under);
        for (const e of L.slice(0, 5)) {
          const lead = card === 'boulder' ? 0 : e.speed * (e.hold ? 0 : 0.7);
          if (card === 'boulder') add(s, card, e.x, e.y - up * 2.2); else add(s, card, e.x + e.fx * lead, e.y + e.fy * lead);
        }
        if ((card === 'storm' || card === 'boulder') && weak && weak.hp < 420 * 1.6) { if (card === 'storm') add(s, card, weak.x, weak.y - up * 1.2, weak.hp < C.dmg * 0.3 ? 6 : 0); else add(s, card, weak.x, weak.y - up * 8, weak.hp < C.dmg * 0.3 ? 6 : 0); }
        return;
      }
      if (near.length) { // defend: at it, behind it, or pull it to the middle
        const e = near[0], ey = t ? H - e.y : e.y;
        const back = Math.max(3, Math.min(13.5, ey - 3.2));
        add(s, card, e.x, Y(Math.min(13.8, ey - 0.8)));
        add(s, card, e.x + (e.x < 9 ? 1.4 : -1.4), Y(back));
        if (C.type === 'building' || C.range > 3) add(s, card, X(9) + (e.x < 9 ? -1.4 : 1.4), Y(9.4));
        if (C.range > 3) add(s, card, e.x < 9 ? 6 : 12, Y(Math.max(2, back - 3)));
      }
      if (C.type === 'building') { if (!near.length && ink > 8.5) add(s, card, X(9), Y(10)); return; }
      // Behind a friend who is already pushing.
      const lead = mine.filter((e) => e.max * 1 > 500 || e.card === 'shields').sort((a, b) => (t ? a.y - b.y : b.y - a.y))[0];
      if (lead && C.range > 1.5) add(s, card, lead.x + (this.rand() - 0.5), lead.y - up * 2.4, 0.3);
      else if (lead && !(C.hp > 800)) add(s, card, lead.x + (lead.x < 9 ? 1 : -1) * 0.9, lead.y - up * 1, 0.2);
      const big = C.hp > 1000 || card === 'tortoise' || card === 'kennel';
      for (const l of this.level ? [lane, 1 - lane] : [this.side]) {
        if (big) add(s, card, l ? 13.6 : 4.4, Y(1.2), card === 'tortoise' ? 0.9 : 0.25);
        if (!big || near.length === 0) add(s, card, BRIDGES[l] + (this.rand() - 0.5) * 1.6, Y(14.2));
      }
      const q = weak ? null : { x: 9, y: t ? 3 : H - 3 };
      if (q) add(s, card, X(9), Y(18.5));
    });
    // Too many ideas: keep a mix.
    while (out.length > this.L.tries) out.splice(Math.floor(this.rand() * out.length), 1);
    if (!out.length) return out;
    out.unshift({ card: null });
    return out;
  }
}
