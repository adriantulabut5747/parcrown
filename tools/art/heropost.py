# Finishes the home scenes: paints the sky behind the rendered place, lets its light spill in, and grades. python3 heropost.py NAME [folder] [out]
import sys, os, json; sys.path.insert(0, __file__.rsplit('/', 1)[0]); import numpy as np, tone, OpenEXR; from PIL import Image; from scipy.ndimage import gaussian_filter as gf; from noise import fbm, ridge, noise
N = sys.argv[1]; F = sys.argv[2] if len(sys.argv) > 2 else 'work/arena'; O = sys.argv[3] if len(sys.argv) > 3 else f'assets/ui/hero_{N}.webp'
ch = OpenEXR.File(f'{F}/{N}_hero.exr').channels(); p = ch['RGBA'].pixels.astype(np.float32); I, a = p[..., :3], np.clip(p[..., 3:], 0, 1); H, W = a.shape[:2]; k = W / 860
lin = lambda h: (lambda c: np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4))(np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], np.float32) / 255); ss = lambda a_, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a_) / (b - a_), 0, 1))
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); u, v = xx / W, 1 - yy / H; Q = lambda sx, sy, o=0: np.stack([u.ravel() * sx + o, v.ravel() * sy, 0 * u.ravel() + o * .37], 1).astype(np.float32); f = lambda *A, oc=5, s=1: fbm(Q(*A), 1.0, oc, s).reshape(H, W)
C = dict(rootwater=dict(top='#5f9fd8', mid='#a9d0e6', low='#f4e9c8', cl='#fff8ea', cs='#8fb0cc', cov=.06, sun=(-.05, .97), sc='#fff0c0', sk=.8, hills=[('#9dbfae', .575, .06), ('#7da583', .545, .05)]),
         larchfall=dict(top='#6f8cc0', mid='#d9b9a6', low='#ffd9a0', cl='#ffe6c4', cs='#a08aa4', cov=.05, sun=(.10, .80), sc='#ffc070', sk=1.1, hills=[('#b9a5b4', .66, .17), ('#a08478', .59, .07)]),
         lanternrow=dict(top='#0d1a38', mid='#274670', low='#7a7f98', cl='#8fa6cc', cs='#1f3156', cov=.03, moon=(.24, .885, .030), hills=[('#31486c', .60, .05)], stars=1))[N]
t = np.clip((v - .5) / .5, 0, 1)[..., None]; S = lin(C['low']) * (1 - ss(0, .34, t)) + lin(C['mid']) * ss(0, .34, t) * (1 - ss(.3, 1, t)) + lin(C['top']) * ss(.3, 1, t); r = np.random.default_rng(5)
if C.get('stars'):
    m = np.zeros((H, W), np.float32); n = 300; m[r.integers(0, int(H * .5), n), r.integers(0, W, n)] = r.random(n) ** 5 * 9 + .5; S += (gf(m, .7 * k) * 2.2 + gf(m, 2.2 * k) * .5)[..., None] * np.array([.8, .9, 1.1]) * ss(.12, .5, t)
# clouds: heaped shapes, lit from the light's side, darker underneath
w1, w2 = f(2.2, 5, 3), f(2.2, 5, 9); P = lambda o: fbm(np.stack([(u * 2.1 + w1 * .22 + o[0]).ravel(), ((v - .5) * 7.6 * (1.15 - .25 * v) + w2 * .30 + o[1]).ravel(), 0 * u.ravel() + 4.2], 1).astype(np.float32), 1.0, 6, 21).reshape(H, W)
L = C.get('sun', C.get('moon', (.5, .9)))[:2]; dx, dy = L[0] - .5, .55; d0 = P((0, 0)); d1 = P((.06 * np.sign(dx), .10)); band = ss(.50, .62, v) * (1 - .55 * ss(.8, 1, v)); den = ss(-C['cov'], .26, d0 - .10 + .12 * band) * band; lit = np.clip(.52 + (d0 - d1) * 2.6 + .25 * (1 - den), 0, 1)[..., None]
cl = lin(C['cs']) * (1 - lit) + lin(C['cl']) * lit * 1.12; al = (den * .92)[..., None]; asp = H / W; dl = np.hypot(u - L[0], (v - L[1]) * asp)
if 'moon' in C:
    m = C['moon'][2]; disc = ss(m + .0022, m - .0022, dl); tex = 1 + .16 * f(40, 86, 2, oc=4); S = S * (1 - disc[..., None]) + np.array([1.5, 1.42, 1.2]) * (disc * tex)[..., None]; glow = np.exp(-(dl / .11) ** 1.2) * .5 + np.exp(-(dl / .32) ** 1.4) * .22; cl += (np.exp(-(dl / .24) ** 1.6) * .5)[..., None] * np.array([.75, .82, 1.]); S += glow[..., None] * np.array([.34, .44, .66])
else: S += ((np.exp(-(dl / .16) ** 1.3) * .8 + np.exp(-(dl / .55) ** 1.5) * .35) * C['sk'])[..., None] * lin(C['sc'])
S = S * (1 - al) + cl * al
for i, (c, h, amp) in enumerate(C['hills']):  # far hills, each paler than the one before
    pr = ridge(np.stack([np.arange(W) / W * (2.6 + i) + 7 * i, np.zeros(W), np.full(W, .3 + i)], 1).astype(np.float32), 1.0, 6, 31 + i); pr = h + amp * (pr - np.median(pr)) + .012 * noise(np.stack([np.arange(W) / W * 60, np.zeros(W), np.zeros(W)], 1).astype(np.float32), 1.0, 4) * (N != 'larchfall' or i)
    m = ss(-.0012, .0012, pr[None] - v)[..., None]; fade = ss(h - .10, h + amp * .6, v)[..., None]; sh = f(9, 26, 11 + i); g = lin(c) * (1 + .22 * sh[..., None]) * (.82 + .25 * fade) + lin(C['low']) * (1 - fade) * .35
    if N == 'larchfall' and i == 0: sn = ss(-.02, .10, v - (h + amp * .02) + .05 * f(14, 34, 5))[..., None]; g = g * (1 - sn) + (lin('#e9dcdc') * (.72 + .5 * np.clip(f(7, 20, 8)[..., None] + .3, 0, 1))) * sn
    S = S * (1 - m) + g * m
G = dict(ex=1.0, sat=1.02, con=1.0); g = f'tools/art/{N}_grade.json'; os.path.exists(g) and G.update({q: w for q, w in json.load(open(g)).items() if q in G}); I = tone.curve(I / np.maximum(a, 1e-3), G['ex'], G['sat'], G['con']); toS = lambda x: np.where(x <= .0031308, x * 12.92, 1.055 * np.maximum(x, 1e-6) ** (1 / 2.4) - .055); sk = toS(np.clip(S, 0, None)); sk = 1 - np.exp(-np.clip(sk, 0, None) * 1.0) * (1 - 0) if False else np.minimum(sk, 1.15)
c = I * a + sk * (1 - a); spill = gf(sk * (1 - a), (34 * k, 34 * k, 0)); c = 1 - (1 - np.clip(c, 0, 1)) * (1 - np.clip(spill, 0, 1) * .30 * a); hz = ss(.40, .52, v) * (1 - ss(.55, .70, v)); c = c * (1 - .16 * hz[..., None] * a) + toS(lin(C['low'])) * .16 * hz[..., None] * a
if 'sun' in C:  # light through the leaves: the bright sky drawn out from the sun, stopped by what stands in the way
    s0 = np.clip(1 - a[..., 0], 0, 1) * np.exp(-(dl / .42) ** 1.6); q = 4; sm = np.asarray(Image.fromarray(s0).resize((W // q, H // q), Image.BOX)); h_, w_ = sm.shape; yy2, xx2 = np.mgrid[0:h_, 0:w_].astype(np.float32); cx, cy = L[0] * w_, (1 - L[1]) * h_; ac = np.zeros_like(sm); T_ = 60
    for i in range(T_): z = 1 - i / T_ * .82; ac += sm[np.clip(cy + (yy2 - cy) * z, 0, h_ - 1).astype(int), np.clip(cx + (xx2 - cx) * z, 0, w_ - 1).astype(int)] * (1 - i / T_)
    ry_ = np.asarray(Image.fromarray(gf(ac / T_ * 2, 1.2)).resize((W, H), Image.BICUBIC))[..., None]; c = 1 - (1 - np.clip(c, 0, 1)) * (1 - np.clip(ry_ * toS(lin(C['sc'])) * C.get('ray', .55), 0, .8) * (.35 + .65 * a))
hot = np.clip(c - .82, 0, 1) * a; c = c + gf(hot, (14 * k, 14 * k, 0)) * 1.1 + gf(hot, (48 * k, 48 * k, 0)) * .9; c = np.clip(c, 0, 1); c = c * (1 - .20 * ss(.55, 1.05, np.hypot((u - .5) * 1.25, (v - .52) * 1.15))[..., None])
if N == 'lanternrow':  # snow in the air, near flakes soft and large
    for n, z in ((520, .9), (150, 1.8), (26, 5.0)): m = np.zeros((H, W), np.float32); m[r.integers(0, H, n), r.integers(0, W, n)] = .5 + r.random(n) * .5; m = gf(m, z * k); m /= m.max(); c = c + (1 - c) * (m * (.75 if z < 4 else .30))[..., None]
im = Image.fromarray((np.clip(c, 0, 1) * 255 + .5).astype('u1')); im.save(O, quality=82, method=6) if O.endswith('webp') else im.save(O); print(O, im.size, os.path.getsize(O) // 1024, 'KB')
if O.endswith('webp') and 0: b = im.crop((0, int(H * .10), W, int(H * .10) + int(W * .78))).resize((640, 500), Image.LANCZOS); b.save(f'assets/ui/place_{N}.webp', quality=84, method=6)
