# Parcrown progress (read this first in a fresh session)
Brief: g10's message of Dec 24, 6:25 AM Manila (the project chat). No questions while they sleep; pick, note, go on. Every push must load and play.

## How it is built
- `src/` game code, bundled by `node build.mjs` into `assets/`; `index.html` at the root is what Pages serves.
- `src/cards.js` numbers and text of the 24 cards. `src/sim.js` the battle, deterministic (only + - * / sqrt), 20 ticks a second. `src/bot.js` bots that look ahead by copying the battle.
- `tools/simtest.mjs`, `tools/balance.sh` bots against bots: ends, both copies agree, win share per card.
- `tools/art/` Python: my own signed distance models baked to mesh + textures (`sdf.py`, one file per family), Blender (pip bpy) for arenas and card art. `work/` is scratch, not committed.
- Tests of the 3D run in Node with the `gl` package (no browser here has WebGL). Taps, screens and online are tested in the cloud browser on the live page, where the 3D is off.

## Decisions
- Field 18 x 32 tiles, river 15 to 17, bridges at x 3.5 and 14.5. Side towers 1800 hp, King Henry 2850. Ink 1 per 2.8 s, double in the last minute, 2 min overtime, triple in its last minute, then the weakest tower decides.
- Arena is path traced in Blender from the game camera and projected onto real geometry, so it looks rich and costs little on a phone. Units, water, wind, light and debris are live 3D on top.
- Own side blue, other side red. Own side is always at the bottom.

## Done / next
See the end of this file.

### Done
- Rules, 24 cards, bots (tests pass), all unit models with moves (`tools/moves.mjs` draws a sheet), towers in three states, live battle view (`src/gfx/view.js`, stills with `tools/battle.mjs`).
- Card pictures: `tools/art/posed.mjs` poses the figures, `tools/art/cards.py` paints them in Blender.
### Next
- Compose the first arena at full size (`tools/art/bake.sh`, then `compose.py`), HUD and screens, sound, online, arenas 2 and 3, then rate and fix.
- The arena render needs about 10 GB of memory. Never run it together with another render.
