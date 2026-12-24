// Parcrown. Starts the page, decides between the phone game and the computer page, and keeps one drawing surface for every screen.
import { $, h, clear, wait } from './app/dom.js'; import { io, url, has, going, picture } from './app/files.js'; import { save, write, levelsOf, kingLevel, placeOf, PLACES } from './app/save.js';
import { unlock, music, sfx, buzz } from './app/audio.js'; import { FlatView } from './app/flat.js'; import { Battle } from './app/battle.js'; import { createBattle } from './sim.js'; import { desk } from './app/desk.js';
const Q = new URLSearchParams(location.search), LV = [[2, 2], [1.6, 2], [1.3, 1], [1, 1], [0.8, 0]];
export const app = {
  canvas: $('#gl'), home: $('#back'), root: $('#app'), mode: '', G: null, r: null, kit: null, stage: null, flat: Q.has('flat') || !!sessionStorage.getItem('parcrown-plain'), battle: null, q: save.perf ?? 1, slow: 0, n: 0, last: 0,
  dpr() { const s = save.set.quality; return Math.min(devicePixelRatio || 1, s === 'high' ? 2 : s === 'low' ? 1 : LV[this.q][0]); },
  level() { const s = save.set.quality; return s === 'high' ? 2 : s === 'low' ? 0 : LV[this.q][1]; },
  async gfx() { if (this.G || this.flat) return !this.flat; return this.gp || (this.gp = (async () => { try { const G = await import('./gfx/index.js').catch(again); this.r = G.makeRenderer(this.canvas, (m) => plain(m)); if (!this.r) throw new Error('no WebGL2'); this.kit = new G.Kit(io); await this.kit.common(); this.stage = new G.Stage(this.r, this.kit); this.G = G; this.fit(); return true; } catch (e) { console.warn('plain view:', e.message); this.flat = true; this.canvas.remove(); this.canvas = h('canvas', { id: 'gl' }); this.home.append(this.canvas); return false; } })()); },
  // Puts the drawing surface inside el (or back behind everything) and sizes it.
  put(el) { const p = el || this.home; if (this.canvas.parentNode !== p) p.prepend(this.canvas); this.where = p; this.fit(); },
  fit() { if (this.battle) { this.size(innerWidth, innerHeight); this.battle.resize(); return; } const b = (this.where || this.home).getBoundingClientRect(); if (this.stage && b.width) this.stage.size(b.width, b.height, Math.min(2, Math.max(this.dpr(), this.where !== this.home ? 1.6 : 1))); },
  size(w, hh) { if (!this.r) return; this.r.setPixelRatio(this.dpr()); this.r.setSize(w, hh, false); },
  show(mode) { this.mode = mode; this.canvas.style.visibility = mode ? 'visible' : 'hidden'; },
  makeView(o) { if (this.flat || !this.G) return new FlatView(this.canvas, o); return new this.G.BattleView(this.r, this.kit, { ...o, quality: this.level() }); },
  // Everything a battle needs, asked for at once.
  async need(arena, cards) { if (!(await this.gfx())) return; const K = this.kit, all = [...new Set([...cards, 'henry', 'xbow', 'lancer', 'bits', ...(cards.includes('trapper') || cards.includes('trap') ? ['trap'] : []), ...(cards.includes('kennel') ? ['hounds'] : [])])]; const [g] = await Promise.all([K.arena(arena), ...all.map((c) => K.unit(c))]); K.ground = g; K.trim?.(all); },
  tick(now) {
    const dt = Math.min(0.25, (now - this.last) / 1000 || 0.016); this.last = now; try { if (this.battle) this.battle.frame(dt); else if (this.mode === 'stage' && this.stage && !this.flat) this.stage.frame(Math.min(dt, 0.05)); this.fails = 0; } catch (e) { if (!this.err) { this.err = e; console.error(e); } if (++this.fails > 90 && !this.flat) plain(e.message); }
    // A phone that cannot keep up gets a smaller picture, and remembers it.
    if (this.battle?.live && !document.hidden && save.set.quality === 'auto' && dt < 0.2) { this.n++; this.slow += dt; if (this.slow > 2.2) { const ms = this.slow / this.n * 1000; const to = (q) => { this.q = q; save.perf = q; write(); this.battle.v.setQuality?.(this.level()); this.fit(); this.bad = -1; };
      // Two steps down and still exactly 30 a second: the phone is holding it there (battery saver), so the good picture comes back.
      if (this.was && this.q >= this.was.q + 2 && Math.abs(ms - 33.3) < 1.6 && ms > this.was.ms * 0.95) { to(this.was.q); this.held = true; }
      else if (ms > (this.held ? 38 : 21.5) && this.q < LV.length - 1) { if (++this.bad > 0) { this.was ||= { q: this.q, ms }; to(this.q + 1); } } else { this.bad = -1; if (ms < 20) this.was = null; } this.ms = ms; this.n = this.slow = 0; } }
    requestAnimationFrame((t) => this.tick(t));
  }, bad: -1,
  goto(name, ...a) { return S.then((s) => s[name](this, ...a)); },
};
// Starts again with the plain drawing (for this visit only). A match that was on goes on after the reload.
function plain(m) { console.warn('graphics:', m); if (app.flat) return; app.flat = true; sessionStorage.setItem('parcrown-plain', String(m || 1).slice(0, 300)); write(); location.reload(); }
addEventListener('webglcontextlost', (e) => { e.preventDefault(); if (app.flat) return; write(); const go = () => { if (!document.hidden) location.reload(); }; document.hidden ? document.addEventListener('visibilitychange', go, { once: true }) : setTimeout(go, 200); }, true);
// A new version can go live while an old page is still opening: then its parts are gone, and one reload gets the new ones.
function again(e) { if (sessionStorage.getItem('parcrown-again')) throw e; sessionStorage.setItem('parcrown-again', '1'); location.reload(); return new Promise(() => {}); }
const S = import('./app/screens.js').catch(again);
export const phone = () => Q.has('play') || (matchMedia('(pointer: coarse)').matches && Math.min(innerWidth, innerHeight) <= 900);
const TIPS = ['Lighting the torches', 'Waking King Henry', 'Feeding the hounds', 'Filling the river', 'Counting the crowns', 'Sharpening the spears'];
async function boot() {
  const B = $('#boot'), bar = $('.load i', B), say = $('.say', B); let tip = 0; const tm = setInterval(() => { say.textContent = TIPS[++tip % TIPS.length]; }, 1500); const set = (k) => { bar.style.transform = `translateX(${(k - 1) * 100}%)`; }; let want = 0.04, at = 0; const run = setInterval(() => { at += (want - at) * 0.22; set(at); }, 50);
  const s = await S; const pics = s.FIRST.filter(has); let n = 0; const step = () => { n++; want = Math.max(want, 0.06 + 0.5 * n / (pics.length + 1)); }; await Promise.all([...pics.map((p) => picture(p).then(step)), document.fonts?.ready]); want = 0.6; const ok = await app.gfx(); want = 0.78;
  if (ok) going.on = () => { want = Math.min(0.98, want + 0.03); }; const first = !save.taught; if (first) await app.need('rootwater', s.LESSON); else await s.ready(app); going.on = null; want = 1; await wait(260); clearInterval(run); clearInterval(tm); set(1);
  requestAnimationFrame((t) => { app.last = t; app.tick(t); }); sessionStorage.removeItem('parcrown-again'); say.textContent = 'Tap to begin'; B.classList.add('go'); await new Promise((r) => { B.addEventListener('pointerup', () => { unlock(); r(); }, { once: true }); if (Q.has('auto')) setTimeout(r, 300); }); sfx('begin'); buzz(20); full(); B.classList.add('out'); setTimeout(() => B.remove(), 700);
  if (first) s.lesson(app); else { await s.resume(app) || s.home(app); const code = Q.get('room'); if (code) s.friend(app, code); }
}
const full = () => { if (Q.has('play') || matchMedia('(display-mode: standalone)').matches) return; const e = document.documentElement; (e.requestFullscreen || e.webkitRequestFullscreen)?.call(e, { navigationUI: 'hide' })?.catch?.(() => {}); };
addEventListener('resize', () => { app.fit(); app.onsize?.(); }); addEventListener('contextmenu', (e) => e.preventDefault()); addEventListener('pointerdown', unlock, { passive: true }); document.addEventListener('gesturestart', (e) => e.preventDefault()); document.addEventListener('touchmove', (e) => { if (e.touches.length > 1) e.preventDefault(); }, { passive: false }); addEventListener('pagehide', write);
if (Q.has('dev')) { window.app = app; const cry = (e) => { const p = document.createElement('pre'); p.style = 'position:fixed;left:0;right:0;bottom:0;z-index:999;background:#300;color:#fff;font:11px monospace;white-space:pre-wrap;max-height:40%;overflow:auto;margin:0;padding:6px'; p.textContent = String((e.reason || e.error || e).stack || e.message); document.body.append(p); }; addEventListener('error', cry); addEventListener('unhandledrejection', cry); }
if (Q.has('give') && location.pathname.includes('/dev/')) { save.trophies = save.best = +Q.get('give') || 0; save.seenPlace = Q.has('seen') ? +Q.get('seen') : placeOf(save.best); save.chests = ['oak', 'bronze', 'gold', 'crown']; save.taught = true; } // only in the trial build, to look at late screens early
if (Q.has('dev') && location.pathname.includes('/dev/')) addEventListener('keydown', (e) => { const b = app.battle, S = b?.S, k = 'wld'.indexOf(e.key); if (!S || k < 0) return; const hurt = (t) => { for (const u of S.es) if (u.kind === 'tower' && u.team === t) u.hp = Math.min(u.hp, 40); }; if (k === 0) hurt(1 - b.me); if (k === 1) hurt(b.me); if (k === 2) S.tick = 299 * 20; }); // the trial build can jump to a win, a loss or the end
if (Q.has('fresh') && location.pathname.includes('/dev/')) save.taught = false;
if (phone()) { document.body.classList.add('phone'); boot().catch((e) => { console.error(e); const s = $('#boot .say'); if (s) s.textContent = 'Could not load. Check the connection and tap to try again.'; $('#boot').onclick = () => location.reload(); }); } else desk();
if ('serviceWorker' in navigator && location.protocol === 'https:') addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
export { createBattle, levelsOf, kingLevel, placeOf, PLACES, Battle, clear };
