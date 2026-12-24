// Playing a friend. Both phones run the same battle and only send each other the cards they play, a few steps ahead of time, so both always
// see the same fight and the same end. Messages go through a Supabase Realtime channel named parcrown-<code>; nothing is stored anywhere.
import { hash } from '../sim.js'; import { save } from './save.js'; import { CARDS } from '../cards.js';
const fair = (p) => Array.isArray(p?.deck) && p.deck.length === 8 && new Set(p.deck).size === 8 && p.deck.every((c) => CARDS[c]);
const URL0 = 'wss://cvdyhnrdmsvydfilberz.supabase.co/realtime/v1/websocket', KEY = 'sb_publishable_S2GsBaezeATRw3AAZCmkvA_UPNByZZN'; // the public key, made to be seen
export const TURN = 4, AHEAD = 2, GONE = 60; const LETTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZ', MEMO = 'parcrown-room'; const VER = 1;
const rnd = (n) => { const a = new Uint32Array(1); (globalThis.crypto || {}).getRandomValues?.(a); return (a[0] || Math.random() * 4e9) % n | 0; }, word = (n) => Array.from({ length: n }, () => LETTERS[rnd(LETTERS.length)]).join('');

// The wire: one socket, one channel, opened again by itself when it drops.
export class Line {
  constructor(code) { this.topic = `realtime:parcrown-${code}`; this.ref = 0; this.up = false; this.tries = 0; this.seen = 0; }
  open() {
    if (this.shut) return; clearTimeout(this.rt); const s = this.s = new WebSocket(`${URL0}?apikey=${KEY}&vsn=1.0.0`); const mine = () => this.s === s;
    s.onopen = () => { if (!mine()) return; this.seen = Date.now(); this.jr = String(++this.ref); this.raw('phx_join', { config: { broadcast: { ack: true, self: false }, presence: { key: '' }, postgres_changes: [] } }, this.topic); clearInterval(this.hb); this.hb = setInterval(() => { if (!mine()) return; if (Date.now() - this.seen > 9000) { this.lost(); return; } if (Date.now() - this.seen > 3500) this.raw('heartbeat', {}, 'phoenix'); }, 2000); };
    s.onmessage = (e) => { if (!mine()) return; this.seen = Date.now(); let m; try { m = JSON.parse(e.data); } catch { return; } if (m.topic !== this.topic) return; if (m.event === 'phx_reply' && m.ref === this.jr) { if (m.payload?.status === 'ok') { this.up = true; this.tries = 0; this.onup?.(); } else { this.onbad?.(m.payload?.response?.reason || 'refused'); } } else if (m.event === 'broadcast' && m.payload?.event) this.onmsg?.(m.payload.event, m.payload.payload || {}); else if (m.event === 'phx_error' || m.event === 'phx_close') this.lost(); };
    s.onclose = s.onerror = () => { if (mine()) this.lost(); };
  }
  lost() { const was = this.up; this.up = false; clearInterval(this.hb); const s = this.s; this.s = null; try { s?.close(); } catch { /* already gone */ } if (was) this.ondown?.(); if (!this.shut) this.rt = setTimeout(() => this.open(), Math.min(4000, 300 * 2 ** this.tries++)); }
  raw(event, payload, topic) { try { this.s?.send(JSON.stringify({ topic, event, payload, ref: String(event === 'phx_join' ? this.jr : ++this.ref), join_ref: this.jr })); } catch { /* the close will tell */ } }
  send(event, payload) { if (this.up) this.raw('broadcast', { type: 'broadcast', event, payload }, this.topic); return this.up; }
  close() { this.shut = true; clearTimeout(this.rt); clearInterval(this.hb); if (this.up) this.raw('phx_leave', {}, this.topic); this.up = false; const s = this.s; this.s = null; setTimeout(() => { try { s?.close(); } catch { /* fine */ } }, 200); }
}

export class Room {
  constructor(code, host, { line, id, deck, name, arenas } = {}) { this.host = host; this.code = code || word(4); this.id = id || word(8); this.my = { id: this.id, name: name ?? save.name ?? '', deck: deck || save.deck.slice(), v: VER, ar: arenas || ['rootwater'] }; this.L = line ? line(this.code) : new Line(this.code); this.L.onup = () => this.up(); this.L.ondown = () => { this.downAt = Date.now(); this.onstate?.('Connection lost, trying again'); }; this.L.onmsg = (e, p) => this.got(e, p); this.L.onbad = () => this.onstate?.('The room could not be opened. Try again.', true); this.phase = 'wait'; this.round = 0; }
  open() { this.t0 = Date.now(); this.L.open(); this.tm = setInterval(() => this.beat(), 500); }
  up() { if (this.phase === 'wait') { this.onstate?.(this.host ? 'Waiting for your friend' : 'Knocking'); if (!this.host) this.L.send('hi', this.my); } else if (this.m) this.L.send('back', { id: this.id, k: this.m.key }); }
  beat() {
    const now = Date.now(); if (this.phase === 'wait') { if (!this.host) { if (this.L.up) this.L.send('hi', this.my); if (now - this.t0 > 12000) this.onstate?.(this.L.up ? 'No room with that code' : 'No connection. Check your internet.', true); } else if (now - this.t0 > 15000 && !this.L.up) this.onstate?.('No connection. Check your internet.', true); }
    if (this.phase === 'rejoin' && this.L.up) { this.L.send('back', { id: this.id, k: this.m.key }); if (now - this.t0 > 9000) this.onfail?.(); } this.m?.beat(now);
  }
  // A place that both phones have, and not the one they just fought in.
  both() { const l = this.my.ar.filter((a) => this.peer?.ar?.includes(a)), n = l.filter((a) => a !== this.deal1?.arena); return (n.length ? n : l)[rnd((n.length || l.length) || 1)] || 'rootwater'; }
  deal() { this.round++; const g = { seed: 1 + rnd(2e9), key: word(6), arena: this.both(), a: this.my, b: this.peer }; this.begin(g); }
  begin(g) { if (this.m?.key === g.key) return; this.deal1 = g; this.peer = this.host ? g.b : g.a; this.phase = 'play'; this.m = new Match(this, g); this.memo(); this.L.send('go', g); this.onstart?.(this); }
  memo(off) { try { if (off) localStorage.removeItem(MEMO); else localStorage.setItem(MEMO, JSON.stringify({ code: this.code, host: this.host, id: this.id, g: this.deal1, at: Date.now() })); } catch { /* private */ } }
  got(e, p) {
    if (e === 'hi') { if (p.id === this.id) return; if (!this.host) return; if (p.v !== VER || !fair(p)) { this.L.send('no', { to: p.id, why: 'One of you has an older version. Reload the page on both phones.' }); return; } if (this.phase === 'wait') { this.peer = p; this.deal(); } else if (p.id === this.peer?.id && this.deal1) this.L.send('go', this.deal1); else this.L.send('no', { to: p.id, why: 'That room is full' }); }
    else if (e === 'go') { if (!this.host && p.b?.id === this.id && this.m?.key !== p.key && fair(p.a)) this.begin(p); }
    else if (e === 'no') { if (p.to === this.id) this.onstate?.(p.why, true); }
    else if (e === 'again') { this.theyAgain = true; this.onagain?.(); this.tryAgain(); } else if (e === 'bye') { this.theyLeft = true; this.onbye?.(); }
    else this.m?.got(e, p);
  }
  tryAgain() { if (this.iAgain && this.theyAgain && this.host) { this.iAgain = this.theyAgain = false; this.deal(); } }
  battle() { const g = this.deal1, D = [g.a.deck, g.b.deck], lv = (d) => Object.fromEntries(d.map((c) => [c, 4])), him = this.host ? g.b : g.a; return { mode: 'friend', arena: g.arena, seed: g.seed, decks: D, levels: D.map(lv), king: [4, 4], me: this.host ? 0 : 1, foe: { name: him.name || 'Your friend', sub: 'Room ' + this.code, lv: 5 }, driver: this.m }; }
  static memo() { try { const m = JSON.parse(localStorage.getItem(MEMO) || 'null'); return m && Date.now() - m.at < 6e5 ? m : null; } catch { return null; } }
  // After the page was closed or reloaded in the middle of a match.
  static back(m) { const R = new Room(m.code, m.host, { id: m.id, deck: (m.host ? m.g.a : m.g.b).deck, name: (m.host ? m.g.a : m.g.b).name }); R.deal1 = m.g; R.peer = m.host ? m.g.b : m.g.a; R.phase = 'rejoin'; R.m = new Match(R, m.g, true); return R; }
  close() { if (this.closed) return; this.closed = true; this.L.send('bye', {}); clearInterval(this.tm); this.L.close(); this.memo(true); }
}

// On a poor line each phone sends its cards a little further ahead, when the other one says that it had to wait.
// One match on the wire. Speaks to the battle as its driver: push a card, take the next step's cards.
export class Match {
  constructor(room, g, rejoin) { this.R = room; this.key = g.key; this.me = room.host ? 0 : 1; this.q = []; this.mine = new Map(); this.his = new Map(); this.mu = AHEAD - 1; this.hu = AHEAD - 1; this.heard = Date.now(); this.hs = new Map(); this.pace = 1; this.rejoin = rejoin; this.name = (room.host ? g.b : g.a).name || 'your friend'; this.acked = AHEAD - 1; this.turn = 0; this.far = AHEAD; this.waits = 0; this.heardW = 0; this.calm = 0; }
  send(e, p) { return this.R.L.send(e, { k: this.key, ...p }); }
  // Both phones say when they are ready, and nobody starts before the other.
  async start() { this.ready1 = true; const t0 = Date.now(); while (!this.over && !(this.theyReady || this.hu >= AHEAD)) { this.send('rdy', {}); if (Date.now() - t0 > 45000) { this.finish(this.me, 'left'); return; } await new Promise((r) => setTimeout(r, 250)); } this.send('rdy', { y: 1 }); this.heard = Date.now(); this.on = true; }
  push(c) { this.q.push(c); }
  take(tick) {
    this.tick = tick; if (this.over) return null; const n = Math.floor(tick / TURN); if (tick % TURN) return []; this.turn = n; if (this.mu < n + this.far && !this.waiting) { const to = n + this.far; while (this.mu < to) { this.mu++; const c = this.mu === to ? this.q.splice(0) : []; if (c.length) this.mine.set(this.mu, c); } this.flush(); }
    if (this.hu < n || this.mu < n) { if (this.dry !== n) { this.dry = n; this.waits++; } return null; } if (++this.calm > 100 && this.far > AHEAD) { this.far--; this.calm = 0; } this.pace = this.hu > n + AHEAD + 3 ? 1.12 : this.hu < n + 1 ? 0.95 : 1; const a = this.mine.get(n) || [], b = this.his.get(n) || []; return this.me ? [...b, ...a] : [...a, ...b];
  }
  behind(tick) { return this.hu * TURN - tick > 40; }
  // The newest turns, and any older one the other phone has not said it has.
  flush() { const from = Math.min(this.acked + 1, this.mu - 2), c = []; for (let i = Math.max(AHEAD, from); i <= this.mu; i++) if (this.mine.has(i)) c.push([i, this.mine.get(i)]); this.send('t', { f: from, n: this.mu, c, a: this.hu, h: this.lastH, w: this.waits }); this.sentAt = Date.now(); }
  after(S) { if (S.tick % 40 === 0) { const h = hash(S); this.hs.set(S.tick, h); this.lastH = [S.tick, h]; this.hs.delete(S.tick - 1200); if (this.theirH && this.theirH[0] === S.tick) this.compare(this.theirH); } if (S.over && !this.fin) { this.fin = { winner: S.winner, why: S.why, crowns: S.crowns.slice(), h: hash(S) }; this.send('end', this.fin); this.R.memo(true); } }
  compare([t, h]) { const m = this.hs.get(t); if (m !== undefined && m !== h) { this.split = true; console.warn('the two phones differ at step', t); } }
  got(e, p) {
    if (p.k && p.k !== this.key) return; if (e !== 'end') this.heard = Date.now();
    if (e === 'rdy') { this.theyReady = true; if (this.ready1 && !p.y) this.send('rdy', { y: 1 }); }
    else if (e === 't') { if (p.f <= this.hu + 1) { for (const [i, c] of p.c) if (i > this.hu) this.his.set(i, c); if (p.n > this.hu) this.hu = p.n; } else if (Date.now() - (this.askAt || 0) > 400) { this.askAt = Date.now(); this.send('back', { id: this.R.id }); } this.acked = Math.max(this.acked, p.a); if (p.w > this.heardW) { this.heardW = p.w; this.calm = 0; if (Date.now() - (this.farAt || 0) > 1500) { this.farAt = Date.now(); this.far = Math.min(5, this.far + 1); } } if (p.h) { this.theirH = p.h; this.compare(p.h); } }
    else if (e === 'back') { if (p.id === this.R.id) return; if (this.done) { this.send('end', this.done); return; } this.send('log', { a: [...this.mine], au: this.mu, b: [...this.his], bu: this.hu }); }
    else if (e === 'log') { for (const [i, c] of p.a) if (i > this.hu) this.his.set(i, c); this.hu = Math.max(this.hu, p.au); if (p.bu > this.mu) { for (const [i, c] of p.b) if (i > this.mu) this.mine.set(i, c); this.mu = p.bu; } this.acked = Math.max(this.acked, Math.min(p.bu, this.mu)); if (this.rejoin) { this.rejoin = false; this.theyReady = true; this.onlog?.(); } }
    else if (e === 'end') { this.theirs = p; if (p.forced && !this.over && !this.fin) this.finish(p.winner, p.winner === this.me ? 'left' : 'gone', true); if (this.rejoin) { this.rejoin = false; this.lateEnd = p; this.onend?.(p); } }
    else if (e === 'quit') this.finish(this.me, 'left');
  }
  beat(now) { if (!this.on || this.over || this.fin) return; if (this.R.L.up && now - (this.sentAt || 0) > 900) this.flush(); const L = this.R.L; if (!L.up) { this.note = 'Connection lost, trying again'; this.heard = now; return; } const gone = (now - this.heard) / 1000; if (gone > 2.5) { const left = Math.ceil(GONE - gone); this.note = `${this.name} dropped out. Waiting ${Math.max(0, left)} s`; if (left <= 0) this.finish(this.me, 'left', false, true); } else this.note = ''; }
  finish(winner, why, told, forced) { if (this.over || this.fin) return; this.over = true; this.note = ''; this.done = { winner, why, forced: 1, crowns: null }; if (!told) this.send('end', this.done); this.R.memo(true); this.B?.finish({ winner, why }); }
  // The end both phones show: the same steps give the same end, and if they ever differ the host's word counts.
  final() { if (this.split && this.me === 1 && this.theirs && !this.theirs.forced) return this.theirs; return null; }
  giveUp() { this.send('quit', {}); this.over = true; this.done = { winner: 1 - this.me, why: 'gaveup', forced: 1 }; this.R.memo(true); }
  close() { this.on = false; } bye() { this.R.close(); }
  again(ev, next) { const b = ev.currentTarget, R = this.R; if (R.iAgain) return; if (R.theyLeft) { b.querySelector('span').textContent = 'They left'; return; } R.iAgain = true; b.querySelector('span').textContent = 'Asked'; R.L.send('again', {}); R.onbye = () => { b.querySelector('span').textContent = 'They left'; }; const old = R.onstart; R.onstart = (r) => { next(); this.onrematch?.(); old?.(r); }; R.tryAgain(); }
}
