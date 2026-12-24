// The pieces every screen is made of: cards, buttons, icons, sheets and small notices.
import { h, clear } from './dom.js'; import { url } from './files.js'; import { CARDS, RARE } from '../cards.js'; import { save, need, canRaise, owned } from './save.js'; import { sfx, buzz } from './audio.js';
export const icon = (n, cls = '') => h('img.ic', { src: url(`ui/i_${n}.webp`), alt: '', draggable: false, class: 'ic ' + cls });
export const art = (c, k = '_s') => url(`k/${c}${k}.webp`);  // k: '' the large card, '_s' the hand, '_d' the spent one, '_p' the wide painting
// o: { lv, small, bare, prog, lock, fresh, name }
export function cardEl(c, o = {}) {  // the picture holds the frame, the figure that steps out of it and the cost
  const C = CARDS[c], im = (k, cls) => h('img', { class: cls, src: art(c, k), alt: k === '_d' ? '' : `${C.name}, ${C.cost} Ink`, draggable: false, decoding: 'async' });
  return h('div', { class: `card r${C.rare}${o.lock ? ' lock' : ''}`, 'data-c': c }, o.hand && im('_d', 'spent'), im(o.lock ? '_d' : o.small === false ? '' : '_s', 'art'), o.lv && h('span.lv', h('b', `Lv ${o.lv}`)), o.lock && icon('lock', 'lk'), o.fresh && h('span.new', 'New'), o.prog && prog(c));
}
export function prog(c) { const o = owned(c); if (!o) return null; const n = need(c, o.lv), k = n ? Math.min(1, o.n / n) : 1, up = canRaise(c); return h('div.prog' + (up ? '.up' : ''), h('i', { style: { transform: `scaleX(${k})` } }), h('b', n ? `${o.n}/${n}` : 'Top'), up && icon('up')); }
export const tap = (f, s = 'tap') => (e) => { sfx(s); buzz(8); f(e); };
export const btn = (t, { kind = 'gold', onclick, ic, cls = '', sub, off } = {}) => h('button', { class: `btn ${kind} ${cls}`, disabled: !!off, onclick: tap((e) => onclick?.(e)) }, ic && icon(ic), h('span', t, sub && h('small', sub)));
const layer = () => document.getElementById('over');
// A sheet slides over the screen. body: nodes. Returns { el, close }.
export function sheet({ title, body, cls = '', close = true, onclose, paper = false }) {
  const S = { }, box = h('div', { class: `sheet ${cls}${paper ? ' paper' : ''}` }, title && h('h2', h('span', title)), close && h('button.round.x', { 'aria-label': 'Close', onclick: tap(() => S.close(), 'back') }, icon('close')), h('div.in', body)), el = h('div.veil', { onclick: (e) => { if (e.target === el && close) { sfx('back'); S.close(); } } }, box);
  S.el = el; S.box = box; S.in = box.lastChild; S.close = () => { if (S.gone) return; S.gone = true; el.classList.add('out'); setTimeout(() => el.remove(), 240); onclose?.(); }; layer().append(el); sfx('open', { vol: 0.6 }); return S;
}
export function ask(title, text, yes, kind = 'red') { return new Promise((ok) => { let done = false; const s = sheet({ title, cls: 'small', body: [h('p.lead', text), h('div.row', btn('No', { kind: 'dark', onclick: () => s.close() }), btn(yes, { kind, onclick: () => { done = true; s.close(); } }))], onclose: () => ok(done) }); }); }
export function toast(t) { const o = layer(); for (const q of o.querySelectorAll('.toast')) q.remove(); const e = h('div.toast', h('span', t)); o.append(e); setTimeout(() => e.classList.add('out'), 1900); setTimeout(() => e.remove(), 2300); }
export const RARE_NAME = RARE;
// The numbers of a card at a level, for the details.
const spd = (v) => (v <= 0 ? '' : v < 0.6 ? 'Very slow' : v < 0.9 ? 'Slow' : v < 1.15 ? 'Medium' : v < 1.5 ? 'Fast' : 'Very fast');
export function stats(c, lv) {
  const C = CARDS[c], k = 1.1 ** (lv - 1), R = (x) => Math.round(x * k), L = [];
  if (C.hp) L.push(['hp', 'Health', R(C.hp), R(C.hp * 1.1) - R(C.hp)]); if (C.shield) L.push(['target', 'Shield', R(C.shield), R(C.shield * 1.1) - R(C.shield)]); if (C.dmg) L.push(['dmg', c === 'furnace' ? 'Damage, rising' : 'Damage', R(C.dmg), R(C.dmg * 1.1) - R(C.dmg)]);
  if (C.period && C.type !== 'spell') L.push(['time', 'Hit every', `${(C.period / 20).toFixed(1)} s`]); if (C.type !== 'spell') L.push(['range', 'Range', C.range < 1.3 ? 'Melee' : C.range.toFixed(1)]); if (C.speed) L.push(['speed', 'Speed', spd(C.speed)]);
  L.push(['eye', 'Hits', { all: 'Ground and air', ground: 'Ground', building: 'Buildings' }[C.hits] || { trap: 'Ground', boulder: 'Ground', shark: 'River' }[c] || 'Ground and air']); if (C.n > 1) L.push(['count', 'Count', String(C.n)]); if (C.radius) L.push(['range', 'Radius', C.radius.toFixed(1)]); if (C.life) L.push(['time', 'Lasts', `${C.life / 20} s`]);
  return L;
}
