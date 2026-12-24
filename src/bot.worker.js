// The rival thinks here, on its own thread, so its thinking never holds up a picture. It keeps its own copy of the battle, fed the same cards at the same ticks.
import { Bot } from './bot.js'; import { createBattle, step } from './sim.js';
let S = null, bots = [], wait = 0;
onmessage = ({ data: m }) => {
  if (m.init) { const o = m.init; S = createBattle(o.battle); const M = new Map(o.past || []); while (S.tick < (o.tick || 0) && !S.over) step(S, M.get(S.tick) || []); bots = o.bots.map((b) => new Bot(b.level, b.team, b.seed)); return; }
  for (const [t, c] of m.t) { if (S.tick !== t) return postMessage({ lost: 1 }); for (const q of c) if (q.t === bots[0]?.team) wait = 0; step(S, c); } if (S.over || wait-- > 0) return; // a play is on its way back: nothing else until it lands
  for (const b of bots) { const c = b.tick(S, 90); if (c) { wait = 12; postMessage({ c: [c].flat() }); } }
};
