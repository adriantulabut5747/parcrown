// The battle itself. Both phones run this same code on the same inputs, so it may only use + - * / and sqrt (every browser agrees on
// those to the last bit); no Math.sin, no clock, no Math.random. Team 0 plays from the bottom (small y), team 1 from the top.
import { CARDS, TPS } from './cards.js';

export const W = 18, H = 32, RIVER0 = 15, RIVER1 = 17;
export const BRIDGES = [3.5, 14.5];
export const BRIDGE_HALF = 1.35;
export const INK = 5040; // one Ink, in the smallest steps it is counted in
export const INK_MAX = 10 * INK;
export const T_DOUBLE = 120 * TPS, T_END = 180 * TPS, T_TRIPLE = 240 * TPS, T_OVER = 300 * TPS;
const RATE = INK / 56; // one Ink every 2.8 s
export const TOWER = {
  king: { hp: 2850, dmg: 64, period: 20, wind: 5, range: 6.6, r: 1.75, proj: 'bolt', pspeed: 11, height: 3.4 },
  left: { hp: 1800, dmg: 64, period: 16, wind: 4, range: 7.3, r: 1.3, proj: 'bolt', pspeed: 12, height: 2.9 },
  right: { hp: 1800, dmg: 96, period: 24, wind: 8, range: 7.3, r: 1.3, proj: 'spear', pspeed: 11, height: 2.9 },
};
const SPOTS = { king: [9, 3], left: [3.5, 6.5], right: [14.5, 6.5] };
const TOWER_SPELL = 0.3; // spells hit towers for this much of their damage
const SIGHT = 5.5;
export const LV = [1]; for (let i = 1; i < 16; i++) LV.push(LV[i - 1] * 1.1);

const sqrt = Math.sqrt, abs = Math.abs, min = Math.min, max = Math.max;
const dist = (a, b) => { const x = a.x - b.x, y = a.y - b.y; return sqrt(x * x + y * y); };
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

// mulberry32: whole-number steps only.
export function rnd(S) {
  S.rng = (S.rng + 0x6d2b79f5) | 0;
  let t = Math.imul(S.rng ^ (S.rng >>> 15), 1 | S.rng);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

// decks: two lists of 8 card ids; levels: two maps id -> level (0 = first level); towers: level of each side's towers.
export function createBattle({ seed = 1, decks, levels = [{}, {}], king = [0, 0], tutorial = false }) {
  const S = { tick: 0, rng: seed | 0, nid: 1, over: 0, winner: -1, why: '', crowns: [0, 0], ink: [5 * INK, 5 * INK], hands: [], next: [], queue: [], last: [null, null], levels, king,
    es: [], ps: [], zs: [], ev: [], quiet: false, stats: [stat(), stat()], suddenDeath: false, tutorial };
  for (const t of [0, 1]) {
    const d = decks[t].slice();
    for (let i = d.length - 1; i > 0; i--) { const j = Math.floor(rnd(S) * (i + 1)); const k = d[i]; d[i] = d[j]; d[j] = k; }
    S.hands[t] = tutorial ? decks[t].slice(0, 4) : d.slice(0, 4);
    S.queue[t] = tutorial ? decks[t].slice(4) : d.slice(4);
    for (const kind of ['king', 'left', 'right']) {
      const D = TOWER[kind], [x, y] = SPOTS[kind], L = LV[king[t]];
      const hp = Math.round(D.hp * L);
      S.es.push(base(S, { team: t, kind: 'tower', card: kind, x: t ? W - x : x, y: t ? H - y : y, hp, max: hp, dmg: D.dmg * L, period: D.period, wind: D.wind, range: D.range, r: D.r, hits: 'all', proj: D.proj, pspeed: D.pspeed, awake: kind !== 'king', mass: 1e9 }));
    }
  }
  return S;
}
const stat = () => ({ played: 0, dmg: 0, kills: 0, ink: 0 });
const base = (S, o) => ({ id: S.nid++, team: 0, kind: 'troop', card: '', x: 0, y: 0, fx: 0, fy: 0, hp: 1, max: 1, dmg: 0, period: 20, wind: 5, range: 1, r: 0.4, mass: 1, speed: 0, air: 0, hits: 'ground', splash: 0, proj: '', pspeed: 0, cool: 0, swing: 0, target: 0,
  dep: 0, hold: 0, slow: 0, ground: 0, hidden: 0, under: 0, flat: 0, dead: 0, used: 0, t: 0, grp: 0, bridge: -1, moved: 0, shell: 0, shield: 0, smax: 0, life: 0, lmax: 0, awake: true, wake: 0, haste: 1, run: 0, by: 0, px: 0, py: 0, side: 0, rev: 0, hill: 0, pow: 1, ...o });

const ev = (S, e) => { if (!S.quiet) S.ev.push(e); };
export const foe = (t) => 1 - t;
export const inRiver = (y) => y > RIVER0 && y < RIVER1;
export const onBridge = (x) => abs(x - BRIDGES[0]) <= BRIDGE_HALF || abs(x - BRIDGES[1]) <= BRIDGE_HALF;
export const towerOf = (S, t, k) => { for (const e of S.es) if (e.kind === 'tower' && e.team === t && e.card === k && !e.dead) return e; return null; };
export const inkRate = (S) => (S.tick >= T_TRIPLE ? 3 : S.tick >= T_DOUBLE ? 2 : 1);

// Can team t put card c at x, y? Returns the spot it would really land on, or null.
export function placeAt(S, t, c, x, y) {
  const C = CARDS[c];
  x = clamp(x, 0.5, W - 0.5); y = clamp(y, 0.5, H - 0.5);
  if (C.type === 'spell' && C.where === 'any') return { x, y };
  if (C.where === 'river') return { x, y: 16 };
  const my = t ? H - y : y; // seen from its own side
  const mx = t ? W - x : x;
  let lim = 14.5;
  // A fallen side tower opens its half as far as the ground in front of it.
  const open = !towerOf(S, foe(t), (t ? W - x : x) < 9 ? 'right' : 'left');
  if (open) lim = 20.5;
  let yy = my;
  if (yy > lim) return null;
  if (yy > 14.5 && yy < 17.5) yy = yy < 16 ? 14.5 : 17.5;
  if (yy < 1 && (mx < 6 || mx > 12)) yy = 1;
  y = t ? H - yy : yy;
  if (C.type === 'building') {
    x = clamp(x, 1, W - 1);
    for (const e of S.es) if (!e.dead && (e.kind !== 'troop') && dist(e, { x, y }) < e.r + C.r - 0.15) return null;
  } else if (C.type === 'troop') {
    for (const e of S.es) if (!e.dead && e.kind !== 'troop') { const dx = x - e.x, dy = y - e.y, d = sqrt(dx * dx + dy * dy); if (d < e.r + 0.35) return null; }
  }
  return { x, y };
}
export const canPlay = (S, t, slot) => { const c = S.hands[t][slot]; return !!c && S.ink[t] >= CARDS[c].cost * INK; };

// A command is { t: team, s: hand slot, x, y }. Bad ones are dropped the same way on both phones.
export function play(S, cmd) {
  const { t, s, x, y } = cmd;
  const c = S.hands[t][s];
  if (S.over || !c || !canPlay(S, t, s)) return false;
  const at = placeAt(S, t, c, x, y);
  if (!at) return false;
  const C = CARDS[c];
  S.ink[t] -= C.cost * INK;
  S.stats[t].played++; S.stats[t].ink += C.cost;
  S.hands[t][s] = S.queue[t].shift();
  S.queue[t].push(c);
  ev(S, { t: 'play', team: t, card: c, x: at.x, y: at.y, slot: s });
  const pow = LV[S.levels[t][c] || 0];
  if (C.type === 'spell') { cast(S, t, c, at.x, at.y, pow, 0); S.last[t] = c; } else if (C.type === 'troop') spawn(S, t, c, at.x, at.y, pow);
  else building(S, t, c, at.x, at.y, pow);
  return true;
}

export function spawn(S, t, c, x, y, pow, o = {}) {
  const C = CARDS[c], n = o.n ?? C.n, grp = o.grp ?? S.nid, up = t ? -1 : 1, out = [];
  for (let i = 0; i < n; i++) {
    const [fx, fy] = o.n ? [0, 0] : C.form[i];
    const hp = Math.round(C.hp * pow);
    const e = base(S, { team: t, card: c, x: clamp(x + fx * up, 0.4, W - 0.4), y: y + fy * up, fy: up, hp, max: hp, dmg: C.dmg * pow, period: C.period, wind: C.wind, range: C.range, r: C.r, mass: C.mass, speed: C.speed, air: C.air || 0, hits: C.hits, splash: C.splash || 0,
      proj: C.proj || '', pspeed: C.pspeed || 0, dep: (o.dep ?? C.dep ?? 20) + (c === 'swifts' ? i * 2 : 0), grp, pow, side: i });
    if (c === 'fox') e.hidden = 1;
    if (c === 'shields') e.shield = e.smax = Math.round(C.shield * pow);
    if (c === 'snapper') { e.hill = 60; }
    if (c === 'trapper') e.t = 50;
    if (c === 'kennel') e.t = 50;
    if (c === 'parrot') e.t = 12;
    if (c === 'tortoise') e.t = 150;
    S.es.push(e); out.push(e);
    ev(S, { t: 'spawn', id: e.id, card: c, team: t, x: e.x, y: e.y });
  }
  if (c === 'swifts') S.zs.push({ id: S.nid++, k: 'burst', team: t, x, y, t: 14, pow });
  return out;
}
function building(S, t, c, x, y, pow) {
  const C = CARDS[c], hp = Math.round(C.hp * pow);
  const e = base(S, { team: t, kind: 'building', card: c, x, y, fy: t ? -1 : 1, hp, max: hp, dmg: C.dmg * pow, period: C.period, wind: C.wind, range: C.range, r: C.r, mass: 1e9, hits: C.hits, proj: C.proj || '', pspeed: C.pspeed || 0, dep: 20, life: C.life, lmax: C.life, pow });
  S.es.push(e);
  ev(S, { t: 'spawn', id: e.id, card: c, team: t, x, y, building: 1 });
}

// Spells. pow scales damage; echo is the parrot's low copy (0 for the real thing).
function cast(S, t, c, x, y, pow, echo) {
  const C = CARDS[c], up = t ? -1 : 1, id = S.nid++;
  const z = { id, k: c, team: t, x, y, t: 0, pow, echo, r: C.radius * (echo ? 0.75 : 1), dmg: C.dmg * pow * (echo ? 0.4 : 1), hit: [], dir: up };
  if (c === 'boulder') { z.x = clamp(x, 1.2, W - 1.2); z.go = echo ? 5 : 11; z.x0 = z.x; z.y0 = y; }
  if (c === 'trap') z.life = 900;
  if (c === 'shark') { z.y = 16; z.life = echo ? 100 : 270; z.vx = x < 9 ? 1 : -1; z.cd = 0; }
  S.zs.push(z);
  ev(S, { t: 'cast', id, card: c, team: t, x: z.x, y: z.y, echo, r: z.r });
}

// Damage waits in a list until everyone has acted, so two units can strike each other down in the same moment.
let Q = [];
const hurt = (S, id, amt, how, src, sx, sy, o) => { Q.push([id, amt, how, src, sx, sy, o]); };
const targetable = (e, o) => !e.dead && !e.under && !e.flat && !(e.hidden && !e.rev) && !e.hill;
const alive = (e) => e && !e.dead;
let MAP = new Map();
const get = (id) => MAP.get(id);

function canHit(a, b) {
  if (b.team === a.team || !targetable(b)) return false;
  if (a.hits === 'building') return b.kind !== 'troop';
  if (b.air && !b.ground && a.hits === 'ground') return false;
  return true;
}
const reach = (a, b) => dist(a, b) - a.r - b.r;

function pick(S, a) {
  const cur = get(a.target);
  if (cur && canHit(a, cur) && (a.swing > 0 || reach(a, cur) <= a.range)) return cur;
  let best = null, bd = 1e9;
  const see = a.kind === 'troop' ? max(SIGHT, a.range) : a.range;
  for (const b of S.es) {
    if (b.team === a.team || !canHit(a, b)) continue;
    const d = reach(a, b);
    if (a.kind === 'troop' ? (b.kind === 'tower' ? d > a.range + 1.2 : d > see) : d > a.range) continue;
    if (d < bd - 1e-9) { bd = d; best = b; }
  }
  if (best || a.kind !== 'troop') return best;
  // Nothing near: walk for the closest tower (buildings pull those who only want buildings).
  for (const b of S.es) {
    if (b.team === a.team || b.dead || b.kind !== 'tower') continue;
    let d = dist(a, b);
    if (b.card === 'king') d += 3; // the side tower on the way comes first
    if (d < bd) { bd = d; best = b; }
  }
  return best;
}

function rateOf(S, a) {
  let k = 1;
  if (a.kind !== 'troop') return 1;
  if (a.grp && (a.card === 'hounds')) { let n = -1; for (const b of S.es) if (!b.dead && b.grp === a.grp && b.card === 'hounds') n++; k += 0.13 * max(0, n); }
  if (a.card !== 'sergeant') for (const b of S.es) if (b.card === 'sergeant' && !b.dead && !b.dep && b.team === a.team && dist(a, b) < 3.8) { k *= 1.3; break; }
  return k;
}

// Where to walk next on the way to x, y: straight, or over the better bridge.
function via(e, tx, ty) {
  if (e.air || CARDS[e.card]?.swims || CARDS[e.card]?.leaps) return [tx, ty];
  const up = ty > e.y ? 1 : -1;
  const here = e.y <= RIVER0 ? -1 : e.y >= RIVER1 ? 1 : 0, there = ty <= RIVER0 ? -1 : ty >= RIVER1 ? 1 : 0;
  if (here === there && here) { e.bridge = -1; return [tx, ty]; }
  if (here === 0) { const b = abs(e.x - BRIDGES[0]) < abs(e.x - BRIDGES[1]) ? BRIDGES[0] : BRIDGES[1]; return [clamp(e.x, b - 0.95, b + 0.95), up > 0 ? RIVER1 + 0.25 : RIVER0 - 0.25]; }
  const near = here < 0 ? RIVER0 - 0.1 : RIVER1 + 0.1, far = here < 0 ? RIVER1 : RIVER0;
  let bi = e.bridge, bd = 1e9;
  for (let i = 0; i < 2; i++) {
    const bx = clamp(e.x, BRIDGES[i] - 0.9, BRIDGES[i] + 0.9);
    const dx = bx - e.x, dy = near - e.y, ex = tx - bx, ey = ty - far;
    const d = sqrt(dx * dx + dy * dy) + sqrt(ex * ex + ey * ey) - (e.bridge === i ? 1.5 : 0);
    if (d < bd) { bd = d; bi = i; }
  }
  e.bridge = bi;
  const bx = clamp(e.x, BRIDGES[bi] - 0.9, BRIDGES[bi] + 0.9);
  if (abs(e.x - bx) < 0.05 && abs(e.y - near) < 0.35) return [bx, here < 0 ? RIVER1 + 0.25 : RIVER0 - 0.25];
  return [bx, near];
}

function walk(S, e, tx, ty, v, goal) {
  const [wx, wy] = via(e, tx, ty);
  let dx = wx - e.x, dy = wy - e.y;
  let d = sqrt(dx * dx + dy * dy);
  if (d < 1e-6) return;
  dx /= d; dy /= d;
  // Around anything standing in the way.
  if (!e.air) for (const b of S.es) {
    if (b.dead || b.kind === 'troop' || b.id === goal) continue;
    const ox = b.x - e.x, oy = b.y - e.y, along = ox * dx + oy * dy;
    if (along < 0 || along > 2.6 + b.r || along > d + b.r) continue;
    const across = dx * oy - dy * ox, need = b.r + e.r + 0.08;
    if (abs(across) >= need) continue;
    const s = across > 0 ? 1 : across < 0 ? -1 : e.id % 2 ? 1 : -1; // pass on the side it is already on
    const k = (need - abs(across)) / need * 1.7 + 0.3;
    const nx = dx + dy * s * k, ny = dy - dx * s * k, l = sqrt(nx * nx + ny * ny);
    dx = nx / l; dy = ny / l;
    break;
  }
  const step = min(v, d);
  e.x += dx * step; e.y += dy * step;
  e.fx += (dx - e.fx) * 0.35; e.fy += (dy - e.fy) * 0.35;
  e.moved = 1;
}
const face = (a, b) => { const x = b.x - a.x, y = b.y - a.y, d = sqrt(x * x + y * y); if (d > 1e-6) { a.fx = x / d; a.fy = y / d; } };

function shoot(S, a, b, o = {}) {
  const p = { id: S.nid++, k: a.proj, team: a.team, card: a.card, src: a.id, target: b.id, x: a.x + a.fx * a.r * 0.6, y: a.y + a.fy * a.r * 0.6, x0: a.x, y0: a.y, tx: b.x, ty: b.y, v: a.pspeed / TPS, dmg: a.dmg, t: 0, hit: [], n: 0, ...o };
  if (a.proj === 'fan') { p.dx = a.fx; p.dy = a.fy; p.curve = a.side % 2 ? -1 : 1; p.T = 34; p.len = a.range + 1.4; }
  S.ps.push(p);
  ev(S, { t: 'shoot', id: p.id, k: p.k, src: a.id, target: b.id, card: a.card, team: a.team });
}

function strike(S, a, b) {
  let dmg = a.dmg;
  const C = CARDS[a.card];
  if (a.proj) { shoot(S, a, b); return; }
  if (a.card === 'fox' && a.hidden) { dmg *= 2.2; a.hidden = 0; ev(S, { t: 'reveal', id: a.id }); }
  if (a.card === 'goat' && a.run) { dmg *= 2; a.run = 0; a.moved = 0; ev(S, { t: 'ram', id: a.id, x: b.x, y: b.y }); }
  if (a.card === 'monkeys' && !a.used) {
    a.used = 1;
    const got = min(S.ink[b.team], Math.round(INK * 0.32));
    S.ink[b.team] -= got; S.ink[a.team] = min(INK_MAX, S.ink[a.team] + got);
    ev(S, { t: 'steal', id: a.id, x: b.x, y: b.y, team: a.team });
  }
  if (a.card === 'croc' && !a.used && b.kind === 'troop' && !b.air && b.mass < 20 && b.y > 10.3 && b.y < 21.7) {
    a.used = 1; a.under = 44; b.under = 44; b.by = a.id; a.by = b.id; a.swing = 0;
    const ry = clamp(b.y, 15.6, 16.4); a.px = b.px = clamp(b.x, 0.8, W - 0.8); a.py = b.py = ry;
    ev(S, { t: 'drag', id: a.id, who: b.id, x: b.px, y: ry });
    return;
  }
  if (a.splash) {
    const cx = b.kind === 'troop' ? b.x : a.x + a.fx * (a.r + 0.5), cy = b.kind === 'troop' ? b.y : a.y + a.fy * (a.r + 0.5);
    ev(S, { t: 'stomp', id: a.id, x: cx, y: cy });
    hurt(S, b.id, dmg, 'melee', a.id, a.x, a.y);
    for (const c of S.es) if (c.id !== b.id && c.team !== a.team && !c.dead && !c.under && !(c.air && !c.ground) && dist(c, { x: cx, y: cy }) < a.splash + c.r) hurt(S, c.id, dmg, 'melee', a.id, a.x, a.y);
    return;
  }
  hurt(S, b.id, dmg, 'melee', a.id, a.x, a.y);
}

const area = (S, team, x, y, r, dmg, how, src, o) => { // everything of the other side in a circle
  let n = 0;
  for (const e of S.es) {
    if (e.team === team || e.dead || e.under) continue;
    if (o?.ground && e.air && !e.ground) continue;
    if (dist(e, { x, y }) > r + e.r * 0.7) continue;
    n++;
    if (dmg) hurt(S, e.id, e.kind === 'tower' && how === 'spell' ? dmg * TOWER_SPELL : dmg, how, src, x, y);
    if (e.kind === 'troop' && !e.flat) {
      if (o?.hold) hold(S, e, o.hold);
      if (o?.push && !e.hill) { const dx = e.x - x, dy = e.y - y, d = sqrt(dx * dx + dy * dy) || 1; shove(e, dx / d * o.push, dy / d * o.push); }
    }
  }
  return n;
};
const hold = (S, e, n) => { if (e.kind !== 'troop') return; e.hold = max(e.hold, n); e.swing = 0; e.run = 0; e.moved = 0; ev(S, { t: 'hold', id: e.id, n }); };
const shove = (e, x, y) => { const k = e.mass > 20 ? 0.15 : e.mass > 9 ? 0.5 : 1; e.px += x * k; e.py += y * k; };

function resolve(S) { // the damage list
  for (let i = 0; i < Q.length; i++) {
    const [id, amt0, how, src, sx, sy, o] = Q[i];
    const e = get(id);
    if (!alive(e) || e.flat) continue;
    if (e.under && how !== 'drown') continue;
    let amt = amt0;
    if (e.card === 'masked' && !e.used && how !== 'drown') {
      e.used = 1;
      const s = e.side % 2 ? 1 : -1, d = sqrt((e.x - sx) * (e.x - sx) + (e.y - sy) * (e.y - sy)) || 1;
      const nx = (e.x - sx) / d, ny = (e.y - sy) / d, ox = e.x, oy = e.y;
      let tx = e.x - ny * s * 1.5 - nx * 0.2, ty = e.y + nx * s * 1.5 - ny * 0.2;
      if (inRiver(ty) && !onBridge(tx)) { tx = e.x; ty = e.y; }
      e.x = clamp(tx, 0.4, W - 0.4); e.y = clamp(ty, 0.4, H - 0.4); e.hold = 0;
      e.rev = 0; e.t = 6;
      ev(S, { t: 'dodge', id: e.id, x: ox, y: oy, x2: e.x, y2: e.y });
      continue;
    }
    if (e.t > 0 && e.card === 'masked') continue;
    if (e.shield > 0 && (how === 'shot')) {
      const dx = sx - e.x, dy = sy - e.y, d = sqrt(dx * dx + dy * dy) || 1;
      if ((dx * e.fx + dy * e.fy) / d > 0.2) {
        e.shield -= amt;
        ev(S, { t: 'block', id: e.id, x: e.x + dx / d * 0.4, y: e.y + dy / d * 0.4, left: max(0, e.shield / e.smax) });
        if (e.shield <= 0) { e.shield = 0; ev(S, { t: 'shieldbreak', id: e.id }); }
        continue;
      }
    }
    if (e.card === 'snapper') {
      if (e.hill) wakeHill(S, e);
      if (e.shell) amt *= 0.15;
      else if (!e.used && amt >= e.max * 0.065) { e.used = 1; e.shell = 34; e.swing = 0; amt *= 0.15; ev(S, { t: 'shell', id: e.id }); }
    }
    amt = Math.round(amt);
    if (amt <= 0) continue;
    if (e.hidden && how !== 'burn') { e.hidden = 0; ev(S, { t: 'reveal', id: e.id }); }
    e.hp -= amt;
    S.stats[foe(e.team)].dmg += amt;
    if (e.kind === 'tower' && e.card === 'king' && !e.awake && !e.wake) { e.wake = 24; ev(S, { t: 'wake', id: e.id, team: e.team }); }
    ev(S, { t: 'hit', id: e.id, amt, how, x: e.x, y: e.y, src });
    if (e.hp <= 0) {
      if (e.card === 'moss' && !e.used) { e.used = 1; e.hp = Math.round(e.max * 0.5); e.flat = 26; e.swing = 0; e.hold = 0; ev(S, { t: 'flat', id: e.id }); continue; }
      die(S, e, src);
    }
  }
  Q = [];
}
function die(S, e, src) {
  e.hp = 0; e.dead = 1;
  if (src !== undefined) S.stats[foe(e.team)].kills++;
  ev(S, { t: 'die', id: e.id, card: e.card, team: e.team, x: e.x, y: e.y, kind: e.kind });
  if (e.card === 'furnace') { ev(S, { t: 'boom', x: e.x, y: e.y, r: 3.1, team: e.team }); S.zs.push({ id: S.nid++, k: 'boom', team: e.team, x: e.x, y: e.y, t: 2, pow: e.pow }); }
  if (e.by) { const o = get(e.by); if (o) { o.by = 0; if (o.under > 2) o.under = 2; } }
  if (e.kind === 'tower') {
    const t = foe(e.team);
    if (e.card === 'king') { S.crowns[t] = 3; for (const o of S.es) if (o.team === e.team && o.kind === 'tower' && !o.dead) { o.dead = 1; o.hp = 0; ev(S, { t: 'die', id: o.id, card: o.card, team: o.team, x: o.x, y: o.y, kind: 'tower' }); } } else {
      S.crowns[t] = min(3, S.crowns[t] + 1);
      const k = towerOf(S, e.team, 'king');
      if (k && !k.awake && !k.wake) { k.wake = 24; ev(S, { t: 'wake', id: k.id, team: k.team }); }
    }
    ev(S, { t: 'crown', team: t, n: S.crowns[t] });
  }
}
function wakeHill(S, e) {
  e.hill = 0; e.dep = 0;
  ev(S, { t: 'hillwake', id: e.id, x: e.x, y: e.y });
  for (const b of S.es) if (b.team !== e.team && !b.dead && !b.under && !(b.air && !b.ground) && dist(b, e) < 2.9 + b.r) { hurt(S, b.id, 105 * e.pow, 'melee', e.id, e.x, e.y); if (b.kind === 'troop') b.slow = 30; }
}

function unit(S, e) {
  if (e.kind === 'building') {
    if (e.dep) { e.dep--; return; }
    e.life--;
    e.hp -= e.max / e.lmax; // it wears down on its own
    if (e.hp <= 0 || e.life <= 0) { die(S, e); return; }
    e.t++;
    if (e.card === 'furnace') {
      if (e.t % e.period === 0) {
        const heat = min(1, e.t / 260), dmg = e.dmg * (1 + heat * 2.9);
        const n = area(S, e.team, e.x, e.y, e.range + e.r * 0.5, dmg, 'burn', e.id);
        e.haste = 1 + heat;
        if (n) ev(S, { t: 'burn', id: e.id, heat });
      }
      return;
    }
    if (e.card === 'watch' && e.t % 5 === 0) for (const b of S.es) if (b.team !== e.team && b.hidden && !b.dead && reach(e, b) < e.range) { b.rev = 8; }
    attack(S, e, pick(S, e));
    return;
  }
  if (e.kind === 'tower') {
    if (e.wake) { if (--e.wake === 0) { e.awake = true; ev(S, { t: 'awake', id: e.id }); } }
    if (!e.awake) return;
    attack(S, e, pick(S, e));
    return;
  }
  // Troops.
  if (e.rev) e.rev--;
  if (e.ground) { if (--e.ground === 0) ev(S, { t: 'fly', id: e.id }); }
  if (e.shell) { if (--e.shell === 0) ev(S, { t: 'unshell', id: e.id }); return; }
  if (e.card === 'masked' && e.t > 0) e.t--;
  if (e.flat) { if (--e.flat === 0) ev(S, { t: 'rise', id: e.id }); return; }
  if (e.under) {
    const k = 0.14; e.x += (e.px - e.x) * k; e.y += (e.py - e.y) * k;
    if (--e.under === 0) {
      e.px = 0; e.py = 0;
      const o = get(e.by); e.by = 0;
      if (e.card === 'croc' && o && o.team !== e.team) { hurt(S, o.id, 400 * e.pow, 'drown', e.id, e.x, e.y); o.under = 0; o.by = 0; o.px = 0; o.py = 0; land(o); ev(S, { t: 'surface', id: e.id, who: o.id, x: e.x, y: e.y }); }
    }
    return;
  }
  if (e.hill) {
    if (e.dep) { e.dep--; return; }
    let near = false;
    for (const b of S.es) if (b.team !== e.team && b.kind === 'troop' && !b.dead && targetable(b) && dist(b, e) < 3.2 + b.r) { near = true; break; }
    if (near || --e.hill <= 0) wakeHill(S, e);
    return;
  }
  if (e.dep) { if (--e.dep === 0) ev(S, { t: 'land', id: e.id }); return; }
  if (e.slow) e.slow--;
  if (e.hold) { e.hold--; if (e.hold === 0) ev(S, { t: 'free', id: e.id }); return; }
  e.haste = rateOf(S, e);

  // Skills on a timer.
  if (e.card === 'trapper' && --e.t <= 0) {
    e.t = 76;
    let mine = 0; for (const z of S.zs) if (z.k === 'trap' && z.src === e.id) mine++;
    if (mine < 3 && !(inRiver(e.y))) { const id = S.nid++; const x = e.x - e.fx * 0.5, y = e.y - e.fy * 0.5; S.zs.push({ id, k: 'trap', team: e.team, x, y, t: 0, pow: e.pow, echo: 1, r: 0.8, dmg: 105 * e.pow, hit: [], dir: 1, life: 500, src: e.id }); ev(S, { t: 'laytrap', id: e.id, zid: id, x, y, team: e.team }); }
  }
  if (e.card === 'kennel' && --e.t <= 0) {
    e.t = 104;
    let mine = 0; for (const b of S.es) if (b.by === -e.id && !b.dead) mine++;
    if (mine < 4) { const s = e.side++ % 2 ? 1 : -1; const [h] = spawn(S, e.team, 'hounds', clamp(e.x + s * 0.8, 0.5, W - 0.5), e.y - e.fy * 0.4, e.pow, { n: 1, dep: 10, grp: -e.id }); h.by = -e.id; land(h); ev(S, { t: 'whistle', id: e.id }); }
  }
  if (e.card === 'tortoise' && --e.t <= 0) { e.t = 165; S.ink[e.team] = min(INK_MAX, S.ink[e.team] + INK); ev(S, { t: 'ink', id: e.id, team: e.team, x: e.x, y: e.y }); }

  const b = pick(S, e);
  if (e.card === 'parrot' && b && reach(e, b) <= e.range + 0.5 && --e.t <= 0 && S.last[e.team]) {
    e.t = 130;
    const c = S.last[e.team];
    cast(S, e.team, c, clamp(b.x, 0.5, W - 0.5), c === 'boulder' ? clamp(b.y - (e.team ? -1 : 1) * 1.6, 0.5, H - 0.5) : b.y, e.pow, 1);
    ev(S, { t: 'echo', id: e.id, card: c });
  }
  if (!b) return;
  e.target = b.id;
  if (attack(S, e, b)) return;
  const C = CARDS[e.card];
  let v = e.speed * (e.card === 'hounds' ? min(e.haste, 1.45) : 1) / TPS;
  if (e.slow) v *= 0.55;
  if (e.card === 'croc' && inRiver(e.y)) v *= 1.9;
  if (e.card === 'goat') {
    if (e.moved > 0 && !e.run && (e.haste, e.t += v) > 2.4) { e.run = 1; ev(S, { t: 'charge', id: e.id }); }
    if (e.run) { v *= 1.95; for (const o of S.es) if (o.team !== e.team && o.kind === 'troop' && !o.dead && !o.air && !o.under && !o.flat && o.mass < 14 && dist(o, e) < e.r + o.r + 0.05) { const s = (o.x - e.x) * e.fy - (o.y - e.y) * e.fx > 0 ? 1 : -1; shove(o, e.fy * s * 0.5 + e.fx * 0.2, -e.fx * s * 0.5 + e.fy * 0.2); if (e.used !== o.id) { e.used = o.id; hurt(S, o.id, 45 * e.pow, 'melee', e.id, e.x, e.y); } } }
  }
  walk(S, e, b.x, b.y, v, b.id);
}

// Swing at b if it is in reach. True when the unit stands to fight.
function attack(S, e, b) {
  if (e.cool > 0) e.cool -= e.haste;
  if (e.swing > 0) {
    e.swing -= e.haste;
    const t = get(e.target);
    if (t && !t.dead) face(e, t);
    if (e.swing <= 0) {
      e.swing = 0; e.cool = e.period - e.wind;
      if (t && canHit(e, t) && reach(e, t) <= e.range + 1.1) strike(S, e, t);
    }
    return true;
  }
  if (!b || reach(e, b) > e.range) return false;
  e.target = b.id; face(e, b);
  if (e.cool <= 0) { e.swing = e.wind; e.cool = 0; ev(S, { t: 'swing', id: e.id, target: b.id }); }
  if (e.card === 'goat' && !e.run) e.t = 0;
  return true;
}

function projectile(S, p) {
  p.t++;
  if (p.k === 'fan') {
    const u = p.t / p.T, a = get(p.src);
    if (u >= 1) return false;
    const out = 4 * u * (1 - u), sw = 12 * u * (1 - u) * (1 - 2 * u) * p.curve * 0.42;
    const px = p.x, py = p.y;
    const ox = a && !a.dead ? a.x : p.x0, oy = a && !a.dead ? a.y : p.y0;
    const bx = u < 0.5 ? p.x0 : p.x0 + (ox - p.x0) * (u - 0.5) * 2, by = u < 0.5 ? p.y0 : p.y0 + (oy - p.y0) * (u - 0.5) * 2;
    p.x = bx + p.dx * p.len * out - p.dy * sw * p.len * 0.5; p.y = by + p.dy * p.len * out + p.dx * sw * p.len * 0.5;
    const back = u > 0.5 ? 1 : 0;
    for (const e of S.es) {
      if (e.team === p.team || !targetable(e)) continue;
      if (p.hit.includes(e.id * 2 + back)) continue;
      if (dist(e, p) < 0.55 + e.r) { p.hit.push(e.id * 2 + back); hurt(S, e.id, p.dmg, 'shot', p.src, px, py); }
    }
    return true;
  }
  const b = get(p.target);
  if (b && !b.dead && !b.under) { p.tx = b.x; p.ty = b.y; }
  const dx = p.tx - p.x, dy = p.ty - p.y, d = sqrt(dx * dx + dy * dy);
  if (d <= p.v + (b ? b.r * 0.4 : 0)) {
    p.x = p.tx; p.y = p.ty;
    const ok = b && !b.dead && !b.under && !b.flat;
    if (ok) hurt(S, b.id, p.dmg, 'shot', p.src, p.x - dx / (d || 1), p.y - dy / (d || 1));
    ev(S, { t: 'land_shot', id: p.id, k: p.k, x: p.x, y: p.y, hit: ok ? b.id : 0 });
    if (p.k === 'cog' && p.n < 2) {
      if (b) p.hit.push(b.id);
      let best = null, bd = 3.4;
      for (const e of S.es) { if (e.team === p.team || !targetable(e) || p.hit.includes(e.id)) continue; const q = dist(e, p) - e.r; if (q < bd) { bd = q; best = e; } }
      if (best) { p.target = best.id; p.n++; p.dmg *= 0.8; p.x0 = p.x; p.y0 = p.y; p.t = 0; ev(S, { t: 'bounce', id: p.id, target: best.id }); return true; }
    }
    return false;
  }
  p.x += dx / d * p.v; p.y += dy / d * p.v;
  return p.t < 200;
}

function zone(S, z) {
  z.t++;
  switch (z.k) {
    case 'burst': if (z.t >= 28 || z.t === 15) { area(S, z.team, z.x, z.y, 1.7, 62 * z.pow, 'melee', 0, { push: 0.35, ground: 1 }); ev(S, { t: 'burst', x: z.x, y: z.y, team: z.team }); return false; } return true;
    case 'boom': if (z.t >= 3) { area(S, z.team, z.x, z.y, 3.1, 235 * z.pow, 'melee', 0, { push: 0.6 }); return false; } return true;
    case 'trap': {
      if (z.t > z.life) { ev(S, { t: 'trapgone', id: z.id }); return false; }
      if (z.t < 16) return true;
      for (const e of S.es) if (e.team !== z.team && e.kind === 'troop' && !e.dead && !e.under && !e.flat && !(e.air && !e.ground) && !e.hill && dist(e, z) < 0.55 + e.r * 0.5) {
        ev(S, { t: 'snap', id: z.id, x: z.x, y: z.y, team: z.team, echo: z.echo });
        area(S, z.team, z.x, z.y, z.r, z.dmg, 'spell', 0, { hold: z.echo ? 20 : 48, ground: 1 });
        return false;
      }
      return true;
    }
    case 'boulder': {
      if (z.t < 12) return true; // it drops first
      if (z.t === 12) ev(S, { t: 'thud', id: z.id, x: z.x, y: z.y });
      const v = 7.2 / TPS;
      z.y += z.dir * v; z.go -= v;
      for (const e of S.es) {
        if (e.team === z.team || e.dead || e.under || (e.air && !e.ground) || z.hit.includes(e.id)) continue;
        const dx = abs(e.x - z.x), dy = abs(e.y - z.y);
        if (dx < z.r + e.r * 0.6 && dy < 0.75 + e.r) {
          z.hit.push(e.id);
          hurt(S, e.id, e.kind === 'tower' ? z.dmg * TOWER_SPELL : z.dmg, 'spell', 0, z.x, z.y);
          if (e.kind === 'troop' && !e.hill) { shove(e, (e.x - z.x) * 0.2, z.dir * 1.5); e.swing = 0; e.run = 0; e.moved = 0; if (e.card === 'goat') e.t = 0; }
        }
      }
      if (z.go <= 0 || z.y < -1 || z.y > H + 1) { ev(S, { t: 'crumble', id: z.id, x: z.x, y: z.y }); return false; }
      return true;
    }
    case 'net':
      if (z.t < 14) return true;
      for (const e of S.es) if (e.team !== z.team && !e.dead && !e.under && !e.flat && e.kind === 'troop' && dist(e, z) < z.r + e.r * 0.7) {
        if (e.air) { e.ground = z.echo ? 30 : 76; ev(S, { t: 'pulled', id: e.id }); }
        hold(S, e, z.echo ? 16 : 48);
      }
      area(S, z.team, z.x, z.y, z.r, z.dmg, 'spell', 0);
      ev(S, { t: 'netland', id: z.id, x: z.x, y: z.y, r: z.r });
      return false;
    case 'storm': {
      if (z.t < 14 || (z.t - 14) % 7) return true;
      const n = (z.t - 14) / 7;
      if (n >= 3) return false;
      let best = null;
      for (const e of S.es) if (e.team !== z.team && !e.dead && !e.under && !e.flat && !z.hit.includes(e.id) && dist(e, z) < z.r + e.r * 0.7 && (!best || e.hp > best.hp)) best = e;
      if (!best) return n < 2;
      z.hit.push(best.id);
      ev(S, { t: 'bolt', x: best.x, y: best.y, id: best.id, team: z.team });
      hurt(S, best.id, best.kind === 'tower' ? z.dmg * TOWER_SPELL : z.dmg, 'spell', 0, z.x, z.y);
      hold(S, best, 10);
      return true;
    }
    case 'shark': {
      if (z.t > z.life) { ev(S, { t: 'sharkgone', id: z.id }); return false; }
      if (z.t < 16) return true;
      if (z.cd > 0) z.cd--;
      const sp = z.cd > 14 ? 0.02 : 3.4 / TPS;
      z.x += z.vx * sp;
      if (z.x > W - 1.2) z.vx = -1; if (z.x < 1.2) z.vx = 1;
      if (z.cd > 0) return true;
      for (const e of S.es) if (e.team !== z.team && e.kind === 'troop' && !e.dead && !e.under && !e.flat && !(e.air && !e.ground) && e.y > 14.55 && e.y < 17.45 && abs(e.x - z.x) < 0.9 + e.r) {
        z.cd = 28;
        hurt(S, e.id, z.dmg, 'spell', 0, z.x, z.y);
        ev(S, { t: 'bite', id: z.id, who: e.id, x: e.x, y: e.y });
        break;
      }
      return true;
    }
  }
  return false;
}

function land(e) { // off the water, unless it belongs there
  if (e.air || CARDS[e.card]?.swims || CARDS[e.card]?.leaps || !inRiver(e.y) || onBridge(e.x)) return;
  const b = abs(e.x - BRIDGES[0]) < abs(e.x - BRIDGES[1]) ? BRIDGES[0] : BRIDGES[1], gap = abs(e.x - b) - BRIDGE_HALF;
  const dn = e.y - RIVER0, up = RIVER1 - e.y;
  if (gap < min(dn, up)) e.x = clamp(e.x, b - BRIDGE_HALF, b + BRIDGE_HALF); else e.y = dn < up ? RIVER0 : RIVER1;
}
function push(S) { // nobody stands inside anybody
  const L = S.es, n = L.length;
  for (let i = 0; i < n; i++) {
    const a = L[i];
    if (a.dead || a.kind !== 'troop' || a.under) continue;
    for (let j = 0; j < n; j++) {
      const b = L[j];
      if (i === j || b.dead || b.under) continue;
      if (b.kind === 'troop') {
        if (j < i || !!(a.air && !a.ground) !== !!(b.air && !b.ground)) continue;
        const dx = b.x - a.x, dy = b.y - a.y, d2 = dx * dx + dy * dy, R = a.r + b.r;
        if (d2 >= R * R) continue;
        const d = sqrt(d2), nx = d > 1e-6 ? dx / d : (a.id % 2 ? 1 : -1), ny = d > 1e-6 ? dy / d : 0, o = (R - d) * 0.45, m = a.mass + b.mass;
        const ka = b.mass / m, kb = a.mass / m;
        a.x -= nx * o * ka; a.y -= ny * o * ka; b.x += nx * o * kb; b.y += ny * o * kb;
      } else if (!a.air) {
        const dx = a.x - b.x, dy = a.y - b.y, d = sqrt(dx * dx + dy * dy), R = a.r * 0.9 + b.r;
        if (d >= R) continue;
        const nx = d > 1e-6 ? dx / d : 1, ny = d > 1e-6 ? dy / d : 0;
        a.x += nx * (R - d); a.y += ny * (R - d);
      }
    }
  }
  for (const e of L) {
    if (e.kind !== 'troop' || e.dead || e.under) continue;
    if (e.px || e.py) { const k = 0.34; e.x += e.px * k; e.y += e.py * k; e.px *= 1 - k; e.py *= 1 - k; if (abs(e.px) + abs(e.py) < 0.02) e.px = e.py = 0; }
    e.x = clamp(e.x, 0.35, W - 0.35); e.y = clamp(e.y, 0.35, H - 0.35);
    land(e);
  }
}

const towersLeft = (S, t) => { let n = 0; for (const e of S.es) if (e.kind === 'tower' && e.team === t && !e.dead) n++; return n; };
const lowest = (S, t) => { let m = 1; for (const e of S.es) if (e.kind === 'tower' && e.team === t && !e.dead) m = min(m, e.hp / e.max); return m; };
function judge(S) {
  const k0 = towerOf(S, 0, 'king'), k1 = towerOf(S, 1, 'king');
  const end = (w, why) => { S.over = S.tick; S.winner = w; S.why = why; ev(S, { t: 'over', winner: w, why }); };
  if (!k0 || !k1) return end(!k0 && !k1 ? 2 : k0 ? 0 : 1, 'king');
  if (S.tick >= T_END) {
    const [a, b] = S.crowns;
    if (a !== b) return end(a > b ? 0 : 1, 'crowns');
    if (!S.suddenDeath) { S.suddenDeath = true; ev(S, { t: 'overtime' }); }
    if (S.tick >= T_OVER) {
      const x = lowest(S, 0), y = lowest(S, 1);
      if (abs(x - y) < 1e-9) return end(2, 'draw');
      // The weakest tower on the field falls and decides it.
      const lose = x < y ? 0 : 1, m = min(x, y);
      for (const e of S.es) if (e.kind === 'tower' && e.team === lose && !e.dead && e.hp / e.max === m) { e.hp = 0; e.dead = 1; S.crowns[foe(lose)] = min(3, S.crowns[foe(lose)] + 1); ev(S, { t: 'die', id: e.id, card: e.card, team: e.team, x: e.x, y: e.y, kind: 'tower' }); break; }
      return end(foe(lose), 'tiebreak');
    }
  }
}

// One step of the world. cmds: this tick's commands, already in the same order on both phones.
export function step(S, cmds) {
  S.ev.length = 0;
  if (S.over) { S.tick++; return S; }
  MAP.clear(); for (const e of S.es) MAP.set(e.id, e);
  if (cmds) for (const c of cmds) play(S, c);
  for (const e of S.es) if (!MAP.has(e.id)) MAP.set(e.id, e);
  S.tick++;
  if (S.tick === T_DOUBLE) ev(S, { t: 'double' });
  if (S.tick === T_TRIPLE) ev(S, { t: 'triple' });
  const g = RATE * inkRate(S);
  if (!S.tutorial || S.tutorial === 2) for (const t of [0, 1]) S.ink[t] = min(INK_MAX, S.ink[t] + g);
  const L = S.es.length;
  for (let i = 0; i < L; i++) if (!S.es[i].dead) unit(S, S.es[i]);
  for (const e of S.es) if (!MAP.has(e.id)) MAP.set(e.id, e);
  S.ps = S.ps.filter((p) => projectile(S, p));
  const nz = S.zs.length; const keep = [];
  for (let i = 0; i < S.zs.length; i++) if (i >= nz || zone(S, S.zs[i])) keep.push(S.zs[i]);
  S.zs = keep;
  resolve(S);
  push(S);
  if (S.es.some((e) => e.dead)) S.es = S.es.filter((e) => !e.dead);
  if (!S.tutorial) judge(S); else if (!towerOf(S, 1, 'king') || !towerOf(S, 0, 'king')) judge(S);
  return S;
}

export function clone(S) {
  return { ...S, crowns: S.crowns.slice(), ink: S.ink.slice(), hands: S.hands.map((h) => h.slice()), queue: S.queue.map((h) => h.slice()), last: S.last.slice(),
    es: S.es.map((e) => ({ ...e })), ps: S.ps.map((p) => ({ ...p, hit: p.hit.slice() })), zs: S.zs.map((z) => ({ ...z, hit: z.hit ? z.hit.slice() : undefined })), ev: [], quiet: true, stats: [{ ...S.stats[0] }, { ...S.stats[1] }] };
}

// A number both phones compare to be sure they are watching the same match.
const F = new Float64Array(1), U = new Uint32Array(F.buffer);
export function hash(S) {
  let h = 2166136261;
  const mix = (v) => { F[0] = v; h = Math.imul(h ^ U[0], 16777619); h = Math.imul(h ^ U[1], 16777619); };
  mix(S.tick); mix(S.rng); mix(S.ink[0]); mix(S.ink[1]); mix(S.nid);
  for (const e of S.es) { mix(e.id); mix(e.x); mix(e.y); mix(e.hp); mix(e.cool); }
  for (const p of S.ps) { mix(p.x); mix(p.y); }
  for (const z of S.zs) { mix(z.x); mix(z.y); mix(z.t); }
  return h >>> 0;
}
