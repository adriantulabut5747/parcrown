// One battle on the screen: the hand of cards, the Ink, the clock, the thumb, and the beat both sides step to.
import { h, clear, mmss, wait } from './dom.js'; import { url } from './files.js'; import { CARDS, TPS } from '../cards.js'; import { INK, INK_MAX, T_DOUBLE, T_END, T_OVER, W, H, canPlay, inkRate, step, towerOf } from '../sim.js';
import { cardEl, icon, sheet, btn } from './ui.js'; import { nearestTile } from '../tilemap.js'; import { sfx, music, buzz } from './audio.js'; import { save } from './save.js';
const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);

// Cards played on this phone, and by its bots, land on the next step.
import { Bot } from '../bot.js';
export class Local {
  // o: { battle, bots: [{ level, team, seed }], past, tick }. The bots think in a worker where there is one, otherwise here in small bites.
  constructor(o) { this.q = []; this.last = []; this.o = o; this.bots = Array.isArray(o) ? o : null; if (this.bots) return; try { if (typeof BOT === 'undefined' || !window.Worker) throw 0; const w = this.w = new Worker(new URL(BOT, document.baseURI)); w.onmessage = ({ data: m }) => { if (m.lost) this.home(); else this.q.push(...m.c); }; w.onerror = (e) => { e.preventDefault?.(); this.home(); }; w.postMessage({ init: o }); } catch { this.home(); } }
  home() { this.w?.terminate(); this.w = null; if (!this.bots) this.bots = this.o.bots.map((b) => new Bot(b.level, b.team, b.seed)); }
  push(c) { this.q.push(c); } take() { const q = this.q; this.q = []; this.last = q; return q; }
  after(S) { if (this.w) { this.w.postMessage({ t: [[S.tick - 1, this.last]] }); return; } for (const b of this.bots) { const c = b.tick(S, 18); if (c) this.q.push(...[c].flat()); } }
  close() { this.w?.terminate(); this.w = null; }
}
// The nearest square a card may really go on, so a thumb never misses.
export const nearest = nearestTile;

export class Battle {
  constructor(app, o) {
    Object.assign(this, { app, o, S: o.S, me: o.me || 0, drv: o.driver, acc: 0, sel: -1, drag: null, pend: [], hands: [], live: false, over: false, t: 0, stall: 0, lift: 30 }); this.build();
    this.v = app.makeView({ arena: o.arena, me: this.me, on: (n, e) => this.on(n, e), sfx: (n, q) => sfx(n, q) }); this.v.warm?.([...new Set([...o.decks[0], ...o.decks[1]])]); this.resize(); this.v.sync(this.S); this.hand(true); this.hud(true);
  }
  // ---- The parts of the screen.
  build() {
    const o = this.o, foe = o.foe || {}; this.slots = [0, 1, 2, 3].map((i) => h('div.slot', { style: { '--i': i } })); this.nextEl = h('div.next');
    this.fill = h('i.liq'); this.soon = h('i.soon'); this.inkN = h('b', '5'); this.inkDrop = h('div.inkdrop', this.inkN); this.tube = h('div.tube', h('div.glass', this.soon, this.fill), this.inkDrop); this.rate = h('span.rate');
    this.tray = h('div.tray', this.nextEl, h('small.nextl', 'Next'), this.slots, this.tube, this.rate);
    this.clock = h('b.t', '3:00'); this.crR = h('b', '0'); this.crB = h('b', '0'); this.crRi = h('img', { src: url('ui/crown_none.webp'), alt: '' }); this.crBi = h('img', { src: url('ui/crown_none.webp'), alt: '' });
    this.head = h('div.hud', h('div.foe', h('span.lvl', String(foe.lv || 1)), h('span.who', h('b', foe.name || 'Rival'), h('small', foe.sub || ''))), h('div.clock', h('span.cr', this.crRi, this.crR), this.clock, h('span.cr', this.crB, this.crBi)), h('button.round.mini', { 'aria-label': 'Menu', onclick: () => this.menu() }, icon('gear')));
    this.hps = [0, 1, 2, 3, 4, 5].map((i) => h('span.hp', { class: 'hp' })); this.call = h('div.call'); this.tip = h('div.tip'); this.fly = h('div.fly'); this.pad = h('div.pad'); this.tag = h('div.tag', h('b'), h('small')); this.banner = h('div.weak', 'Waiting for the other phone');
    this.el = h('div.battle', this.pad, h('div.hps', this.hps), this.call, this.banner, this.head, this.tag, this.tip, this.tray, this.fly);
    this.pad.addEventListener('pointerdown', (e) => this.padDown(e)); this.slots.forEach((s, i) => s.addEventListener('pointerdown', (e) => this.slotDown(e, i))); this.mv = (e) => this.move(e); this.up = (e) => this.release(e); this.no = () => this.cancel();
    window.addEventListener('pointermove', this.mv, { passive: false }); window.addEventListener('pointerup', this.up); window.addEventListener('pointercancel', this.no);
  }
  resize() { const w = innerWidth, hh = innerHeight, r = this.tray.getBoundingClientRect(), top = this.head.getBoundingClientRect(); this.trayTop = r.height ? r.top : hh * 0.8; this.v.layout(w, hh, clamp((top.bottom || hh * 0.07) / hh, 0.05, 0.14), clamp(1 - (this.trayTop + 12) / hh, 0.14, 0.32)); this.labels(); }
  labels() { this.hpAt = []; const v = this.v; for (let i = 0; i < 6; i++) { const own = i < 3, k = i % 3, X = k === 0 ? 0 : (k === 1 ? -5.5 : 5.5) * (own ? 1 : -1), Z = (k === 0 ? 13 : 9.5) * (own ? 1 : -1), [x, y] = v.toScreen(X, k === 0 ? 6.3 : 5.25, Z); this.hpAt.push([x, y]); this.hps[i].style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-118%)`; this.hps[i].className = 'hp ' + (own ? 'mine' : 'theirs') + (k ? '' : ' king'); } }
  // ---- Opening: who meets whom, then the horn.
  open() { const o = this.o; if (this.dead) return; music(o.tutorial ? 'home' : 'battle'); if (!o.tutorial && this.S.tick < 5) { this.say('Battle!', 'gold'); sfx('horn'); buzz(30); } this.live = true; }
  // ---- The beat.
  frame(dt) {
    dt = Math.min(dt, 0.25); this.t += dt; const S = this.S, v = this.v, slow = v.slowmo > 0 ? 0.32 : 1; if (v.slowmo > 0) v.slowmo -= dt;
    if (this.live && !this.drv.hold) {
      this.acc += dt * slow * (this.drv.pace || 1); let n = 0; const T = 1 / TPS;
      while (this.acc >= T) { if (S.over && S.tick - S.over > 60) { this.acc = 0; break; } const c = this.drv.take(S.tick); if (!c) { this.acc = T; this.stall += dt; break; } this.stall = 0; step(S, c); this.drv.after?.(S); v.sync(S); this.acc -= T; if (++n > 7 && !this.drv.behind?.(S.tick)) { this.acc = 0; break; } if (n > 160) break; this.after?.(S); }
      if (n) { this.hand(); this.hud(); } this.banner.classList.toggle('on', !S.over && (this.stall > 0.9 || !!this.drv.note)); if (this.drv.note) this.banner.textContent = this.drv.note; else if (this.stall > 0.9) this.banner.textContent = 'Waiting for the other phone';
    }
    this.ink(dt); this.later(); this.label(); v.ghostFrame(dt); v.frame(Math.min(dt, 0.05) * slow, clamp(this.acc * TPS, 0, 1));
  }
  // ---- The hand.
  hand(first) {
    const S = this.S, L = S.hands[this.me]; for (let i = 0; i < 4; i++) if (this.hands[i] !== L[i]) { const c = L[i], old = this.slots[i].firstChild, el = cardEl(c, { hand: true }); this.hands[i] = c; if (old) old.remove(); this.slots[i].append(el); this.slots[i]._k = -1; this.slots[i]._lit = el.querySelector('.art'); if (!first) { el.classList.add('deal'); sfx('deal', { vol: 0.5 }); } this.ok = null; }
    const n = S.queue[this.me][0]; if (n !== this.nx) { this.nx = n; clear(this.nextEl).append(cardEl(n)); if (!first) this.nextEl.firstChild.classList.add('grow'); }
  }
  ink(dt) {
    const S = this.S, me = this.me, g = (this.live && !S.over && (!S.tutorial || S.tutorial === 2) ? this.acc * TPS * inkRate(S) * INK / 56 : 0), q = Math.max(0, Math.min(INK_MAX, S.ink[me] + g) - this.held()) / INK; this.shown = this.shown === undefined ? q : this.shown + (q - this.shown) * Math.min(1, dt * (q < this.shown ? 9 : 30)); this.fill.style.transform = `translateX(${((this.shown / 10 - 1) * 100).toFixed(2)}%)`; const n = Math.floor(q + 1e-6); if (n !== this.nInk) { if (n > (this.nInk ?? 99)) { this.inkDrop.classList.remove('pop'); void this.inkDrop.offsetWidth; this.inkDrop.classList.add('pop'); } this.nInk = n; this.inkN.textContent = n; this.tube.classList.toggle('full', n >= 10); }
    for (let i = 0; i < 4; i++) { const c = this.hands[i]; if (!c) continue; const k = clamp(q / CARDS[c].cost, 0, 1), el = this.slots[i], on = k >= 1; if (el._on !== on) { el._on = on; el.classList.toggle('short', !on); if (on && this.live) { el.classList.remove('ready'); void el.offsetWidth; el.classList.add('ready'); } } const z = on ? 60 : Math.floor(k * 60); if (z !== el._k && el._lit) { el._k = z; el._lit.style.clipPath = on ? 'none' : `inset(${(96.5 - z / 60 * 81.4).toFixed(1)}% 0 0 0)`; } }
  }
  hud(first) {
    const S = this.S, ot = S.suddenDeath || S.tick >= T_END, left = Math.max(0, Math.ceil(((ot ? T_OVER : T_END) - S.tick) / TPS)); if (left !== this.left) { this.left = left; this.clock.textContent = S.tutorial ? '' : mmss(left); this.clock.classList.toggle('hot', ot || left <= 10); if (!ot && left <= 10 && left > 0 && !S.over && this.live && !S.tutorial) { sfx('tick'); this.call.dataset.n = left; this.count(left); } }
    const me = this.me; if (S.crowns[me] !== this.cb) { this.cb = S.crowns[me]; this.crB.textContent = this.cb; this.crBi.src = url(this.cb ? 'ui/crown_blue.webp' : 'ui/crown_none.webp'); first || this.bump(this.crBi); } if (S.crowns[1 - me] !== this.cr) { this.cr = S.crowns[1 - me]; this.crR.textContent = this.cr; this.crRi.src = url(this.cr ? 'ui/crown_red.webp' : 'ui/crown_none.webp'); first || this.bump(this.crRi); }
    const K = ['king', 'left', 'right']; for (let i = 0; i < 6; i++) { const e = towerOf(S, i < 3 ? me : 1 - me, K[i % 3]), q = e ? Math.ceil(e.hp) : 0; if (this.hps[i]._q !== q) { this.hps[i]._q = q; this.hps[i].textContent = q || ''; if (!first && q) { this.hps[i].classList.remove('hurt'); void this.hps[i].offsetWidth; this.hps[i].classList.add('hurt'); } } const show = !!e && (i % 3 || e.awake || e.hp < e.max); if (this.hps[i]._s !== show) { this.hps[i]._s = show; this.hps[i].style.opacity = show ? 1 : 0; } }
    const r = S.tutorial ? 1 : inkRate(S); if (r !== this.r) { this.r = r; this.rate.textContent = r > 1 ? `×${r}` : ''; this.tube.classList.toggle('fast', r > 1); }
  }
  bump(e) { e.classList.remove('bump'); void e.offsetWidth; e.classList.add('bump'); }
  count(n) { const e = h('b.count', String(n)); this.call.append(e); setTimeout(() => e.remove(), 900); }
  say(t, kind = '', sub = '') { for (const q of this.call.querySelectorAll('.shout')) q.remove(); const e = h('div.shout.' + (kind || 'plain'), h('b', t), sub && h('small', sub)); this.call.append(e); setTimeout(() => e.remove(), 2100); }
  on(n, e) {
    if (n === 'play') { if (e.mine) { this.pend = this.pend.filter((p) => p.slot !== e.slot); this.sent = -1; if (!this.pend.length && !this.drag && this.sel < 0) this.v.setGhost(null); } this.o.onPlay?.(e); }
    else if (n === 'crown') { const mine = (e.team ?? -1) === this.me; const c = this.S.crowns[mine ? this.me : 1 - this.me]; sfx(mine ? 'crown_up' : 'crown_down'); buzz(mine ? [30, 40, 60] : 80); if (!this.S.over) this.say(mine ? 'A crown for you' : 'They took a crown', mine ? 'blue' : 'red', c > 1 ? `${c} now` : ''); }
    else if (n === 'double') { this.say('Last minute', 'gold', 'Ink comes twice as fast'); sfx('gong'); music('last'); buzz(40); }
    else if (n === 'triple') { this.say('Ink three times as fast', 'gold'); sfx('gong'); }
    else if (n === 'overtime') { this.say('Overtime', 'gold', 'The next tower wins'); sfx('horn'); buzz([40, 60, 40]); }
    else if (n === 'steal') this.spark(e.at, e.mine, '+1'); else if (n === 'inkgift') { if (e.mine) this.spark(e.at, true, '+1'); }
    else if (n === 'towerhit') { if (e.mine && this.t - (this.lb || 0) > 0.4) { this.lb = this.t; buzz(12); } }
    else if (n === 'towerfall') { buzz(e.tower === 'king' ? [80, 40, 160] : [60, 30, 90]); }
    else if (n === 'over') this.finish(e);
    this.o.on?.(n, e, this);
  }
  spark(at, mine) { if (!at) return; const r = this.inkDrop.getBoundingClientRect(), e = h('i.dropfly', { style: { left: at[0] + 'px', top: at[1] + 'px' } }); if (!mine) e.classList.add('red'); this.fly.append(e); const x = mine ? r.left + r.width / 2 - at[0] : 0, y = mine ? r.top + r.height / 2 - at[1] : -innerHeight * 0.2; e.animate?.([{ transform: 'translate(-50%,-50%) scale(.6)' }, { transform: `translate(calc(-50% + ${x * 0.2}px),calc(-50% - 40px)) scale(1.15)`, offset: 0.35 }, { transform: `translate(calc(-50% + ${x}px),calc(-50% + ${y}px)) scale(.5)`, opacity: mine ? 1 : 0 }], { duration: 720, easing: 'cubic-bezier(.4,0,.6,1)' }); setTimeout(() => e.remove(), 700); }
  // ---- The thumb. Drag a card out, or tap it and then the ground.
  usable() { return this.live && !this.S.over && !this.locked; }
  slotDown(e, i) { e.preventDefault(); if (!this.usable() || this.drag) return; if (this.o.only && !this.o.only(this.hands[i])) { this.no2(i); return; } if (this.pend.some((p) => p.slot === i)) { this.pend = this.pend.filter((p) => p.slot !== i); this.v.setGhost(null); this.slots[i].classList.remove('away'); } const was = this.sel === i; this.select(i); this.drag = { id: e.pointerId, i, x: e.clientX, y: e.clientY, was, moved: false, on: false }; sfx('lift', { vol: 0.6 }); buzz(6); }
  padDown(e) { if (!this.usable() || this.drag || this.sel < 0) return; e.preventDefault(); this.drag = { id: e.pointerId, i: this.sel, x: e.clientX, y: e.clientY, moved: true, on: true, tap: true }; this.aim(e.clientX, e.clientY, 0); }
  select(i) { if (this.sel >= 0 && this.sel !== i) { this.slots[this.sel].classList.remove('up'); } this.sel = i; if (i >= 0) this.slots[i].classList.add('up'); this.v.setPick(i >= 0 ? this.hands[i] : null); }
  move(e) {
    const d = this.drag; if (!d || e.pointerId !== d.id) return; if (e.cancelable) e.preventDefault(); const dx = e.clientX - d.x, dy = e.clientY - d.y; if (!d.moved && Math.hypot(dx, dy) > 9) d.moved = true; if (!d.moved) return;
    const over = d.tap ? e.clientY < this.trayTop + 20 : e.clientY < this.trayTop + 6, el = this.slots[d.i].firstChild; if (over !== d.on) { d.on = over; this.slots[d.i].classList.toggle('away', over && !d.tap); if (!over) this.v.setGhost(null); } if (over) this.aim(e.clientX, e.clientY, d.tap ? 0 : this.lift); else if (!d.tap && el) { el.style.transition = 'none'; el.style.transform = `translate(${dx}px,${dy}px) scale(1.06)`; }
  }
  aim(px, py, up) { const c = this.hands[this.sel], f = this.v.toField(px, py - up); if (!c) return; const p = nearest(this.S, this.me, c, clamp(f.x, 0.5, W - 0.5), clamp(f.y, 0.5, H - 0.5)); this.spot = p; const at = p || f; this.v.setGhost({ card: c, x: at.x, y: at.y, ok: !!p }); const k = `${Math.round(at.x)},${Math.round(at.y)}`; if (k !== this.tick) { this.tick = k; } }
  // The card's name over the place it will land, so it is clear what is in the hand and whether it may go there.
  label() { const g = this.v.gat, T = this.tag; if (!g) { if (this.tagOn) { this.tagOn = null; T.classList.remove('on'); } return; } const C = CARDS[g.card], k = g.card + g.ok; if (this.tagOn !== k) { this.tagOn = k; T.firstChild.textContent = C.name; T.lastChild.textContent = !g.ok ? 'Not here' : C.type === 'spell' ? '' : C.n > 1 ? `${C.n} troops` : C.type === 'building' ? 'Building' : ''; T.classList.toggle('bad', !g.ok); T.classList.add('on'); } const [x, y] = this.v.toScreen(g.x, 0, g.z), hw = 62; T.style.transform = `translate(${clamp(x, hw, innerWidth - hw).toFixed(1)}px,${Math.max(70, y - (C.type === 'spell' ? 0.8 + (C.radius || 1) : 4.2) * innerWidth / (2 * this.v.now.hw)).toFixed(1)}px) translate(-50%,-100%)`; }
  release(e) {
    const d = this.drag; if (!d || e.pointerId !== d.id) return; this.drag = null; const s = this.slots[d.i], el = s.firstChild; if (el) { el.style.transition = ''; el.style.transform = ''; }
    if (d.on) { const p = this.spot; if (p) { this.commit(d.i, p); return; } s.classList.remove('away'); this.v.setGhost(null); sfx('no'); this.select(-1); return; }
    s.classList.remove('away'); this.v.setGhost(null); if (d.moved || d.was) { this.select(-1); sfx('drop', { vol: 0.4 }); }
  }
  cancel() { const d = this.drag; if (!d) return; this.drag = null; const el = this.slots[d.i].firstChild; if (el) { el.style.transition = ''; el.style.transform = ''; } this.slots[d.i].classList.remove('away'); this.v.setGhost(null); this.select(-1); }
  commit(i, p) { const c = this.hands[i], short = CARDS[c].cost * INK - this.S.ink[this.me] + this.held(); this.select(-1); if (short > INK * 1.6 && !this.S.tutorial) { this.slots[i].classList.remove('away'); this.v.setGhost(null); this.no2(i); return; } this.slots[i].classList.add('away'); this.pend = this.pend.filter((q) => q.slot !== i); this.pend.push({ slot: i, card: c, x: p.x, y: p.y }); this.later(); }
  // A card let go a moment too early waits for its Ink.
  later() { for (const p of this.pend) { if (p.sent) { if (this.t - p.sent > 3) { this.pend = this.pend.filter((q) => q !== p); this.slots[p.slot].classList.remove('away'); this.v.setGhost(null); } continue; } if (this.hands[p.slot] !== p.card) { this.pend = this.pend.filter((q) => q !== p); this.slots[p.slot].classList.remove('away'); continue; } if (this.live && !this.S.over && canPlay(this.S, this.me, p.slot) && this.S.ink[this.me] - this.held() >= CARDS[p.card].cost * INK) { p.sent = this.t; buzz(10); this.drv.push({ t: this.me, s: p.slot, x: p.x, y: p.y }); } } for (let i = 0; i < 4; i++) if (this.slots[i].classList.contains('away') && !this.drag && !this.pend.some((p) => p.slot === i)) this.slots[i].classList.remove('away'); }
  held() { let k = 0; for (const p of this.pend) if (p.sent) k += CARDS[p.card].cost * INK; return k; }
  no2(i) { const s = this.slots[i]; s.classList.remove('shake'); void s.offsetWidth; s.classList.add('shake'); sfx('no'); buzz([10, 40, 10]); }
  menu() { if (this.S.over) return; const s = sheet({ title: 'Battle', cls: 'small', body: [h('p.lead', this.o.tutorial ? 'You can leave the first match and play it again from the settings.' : this.o.mode === 'practice' ? 'Nothing is lost by leaving a practice match.' : this.o.mode === 'friend' ? 'Leaving gives your friend the win.' : 'Giving up counts as a lost battle.'), h('div.row', btn(this.o.tutorial || this.o.mode === 'practice' ? 'Leave' : 'Give up', { kind: 'red', onclick: () => { s.close(); this.o.quit?.(this); } }), btn('Keep playing', { kind: 'gold', onclick: () => s.close() }))] }); this.sheet = s; }
  async finish(e) { if (this.over) return; this.over = true; this.locked = true; this.cancel(); this.pend = []; this.v.setGhost(null); this.sheet?.close(); const w = e.winner, mine = w === this.me; music(null); w < 2 && this.v.cheer?.(w); await wait(500); sfx(w > 1 ? 'draw' : mine ? 'victory' : 'defeat'); this.say(w > 1 ? 'A draw' : mine ? 'Victory' : 'Defeat', w > 1 ? 'gold' : mine ? 'blue' : 'red'); this.el.classList.add('ending'); await wait(2300); if (this.dead) return; const f = this.drv.final?.() || e, W = f.winner, C = f.crowns || this.S.crowns; this.o.end?.(this, { winner: W, mine: W === this.me, draw: W > 1, crowns: C[this.me], theirs: C[1 - this.me], why: f.why }); }
  close() { this.dead = true; window.removeEventListener('pointermove', this.mv); window.removeEventListener('pointerup', this.up); window.removeEventListener('pointercancel', this.no); this.v.dispose(); this.el.remove(); this.drv.close?.(); }
}
