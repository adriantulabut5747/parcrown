# Puts finished art into assets/: python3 tools/pack.py [units] [fx] [ui] [cards]
import sys, os, glob, shutil; from PIL import Image; import numpy as np
from concurrent.futures import ThreadPoolExecutor as T
R = os.path.dirname(os.path.abspath(__file__)) + '/..'; A = R + '/assets/'; W = R + '/work/'; what = sys.argv[1:] or ['units', 'fx', 'gas', 'ui', 'cards']
def unit(b):
    n = os.path.basename(b)[:-4]; shutil.copy(b, A + 'u/' + n + '.bin'); c = Image.open(W + f'units/{n}.webp').convert('RGB'); d = Image.open(W + f'units/{n}_d.webp').convert('RGB'); c.save(A + f'u/{n}.webp', quality=82, method=6)
    big = c.size[0] > 512; d.save(A + f'u/{n}_d.webp', quality=62 if big else 70, method=6)
def ui(p): n = os.path.basename(p)[:-4]; n.startswith(('frame', 'back')) or Image.open(p).save(A + f'ui/{n}.webp', quality=84, alpha_quality=90, method=6)
def card(p):  # a finished card with its frame: one for the hand and lists, a large one, and a spent grey one for when there is not enough Ink
    n = os.path.basename(p)[:-4]; im = Image.open(p).convert('RGBA'); im.save(A + f'k/{n}.webp', quality=82, alpha_quality=88, method=6); a = np.asarray(im, np.float32); a = np.concatenate([a[..., :3] * a[..., 3:] / 255, a[..., 3:]], -1); q = Image.merge('RGBA', [Image.fromarray(a[..., j]).resize((304, 408), Image.LANCZOS).convert('L') for j in range(4)]); z = np.asarray(q, np.float32); al = z[..., 3:]; c = np.clip(z[..., :3] * 255 / np.maximum(al, 1), 0, 255); sv = lambda c, o, w, h, k: Image.fromarray(np.concatenate([np.clip(c, 0, 255), al], -1).astype('u1')).resize((w, h), Image.LANCZOS).save(A + f'k/{n}{o}.webp', quality=k, alpha_quality=80, method=6); sv(c, '_s', 304, 408, 80); g = (c * [.3, .59, .11]).sum(-1, keepdims=True); sv((g * .86 + c * .14) * [.40, .43, .50], '_d', 228, 306, 62)
def scene(p): n = os.path.basename(p)[:-4]; Image.open(p).convert('RGB').save(A + f'k/{n}_p.webp', quality=80, method=6)  # the wide painting behind the figure on its own page
BIG = {'vsred': ('vs_red', 720, 86), 'vsblue': ('vs_blue', 720, 86), 'key': ('key', 760, 80), 'keyw': ('hero', 1920, 78), 'win': ('win', 760, 84), 'loss': ('loss', 760, 84)}  # the wide paintings, not cards
def big(n): o, w, q = BIG[n]; im = Image.open(W + f'cards/done/{n}.png').convert('RGB'); im.resize((w, round(im.size[1] * w / im.size[0])), Image.LANCZOS).save(A + f'ui/{o}.webp', quality=q, method=6)
if 'cards' in what: os.makedirs(A + 'k', exist_ok=True); list(T(4).map(card, glob.glob(W + 'cards/hero/*.png'))); list(T(4).map(scene, [p for p in glob.glob(W + 'cards/done/*.png') if os.path.basename(p)[:-4] not in BIG and '_p' not in p]))
if 'cards' in what or 'big' in what: [big(n) for n in BIG if os.path.exists(W + f'cards/done/{n}.png')]
if 'units' in what: list(T(4).map(unit, [b for b in glob.glob(W + 'units/*.bin') if '_hi' not in b]))
if 'fx' in what:
    for n, q in (('fx', 86), ('water', 90)): a = np.array(Image.open(W + f'fx/{n}.png').convert('RGBA')); Image.fromarray(np.concatenate([a[..., :3], np.repeat(a[..., 3:], 3, -1)], 1)).save(A + f'fx/{n}.webp', quality=q, method=6)
if 'gas' in what:  # the simulated smoke, dust, fire and spray: 7 kinds x 16 frames. Three grey pictures under each other: light, heat, thickness
    P = np.zeros((3, 7 * 128, 16 * 128), np.float32)
    for r, n in enumerate(['dust', 'fall', 'boom', 'puff', 'streak', 'spray', 'fire']):
        a = np.load(W + f'sim/{n}.npy')
        for i in range(16):
            t = i * 24 / 16 if n == 'fire' else i * 21 / 15; j = int(t); k = t - j; f = a[j] * (1 - k) + a[(j + 1) % 24] * k; al = np.clip(f[..., 2], 0, 1); li = np.clip(f[..., 0] / np.maximum(al, 1e-3) / 1.24, 0, 1) ** (1 / 2.2) * al
            for q, v in enumerate((li, np.clip(f[..., 1] * 1.25, 0, 1) ** .75, al)): P[q, r * 128:r * 128 + 128, i * 128:i * 128 + 128] = v
    Image.fromarray((P.reshape(-1, 2048) * 255 + .5).astype('u1')).convert('RGB').save(A + 'fx/gas.webp', quality=74, method=6)
if 'ui' in what: list(T(4).map(ui, [p for p in glob.glob(W + 'ui/*.png') if '_look' not in p]))
for d in sorted(os.listdir(A)):
    f = glob.glob(A + d + '/*'); print(d, len(f), sum(map(os.path.getsize, f)) // 1024, 'KB')
