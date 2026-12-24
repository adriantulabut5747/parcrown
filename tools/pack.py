# Puts finished art into assets/: python3 tools/pack.py [units] [fx] [ui] [cards]
import sys, os, glob, shutil; from PIL import Image; import numpy as np
from concurrent.futures import ThreadPoolExecutor as T
R = os.path.dirname(os.path.abspath(__file__)) + '/..'; A = R + '/assets/'; W = R + '/work/'; what = sys.argv[1:] or ['units', 'fx', 'ui', 'cards']
def unit(b):
    n = os.path.basename(b)[:-4]; shutil.copy(b, A + 'u/' + n + '.bin'); c = Image.open(W + f'units/{n}.webp').convert('RGB'); d = Image.open(W + f'units/{n}_d.webp').convert('RGB'); c.save(A + f'u/{n}.webp', quality=82, method=6)
    big = c.size[0] > 512; d.save(A + f'u/{n}_d.webp', quality=62 if big else 70, method=6)
SZ = {'frame0': 1, 'back': 1}
def ui(p):
    n = os.path.basename(p)[:-4]; im = Image.open(p); im.save(A + f'ui/{n}.webp', quality=84, alpha_quality=90, method=6)
    if n.startswith('frame') or n == 'back': im.resize((264, 330), Image.LANCZOS).save(A + f'ui/{n}_s.webp', quality=82, alpha_quality=88, method=6)
def card(p):  # the painting, and a small one for the hand and lists
    n = os.path.basename(p)[:-4]; im = Image.open(p).convert('RGB'); im.save(A + f'c/{n}.webp', quality=80, method=6); im.resize((208, 260), Image.LANCZOS).save(A + f'c/{n}_s.webp', quality=78, method=6)
if 'cards' in what: os.makedirs(A + 'c', exist_ok=True); list(T(4).map(card, glob.glob(W + 'cards/done/*.png')))
if 'units' in what: list(T(4).map(unit, glob.glob(W + 'units/*.bin')))
if 'fx' in what:
    for n, q in (('fx', 86), ('water', 90)): a = np.array(Image.open(W + f'fx/{n}.png').convert('RGBA')); Image.fromarray(np.concatenate([a[..., :3], np.repeat(a[..., 3:], 3, -1)], 1)).save(A + f'fx/{n}.webp', quality=q, method=6)
if 'ui' in what: list(T(4).map(ui, [p for p in glob.glob(W + 'ui/*.png') if '_look' not in p]))
for d in sorted(os.listdir(A)):
    f = glob.glob(A + d + '/*'); print(d, len(f), sum(map(os.path.getsize, f)) // 1024, 'KB')
