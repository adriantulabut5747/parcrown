// What the player has earned, kept on the phone. Nothing here can be bought.
import { IDS, CARDS, START_DECK, MAX_LEVEL } from '../cards.js';
const KEY = 'parcrown-1';
// Copies needed to go up from a level, by how rare the card is.
const NEED = [2, 4, 8, 14, 22, 34, 50, 72, 100], EASE = [1, 0.8, 0.55, 0.35];
export const need = (c, lv) => (lv >= MAX_LEVEL ? 0 : Math.max(1, Math.round(NEED[lv - 1] * EASE[CARDS[c].rare])));
// Arenas open with trophies, and each one adds cards to what chests can hold.
export const PLACES = [
  { id: 'rootwater', name: 'Rootwater', at: 0, cards: ['moss', 'monkeys', 'hounds', 'sergeant', 'trapper', 'goat', 'boulder', 'watch', 'swifts', 'fox', 'trap', 'shields'] },
  { id: 'larchfall', name: 'Larchfall', at: 300, cards: ['parrot', 'croc', 'tortoise', 'net', 'furnace', 'fans'] },
  { id: 'lanternrow', name: 'Lantern Row', at: 800, cards: ['masked', 'kennel', 'cog', 'storm', 'shark', 'snapper'] },
];
export const placeOf = (t) => PLACES.reduce((a, p, i) => (t >= p.at ? i : a), 0);
export const openCards = (t) => PLACES.filter((p) => t >= p.at).flatMap((p) => p.cards);
export const homeOf = (c) => PLACES.findIndex((p) => p.cards.includes(c));
// Chests: how many cards, how many different ones, the least rare thing promised, and the odds of each rarity.
export const CHESTS = {
  oak: { name: 'Oak Chest', n: 8, kinds: 2, odds: [70, 25, 5, 0] },
  bronze: { name: 'Bronze Chest', n: 18, kinds: 3, sure: 1, odds: [52, 34, 12, 2] },
  gold: { name: 'Gold Chest', n: 36, kinds: 4, sure: 2, odds: [40, 36, 19, 5] },
  crown: { name: 'Crown Chest', n: 24, kinds: 4, sure: 1, odds: [46, 34, 16, 4] },
};
const ROUND = ['oak', 'bronze', 'oak', 'oak', 'bronze', 'oak', 'gold', 'oak', 'bronze', 'oak']; // the order wins hand them out
const fresh = () => ({ v: 1, name: '', trophies: 0, best: 0, cards: Object.fromEntries(START_DECK.map((c) => [c, { lv: 1, n: 0 }])), deck: START_DECK.slice(), chests: [], won: 0, played: 0, streak: 0, crowns: 0, round: 0, taught: false, seenPlace: 0, news: [], set: { music: 0.7, sfx: 0.9, vib: true, quality: 'auto' } });
export const save = load();
function load() {
  let s = fresh();
  try { const q = JSON.parse(localStorage.getItem(KEY) || 'null'); if (q && q.v === 1) s = { ...s, ...q, set: { ...s.set, ...q.set } }; } catch { /* a phone that keeps nothing still plays */ }
  for (const c of Object.keys(s.cards)) if (!CARDS[c]) delete s.cards[c];
  for (const c of START_DECK) if (!s.cards[c]) s.cards[c] = { lv: 1, n: 0 };
  s.deck = [...new Set(s.deck)].filter((c) => s.cards[c]); for (const c of START_DECK) if (s.deck.length < 8 && !s.deck.includes(c)) s.deck.push(c); s.deck.length = 8;
  return s;
}
let t = 0;
export function keep() { clearTimeout(t); t = setTimeout(write, 60); }
export function write() { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch { /* full or private */ } }
export function wipe() { for (const k of Object.keys(save)) delete save[k]; Object.assign(save, fresh()); write(); }
export const owned = (c) => save.cards[c];
export const canRaise = (c) => { const o = save.cards[c]; return !!o && o.lv < MAX_LEVEL && o.n >= need(c, o.lv); };
export function raise(c) { if (!canRaise(c)) return false; const o = save.cards[c]; o.n -= need(c, o.lv); o.lv++; keep(); return true; }
export const kingLevel = () => { const l = Object.values(save.cards).map((o) => o.lv).sort((a, b) => b - a).slice(0, 8); return Math.max(1, Math.round(l.reduce((a, b) => a + b, 0) / 8)); };
export const levelsOf = (deck) => Object.fromEntries(deck.map((c) => [c, save.cards[c]?.lv || 1]));

// What one chest holds. A card not owned yet is a little more likely, so the album fills.
export function openChest(kind, rnd = Math.random) {
  const K = CHESTS[kind], pool = openCards(save.trophies > save.best ? save.trophies : save.best), out = []; let left = K.n;
  const by = (r) => pool.filter((c) => CARDS[c].rare === r && !out.some((o) => o.c === c));
  for (let i = 0; i < K.kinds; i++) {
    let r = 0, k = rnd() * 100; for (let j = 0; j < 4; j++) { k -= K.odds[j]; if (k <= 0) { r = j; break; } }
    if (i === K.kinds - 1 && K.sure && !out.some((o) => CARDS[o.c].rare >= K.sure)) r = Math.max(r, K.sure);
    let L = by(r); for (let d = 1; !L.length && d < 4; d++) L = by(r - d).length ? by(r - d) : by(r + d); if (!L.length) break;
    const w = L.map((c) => (save.cards[c] ? 1 : 2.4)); let q = rnd() * w.reduce((a, b) => a + b, 0), c = L[0]; for (let j = 0; j < L.length; j++) { q -= w[j]; if (q <= 0) { c = L[j]; break; } }
    const last = i === K.kinds - 1, share = last ? left : Math.max(1, Math.round(left * (0.3 + rnd() * 0.25))), n = Math.max(1, Math.round((last ? Math.max(1, share) : share) * [1, 0.7, 0.4, 0.2][CARDS[c].rare])); left = Math.max(1, left - share); out.push({ c, n, fresh: !save.cards[c] });
  }
  out.sort((a, b) => CARDS[a.c].rare - CARDS[b.c].rare || a.n - b.n);
  for (const o of out) { const q = save.cards[o.c]; if (q) { o.from = q.n; o.lv = q.lv; q.n += o.n; } else { save.cards[o.c] = { lv: 1, n: o.n - 1 }; o.from = 0; o.lv = 1; save.news.push(o.c); } }
  keep(); return out;
}
// After a ranked battle. Returns what changed so the results can show it.
export function settle({ won, draw, crowns }) {
  const before = save.trophies, was = placeOf(save.best); save.played++; let d = 0;
  if (won) { save.won++; save.streak++; d = 28 + Math.min(12, (save.streak - 1) * 3) + crowns; } else if (!draw) { save.streak = 0; d = -Math.min(18 + placeOf(before) * 4, before - PLACES[placeOf(before)].at); }
  save.trophies = Math.max(0, before + d); save.best = Math.max(save.best, save.trophies); const got = [];
  if (won) { got.push(ROUND[save.round % ROUND.length]); save.round++; }
  save.crowns += crowns; if (save.crowns >= 10) { save.crowns -= 10; got.push('crown'); }
  save.chests.push(...got); keep(); const now = placeOf(save.best);
  return { before, after: save.trophies, d: save.trophies - before, got, place: now > was ? now : -1 };
}
