// Bots play each other: does every match end, do both copies agree, how strong is each card. node tools/simtest.mjs [matches] [level]
import { createBattle, step, hash, clone, T_OVER } from '../src/sim.js';
import { Bot } from '../src/bot.js';
import { CARDS, IDS } from '../src/cards.js';
const N = +(process.argv[2] ?? 12), LVL = +(process.argv[3] ?? 1), LV2 = +(process.argv[4] ?? LVL), S0 = +(process.argv[5] ?? 1);
let seed = S0 * 100003; const R = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
const win = {}, seen = {}, plays = {}; for (const c of IDS) win[c] = seen[c] = plays[c] = 0;
const deck = () => { const p = IDS.slice(), d = []; const b = p.filter((c) => CARDS[c].type === 'building'), s = p.filter((c) => CARDS[c].type === 'spell'), t = p.filter((c) => CARDS[c].type === 'troop'); const take = (l, n) => { for (let i = 0; i < n; i++) d.push(l.splice(Math.floor(R() * l.length), 1)[0]); }; take(b, R() < 0.6 ? 1 : 0); take(s, 2); take(t, 8 - d.length); return d; };
let t0 = Date.now(), ticks = 0, w = [0, 0, 0], why = {}, crowns = 0, len = 0;
for (let m = 0; m < N; m++) {
  const decks = [deck(), deck()], sd = Math.floor(R() * 1e9);
  const S = createBattle({ seed: sd, decks }), log = [];
  const bots = [new Bot(LVL, 0, sd + 1), new Bot(LV2, 1, sd + 2)];
  while (!S.over && S.tick < T_OVER + 5) { const cmds = []; for (const b of bots) { const c = b.tick(S, 400); if (c) cmds.push(c); } if (cmds.length) log.push([S.tick, cmds]); for (const c of cmds) { const k = S.hands[c.t][c.s]; plays[k]++; } step(S, cmds); ticks++; for (const e of S.es) if (!(e.x >= 0 && e.y >= 0 && e.hp <= e.max + 1)) throw new Error('bad ' + JSON.stringify(e)); }
  if (!S.over) throw new Error('no end');
  // The same inputs again must give the same world.
  const Z = createBattle({ seed: sd, decks }); let i = 0;
  while (Z.tick < S.tick) { const c = i < log.length && log[i][0] === Z.tick ? log[i++][1] : null; step(Z, c); }
  if (hash(Z) !== hash(S)) throw new Error('two copies differ');
  w[S.winner]++; why[S.why] = (why[S.why] || 0) + 1; crowns += S.crowns[0] + S.crowns[1]; len += S.tick;
  for (const t of [0, 1]) for (const c of decks[t]) { seen[c]++; if (S.winner === t) win[c]++; else if (S.winner === 2) win[c] += 0.5; }
}
if (process.argv[6] === 'json') console.log('@' + JSON.stringify({ win, seen, plays, w, why, crowns, len, N }));
else { console.log(`${N} matches, ${Date.now() - t0} ms, wins ${w}, ends`, why, `crowns ${(crowns / N).toFixed(2)}, length ${(len / N / 20).toFixed(0)} s`);
console.log(IDS.map((c) => `${c} ${seen[c] ? Math.round(100 * win[c] / seen[c]) : '-'}% of ${seen[c]}, ${(plays[c] / Math.max(1, seen[c])).toFixed(1)} plays`).join('\n')); }
