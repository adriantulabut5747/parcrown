# Rough hero views side by side: python3 heropeek.py out.png NAME...
import sys, os, json, glob; sys.path.insert(0, __file__.rsplit('/', 1)[0]); import numpy as np, tone, OpenEXR; from PIL import Image
R = []
for n in sys.argv[2:]:
    g = dict(ex=1.0, sat=1.02, con=1.0); g.update(json.load(open(f'tools/art/{n}_grade.json')) if os.path.exists(f'tools/art/{n}_grade.json') else {}); r = []
    for f in sorted(glob.glob(f'work/prev/{n}_hero[0-9].exr')): c = tone.curve(tone.rgb(f), g['ex'], g['sat'], g['con']); r.append((np.clip(c, 0, 1) * 255).astype('u1'))
    R.append(np.concatenate(r, 1))
Image.fromarray(np.concatenate(R, 0)).save(sys.argv[1])
