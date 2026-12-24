# Parcrown progress (read this first in a fresh session)
Brief: g10's message of Dec 24, 6:25 AM Manila (the project chat). No questions while they sleep; pick, note, go on. Every push must load and play.

## How it is built
- `src/` game code, bundled by `node build.mjs` into `assets/`; `index.html` at the root is what Pages serves. `node build.mjs --dev` makes a trial copy in `dev/`. Commit both.
- `src/cards.js` numbers and text of the 24 cards. `src/sim.js` the battle, deterministic (only + - * / sqrt), 20 ticks a second. `src/bot.js` bots that look ahead by copying the battle.
- `src/gfx/` the 3D (three.js, WebGL2): model, anim (moves), ground (arena picture + height), view (battle), fx, stage (home and card pages). `src/app/` screens, battle HUD, lesson (`tutor.js`), online (`net.js`), save, sound, `flat.js` (plain 2D view when a phone has no WebGL2).
- Online: Supabase Realtime broadcast on `parcrown-CODE`, lockstep, both phones run the same battle. Drop, reload, rematch handled. `tools/nettest.mjs` (offline tests), `tools/liveplayer.mjs` (a second player from Node).
- `tools/simtest.mjs`, `tools/balance.sh` bots against bots: ends, both copies agree, win share per card.
- `tools/art/` Python: my own signed distance models baked to mesh + textures (`sdf.py`, one file per family), Blender (pip bpy) for arenas and card art. `tools/audio/` writes every sound and the music. `work/` is scratch, not committed.
- Stills of 3D run in Node (`tools/battle.mjs`, `stagelook.mjs`, `moves.mjs`): no browser here has WebGL. Taps, screens and online are tested in the cloud browser on the live page (`?play&dev`), where the plain view shows.

## Decisions
- Field 18 x 32 tiles, river 15 to 17, bridges at x 3.5 and 14.5. Side towers 1800 hp, King Henry 2850. Ink 1 per 2.8 s, double in the last minute, 2 min overtime, triple in its last minute, then the weakest tower decides.
- Arena is path traced in Blender from the game camera and laid over a height map, so it looks rich and costs little on a phone. Units, water, wind, light and debris are live 3D on top.
- Own side blue, other side red. Own side is always at the bottom.
- Arenas by trophies: Rootwater 0, Larchfall 300, Lantern Row 800. Bots: Cadet, Captain, Marshal. Friend matches: all levels 5.
- Tilt, camera and light directions must match between `src/gfx/place.js` / LOOKS and `tools/art/scene`.

## Rendering an arena
`sh tools/art/bake.sh NAME 32` (all cores, about 15 min; nothing else heavy beside it), `python3 tools/art/compose.py NAME`, `python3 tools/art/boxes.py NAME`. Backdrops for home: `python3 tools/art/arena.py NAME hero 1 64`.
Card paintings: `TEX=1 node tools/art/posed.mjs names`, `sh tools/art/cardsall.sh "a;b" 36 1`, `python3 tools/pack.py cards|big`.

## Poses and paintings, learned the hard way
- `HUMAN` in `src/gfx/anim.js`: arms, fore and wrist in A and B are absolute angles, spine and head are added. A weapon points along +y of its wrist at rest. Check any change from the side (`moves.mjs` with YAW=1.57), because a wrong wrist only shows there.
- In a painting, `aim: { wR: [[tip],[face]] }` in `cardspec.mjs` turns a hand so the weapon points where you say, in world directions. `cards.py` 10 samples at 0.5 is a fair preview.
- Feathers go through `quill`, thin plates need a thin baking axis, or the texture shows ladder holes.
- Effects that touch the ground need `bias` raised, or the ground cuts them in a straight line.
- Fields stay calm and low in contrast; troops carry the colour ("they should be visible, background should be silent").

## Hair in the paintings
`tools/art/coat.py` grows real hair (and moss) on the posed figures in card and group pictures, wherever the model is painted with `fur` or `moss`; it follows the painted flow and colour. `HAIR=0` turns it off. After a model changes: `TEX=1 node tools/art/posed.mjs names`, then `sh tools/art/cardsall.sh "a,b;c" 36 1`, then `python3 tools/pack.py cards` (or `big`).

## Trying things
- Trial copy: `/parcrown/dev/?play&dev&auto&give=350&v=N` (`&room=CODE`, `&fresh`). In a battle there: key `w` leaves the enemy towers at 40 hp, `l` yours, `d` jumps to the last second. That gives win, loss and draw screens in a few seconds.
- Plain view with no 3D: `?flat`. Phones that fail a shader fall into it by themselves.

## More things learned (Dec 24)
- `HI=1` in front of a build makes `NAME_hi`, four times finer, used only by the card paintings (`posed.mjs` picks it up by itself, `pack.py` skips it). After changing a model rebuild both.
- `posed.mjs` keeps each model's texture once made: after changing a model paint its card with `TEX=1` in front.
- `build.py` drops triangles nobody can see; people keep the ones round the neck, or the chin shows a gap from a low camera. Shields are moved clear of the fist in `anim.js` (Actor).
- An arena picture is stitched from passes: whole, `TOP=0.70` (the top edge) and `PATCH=x0,x1,y0,y1` (any window, parts of the picture from the bottom left). `compose.py` blends them by the `patch` key in `NAME_grade.json`. One `arena.py` needs about 8 GB: never two at once, never beside `HI` builds.
- `sh tools/places.sh` cuts the arena pictures for the home page out of the real battle view. Run it after an arena changes.
- `dev/phone.html?s=20:9,16:9,21:9&q=play%26dev%26auto` shows three phone shapes side by side.
- Extra trial flags: `&give=N` trophies and cards, `&seen=0` shows the new-arena sheet again.
- Trial pages keep files by fingerprint; a page that was open during a push asks for files that are gone and reloads itself once (`again` in `main.js`).

## Second round (Dec 24, evening), after g10 played it on an Android phone
Their words: not smooth, cards bad looking, unclear (no squares when dropping), effects bad, movements bad, use outside movement and physics tools.
- `src/gfx/motion.js`: captured walks and runs (`clips.js`, made by `tools/motion/retarget.py`), spring bones, each joint chasing its pose, bodies thrown as one weight. All for the eye only; `sim.js` never sees it.
- `tools/motion/topple.py` (Blender, Bullet) makes the falling towers, `src/gfx/topple.js` plays them.
- `src/gfx/crowd.js`: one draw per kind of unit, bones in a small float picture. `tools/lod.mjs` writes `assets/u/lod.bin`, lighter triangle lists for the field and the shadows: run it after `pack.py units`.
- `src/gfx/tiles.js`: the squares. They open on `setPick(card)` and follow the finger with `setGhost`.
- `src/bot.worker.js`: the bot thinks on its own thread. Everything is drawn once before the first card.
- Cards: `tools/art/herocard.py` paints one big character for each, packed to `assets/k/` (`_s` hand, `_d` spent, `_p` wide picture on the card page).
- Look at movement in rows of frames, never in one still (`tools/battle.mjs` with several times).
- What came from outside, with licences: `credits.txt`, linked from Settings.
- Settings has "Show frame rate": ask for a picture of it when a phone feels slow.

## State
Second round done and live, Dec 24, late evening Manila. Next: g10's findings on a phone (frame rate first), sound by ear, balance from real matches.
First round:
Finished for a first night (Dec 24, 2:10 PM Manila). Done: rules, 24 cards with models, moves, skills, sounds and paintings; three arenas; all screens; first lesson; bots; online; music; win, loss and draw. Scores and what holds each part back are in RATING.md.
What to do next, in order: play it on a real phone and fix what that shows (speed, sound, touch); listen to every sound and the music; balance from matches between people; feathers with more relief on the match models (Swiftlets, Parrot). Coats lie in locks (`clump` and `lock` in `mats.py` `fur`, on for Fox, Hounds and Monkeys, off for the Goat, where it looked dirty).
Not testable where it was built: a real phone, WebGL in a real browser (only a headless renderer with the same code), hearing the sound.
