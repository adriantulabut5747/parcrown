# A quick look at a rough bake: python3 peek.py NAME folder out.png [ex sat con]
import sys, os, json; sys.path.insert(0, __file__.rsplit('/', 1)[0]); import numpy as np, tone; from PIL import Image
n, f, o = sys.argv[1:4]; G = dict(ex=1.0, sat=1.02, con=1.0); g = f'tools/art/{n}_grade.json'; os.path.exists(g) and G.update(json.load(open(g))); a = [float(x) for x in sys.argv[4:]]; G.update(dict(zip(('ex', 'sat', 'con'), a)))
c = tone.rgb(f'{f}/{n}_hero.exr') if 'hero' in o else tone.rgb(f'{f}/{n}_sun0.exr') + tone.rgb(f'{f}/{n}_sky0.exr'); c = tone.curve(c, G['ex'], G['sat'], G['con']); Image.fromarray((np.clip(c, 0, 1) * 255 + .5).astype(np.uint8)).save(o); print(c.shape, c.mean((0, 1)), c[c.shape[0] // 4:c.shape[0] * 3 // 4].mean((0, 1)))
