# Finishes the card pictures: haze, light, sprays and grade over the painted scene. python3 cardpost.py card,card [out dir]
import sys, os, json, math, numpy as np, OpenEXR; from PIL import Image; from scipy.ndimage import gaussian_filter as G, distance_transform_edt as DT, map_coordinates as MC, zoom, affine_transform
R = os.path.dirname(os.path.abspath(__file__)) + '/../../'; W, H = 512, 640
A = np.asarray(Image.open(R + 'work/fx/fx.png').convert('RGBA')).astype(np.float32) / 255; C = A.shape[0] // 8; J = json.load(open(R + 'work/cards/spec.json'))
lin = lambda h: np.array([(lambda c: c / 12.92 if c <= .04045 else ((c + .055) / 1.055) ** 2.4)(int(h[i:i + 2], 16) / 255) for i in (1, 3, 5)], np.float32)
ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
def load(c):
    f = OpenEXR.File(f'{R}work/cards/{c}.exr'); P = {p.name(): list(p.channels.values())[0].pixels for p in f.parts}; I = P['ViewLayer.Combined'][..., :3].astype(np.float32); z = P['ViewLayer.Depth'].astype(np.float32)
    m = P['ViewLayer.Mist'].astype(np.float32)
    if I.shape[0] != H: k = H / I.shape[0]; I = np.stack([zoom(I[..., i], k, order=1) for i in range(3)], -1); z = zoom(z, k, order=0); m = zoom(m, k, order=1)
    return np.nan_to_num(I), z, m.reshape(H, W)
def split(I, z, m):  # how much of each pixel is sky (from the averaged mist, since depth is one sample), the light of the things alone, the sky's own colour, and the things' own mist
    q = (z > 1e6).astype(np.float32); g = G(q, 2.2); thing, open_ = g < .02, g > .98
    if not open_.any() or not thing.any(): return I * (1 - q[..., None]), I, m, q
    near = lambda ok, a: (lambda i: a[i[0], i[1]])(DT(~ok, return_distances=False, return_indices=True))
    mo = np.where(thing, m, near(thing, m)); mo = np.minimum(mo, .96); Is = np.where(open_[..., None], I, near(open_, I)); k = np.clip((m - mo) / (1 - mo), 0, 1); k = np.where(open_, 1, np.where(thing, 0, k)).astype(np.float32)
    wide = ss(.45, .8, G(((k > .04) & (k < .96)).astype(np.float32), 2.5)); k = k * (1 - wide) + G(k, 1.5) * wide
    return np.maximum(I - Is * k[..., None], 0), Is, mo, k
class P:
    def __init__(s, I, z, foc): s.I, s.z, s.f = I, z, foc
    def spr(s, cell, x, y, size, rot=0, col=(1, 1, 1), a=1, add=0, blur=0, d=None, asp=1, h=1, shade=1, end=0, thin=1, soft=.14):  # x, y as parts of the picture; size in px at full height; d is depth, nearer things hide it
        n = int(size * 1.5 * max(1, asp, h)) + int(blur * 4) + 4; cx, cy = x * W, y * H; x0, x1, y0, y1 = max(0, int(cx - n)), min(W, int(cx + n)), max(0, int(cy - n)), min(H, int(cy + n))
        if x1 <= x0 or y1 <= y0: return
        Y, X = yy[y0:y1, x0:x1] - cy, xx[y0:y1, x0:x1] - cx; c, q = math.cos(rot), math.sin(rot); u = (X * c + Y * q) / (size * asp); v = (-X * q + Y * c) / (size * h); r, k = divmod(cell, 8); px, py = (u + .5) * C, (v + .5) * C * h; ok = (u > -.49) & (u < .49) & (v > -.49) & (v < .49); L = MC(A[..., 0], [r * C + py, k * C + px], order=1, mode='nearest') * ok; al = MC(A[..., 3], [r * C + py, k * C + px], order=1, mode='nearest') * ok
        if thin != 1: al = al ** thin
        if end: al = al * ss(0, end, .5 - np.abs(v)) * ss(0, end, .5 - np.abs(u))  # fades out before the edge of its cell
        if blur: al = G(al, blur); L = G(L * 1.0, blur) / np.maximum(G(ok.astype(np.float32), blur), 1e-3)
        if d is not None: al = al * ss(d + .02 - soft, d + .02, G(np.minimum(s.z[y0:y1, x0:x1], 60), 1.2) if soft > .5 else s.z[y0:y1, x0:x1])
        al = (al * a)[..., None]; cc = np.asarray(col, np.float32) * ((1 - shade) + shade * (L * 1.35))[..., None]; T = s.I[y0:y1, x0:x1]; T *= 1 - al * (1 - add); T += cc * al
def rnd(c): return np.random.default_rng(sum(map(ord, c)) * 13 + 5)
def paint(c):
    global W, H, yy, xx
    S = J[c]; W, H = S.get('size', (512, 640)); yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); I, z, mist = load(c); foc = json.load(open(f'{R}work/cards/{c}.cam.json'))['foc']; r = rnd(c); S['fx'] = S['fx'] if c in ('storm', 'watch', 'masked', 'fox', 'trapper', 'cog', 'furnace', 'trap') else [['clouds', '#fff6e6']] + S['fx']; I = np.minimum(I, 24)
    hz = S['haze']; hc = lin(hz[0]); tp, hr = lin(S['sky'][0]), lin(S['sky'][1]); sg = ss(.02, .60, yy / H)[..., None]; n = np.asarray(Image.fromarray((r.random((9, 5)) * 255).astype('u1')).resize((W, H), Image.BICUBIC)).astype(np.float32) / 255; air = (tp * .95 * (1 - sg) + hr * 1.15 * sg) * (.86 + .28 * n[..., None])
    Io, Is, mo, sky = split(I, z, mist)  # the things and the sky behind them are treated apart, so an out-of-focus edge never keeps a rim of the old sky
    def far(I, m, k): t = ((1 - np.exp(-3 * m)) * hz[1] * 1.25)[..., None]; w = (ss(.5, 1, m) * (.35 if 'moon' in S or c == 'storm' else .8))[..., None]; return (I * (1 - t) + hc * .95 * t * k) * (1 - w) + air * w * k
    I = far(Io, mo, 1 - sky[..., None]) + far(Is, np.ones_like(mo), 1) * sky[..., None]
    if 'moon' in S: x, y, m, mc = S['moon']; d = np.hypot(xx / W - x, (yy / H - (1 - y)) * H / W); n = G(r.random((H, W)).astype(np.float32), 9); n = (n - n.mean()) / n.std(); I += (np.where(sky > .01, ss(m * .5 + .006, m * .5 - .006, d), 0) * sky * (1 + .10 * n) * 1.5 + np.exp(-(d / m) ** 2 * 1.4) * .22 * (.35 + .65 * sky))[..., None] * lin(mc)
    if c == 'croc_': l = I.mean(-1); q = G((G((l > .34) * (yy / H > .66) * 1., 2) > .12) * 1., 3); q = np.clip(q * 1.3, 0, 1)[..., None]; b = np.stack([G(I[..., i] * (1 - q[..., 0]), 26) for i in range(3)], -1) / np.maximum(G(1 - q[..., 0], 26), .02)[..., None]; rip = .9 + .22 * np.sin(yy / 5.5 + 2.2 * np.sin(xx / 47) + 1.2 * np.sin(xx / 19 + yy / 23))[..., None]; I = I * (1 - q) + b * rip * q
    p = P(I, z, foc); lx = -1 if S['sun'][0] < 0 else 1; U = r.uniform
    for F in S['fx']:
        k, a = F[0], F[1:]
        if k == 'mote':
            for _ in range(a[0]): q = U(0, 1) ** 2.2; p.spr(20, U(.02, .98), U(.04, .96), 5 + 20 * q, 0, lin(a[1]) * 1.5, U(.35, .9) * (1 - .55 * q), 1, 0, foc + U(-2.2, 2.5), shade=0)
        elif k == 'beam':
            b = np.zeros((H, W), np.float32); ang = math.radians(U(24, 34)) * lx; ox = .5 + lx * .72
            for _ in range(7): o = U(-.32, .5); w = U(.02, .10); u = ((xx / W - ox) * math.cos(ang) - (yy / H + .25) * -math.sin(ang) * 1.25) * 1 + o * lx * -1; b += U(.35, 1) * np.exp(-(u / w) ** 2)
            b *= ss(1.05, .05, yy / H) * (.75 + .25 * ss(foc - .5, foc + 1.5, z)); p.I += (b * a[1] * .55)[..., None] * lin(a[0])
        elif k in ('leaf', 'petal', 'feather', 'drop'):
            for i in range(a[0]):
                near = i < max(1, a[0] // 5) and k != 'drop'; s_ = U(70, 110) if near else U(20, 40); x = (U(-.02, .16) if U(0, 1) < .5 else U(.84, 1.02)) if near else U(.04, .96); y = U(.05, .95); sh = 1; v = lin(a[1]) * U(.7, 1.35); cell = {'leaf': int(r.integers(26, 28)), 'petal': 29, 'feather': 28, 'drop': 30}[k]
                if k == 'drop': s_ = U(26, 46); y = U(.12, .6); p.spr(20, x, y, s_ * 1.6, 0, v * .8, .5, 1, 0, foc - .5, shade=0); v = v * 1.7
                p.spr(cell, x, y, s_, U(-.5, .5) if k == 'drop' else U(0, 6.28), v, .96, 0, U(3, 6) if near else U(0, 1.0), None if near else foc + U(-1.5, 1.0), 1 if k in ('drop',) else U(.45, 1))
                if k == 'drop': p.spr(55, x - .012, y - .004, s_ * .5, 0, (1.6, 1.8, 2.2), .9, 1, 0, foc - .5, shade=0)
        elif k in ('clod', 'chip', 'cogs'):
            for i in range(a[0] if a else 0): q = U(0, 1); an = U(-1.35, 1.35); d = .12 + .5 * U(0, 1) ** .7; near = i < 3; s_ = U(34, 60) if near else 5 + 20 * U(0, 1) ** 2; p.spr(int(r.integers(32, 35)) if U(0, 1) < .6 else 35, .5 + math.sin(an) * d * 1.05, .84 - math.cos(an) * d * .8, s_, U(0, 6.28), lin(a[1]) * U(.8, 1.7), 1, 0, U(2.5, 4) if near else U(0, .8), None if near else foc + U(-.8, .7))
        elif k in ('dustlow', 'smokelow', 'smokehigh'):
            for i in range(a[0]): lo = k != 'smokehigh'; x = U(-.05, 1.05); s_ = U(130, 260); y = U(.86, 1.04) if lo else U(.0, .16); p.spr(int(r.integers(16, 20)), x, y, s_, U(0, 6.28), lin(a[1]) * 1.05, U(.20, .42) if lo else .4, 0, U(5, 10), foc + U(-1.6, 1.2) if i % 3 else foc - 1.8, U(1.1, 1.7), shade=.55, soft=1.3)
        elif k == 'breach':  # the river thrown up round what comes out of it: a ragged crown, foam at its foot, rings running off
            fc, x0, y0, w0 = lin(a[0]), a[1], a[2], a[3]
            for i in range(170):
                q = U(0, 6.283); f_ = math.sin(q); x = x0 + math.cos(q) * w0 * U(.80, 1.25); y = y0 + f_ * w0 * .22 - U(0, .02); dd = foc + (.9 if f_ < 0 else -1.2); p.spr(int(r.integers(16, 20)), x, y, U(12, 40), U(0, 6.28), fc * U(.62, 1.05), U(.16, .5), 0, U(.4, 1.2), dd, U(1.0, 1.9), .6, shade=.75, soft=.6)
            for i in range(74):
                q = U(0, 6.283); f_ = math.sin(q); bx = x0 + math.cos(q) * w0; by = y0 + f_ * w0 * .20; lean = math.cos(q) * U(.25, .6) + U(-.1, .1); L_ = (.05 + .33 * U(0, 1) ** 2) * (1.1 if f_ < 0 else .72); dd = foc + (.9 if f_ < 0 else -1.2); n_ = int(12 + L_ * 90)
                for j in range(n_): t = (j + U(0, 1)) / n_; e_ = t ** .8; p.spr(30, bx + lean * L_ * e_ + U(-.006, .006) * (1 + 2 * t), by - L_ * (e_ - .28 * e_ * e_ * abs(lean) * 2), (11 * (1 - t) ** .7 + 2.5) * U(.5, 1.3), lean, fc * U(.8, 1.15), U(.6, .95), 0, .3 + .5 * (1 - t), dd, .75, 1.3 - .5 * t, shade=.55)
            for i in range(5): RR = w0 * (1.35 + .42 * i); [p.spr(int(r.integers(16, 20)), x0 + math.cos(q) * RR, y0 + .01 * i + math.sin(q) * RR * .22, U(16, 40), 0, fc * .9, U(.10, .30) * (1 - i * .15), 0, 1.6, foc - 1.4 if math.sin(q) > 0 else foc + 1, 2.4, .35, shade=.4) for q in r.uniform(0, 6.283, 60)]
        elif k in ('splash', 'drop2'):
            for i in range(a[0]):
                if k == 'splash':
                    x, y, w0 = U(.15, .85), U(.74, .86), U(.06, .15)
                    p.spr(int(r.integers(16, 20)), x, y, w0 * 900, U(-.3, .3), lin(a[1]) * .9, .34, 0, 7, foc + U(-.6, .3), 1.3, .55, shade=.4)
                    for _ in range(34): an = r.normal(0, .42); d = U(0, 1) ** .8; h_ = U(.05, .24) * (1 - abs(an) * .4); q = U(0, 1) ** 2; p.spr(30, x + math.sin(an) * w0 * (.5 + d), y - d * h_ * math.cos(an), 3 + 12 * q, an, lin(a[1]) * U(.8, 1.15), U(.5, .95), 0, .25 + .5 * q, foc + U(-.8, .3), .7, shade=.6)
                else: an = U(-1.2, 1.2); d = .18 + .5 * U(0, 1) ** .8; near = False; s_ = U(16, 24) if near else 4 + 13 * U(0, 1) ** 2; p.spr(47 if near else 30, .5 + math.sin(an) * d, .82 - math.cos(an) * d * .95, s_, an, lin(a[1]) * 1.1, .85, 0, 2.5 if near else .3, foc + U(-1, .6), .8, shade=.7)
        elif k == 'fern':
            for sd in (-1, 1):
                bx = .5 + sd * .56
                for j in range(4):
                    a0 = -sd * U(.05, 1.0); L_ = U(.30, .46)
                    for m in range(11): f_ = m / 11; an = a0 - sd * f_ * .7; x = bx + math.sin(a0 - sd * f_ * .35) * L_ * f_ * 1.1; y = 1.03 - math.cos(a0 - sd * f_ * .35) * L_ * f_; [p.spr(27, x + math.cos(an) * g * .028, y + math.sin(an) * g * .022, 74 * (1 - f_ * .75), an + g * 1.05, lin(hz[0]) * .10 + .004, .97, 0, 3.2, None, .7, shade=.5) for g in (-1, 1)]
        elif k == 'echo': [p.spr(22, .40, .36, s_, 0, lin(a[0]) * 1.4, al, 1, .8 + i, foc + .3, shade=0) for i, (s_, al) in enumerate(((190, .55), (330, .34), (500, .2)))]
        elif k == 'notes': [p.spr(43, NT[0] - i * .062, NT[1] - i * .022, 34 + 26 * i, math.pi + .35, lin(a[0]) * 1.3, .85 - .22 * i, 1, .5 + .4 * i, None, .55, shade=0) for i in range(3)]
        elif k == 'blade': p.spr(24, .44, .47, 470, -.5, (1.1, 1.5, 1.7), .34, 1, 1.0, foc + .2, shade=0); p.spr(39, .70, .20, 120, .2, (1.4, 1.7, 1.9), .9, 1, 0, None, shade=0)
        elif k == 'bolts':
            for i in range(a[0]):
                x, y, L_, an = U(.55, 1.0), U(.12, .62), U(70, 120), 2.72 + U(-.08, .08); dx, dy = math.cos(an), math.sin(an) * W / H; b = 0 if i else 2.4
                p.spr(63, x, y, L_, an, lin('#5a4028'), 1, 0, b + .4, None if b else foc + .2, 1, .035); p.spr(33, x + dx * L_ / W * .52, y + dy * L_ / W * .52, 17, an + 1.57, lin('#c8ccd0'), 1, 0, b, None if b else foc + .2); [p.spr(27, x - dx * L_ / W * .43, y - dy * L_ / W * .43, 26, an + 1.57 + g * .25, lin('#c23a2a'), 1, 0, b, None if b else foc + .2, .6) for g in (-1, 1)]; p.spr(20, x - dx * L_ / W * .9, y - dy * L_ / W * .9, 200, an, (.5, .5, .48), .25, 1, 0, foc + .2, 1, .10, shade=0)
        elif k == 'spark':
            for i in range(a[0]):
                x, y = a[2] + (U(-.05, .05) if i else 0), a[3] + (U(-.05, .05) if i else 0); p.spr(39, x, y, U(110, 170), U(0, 1), lin(a[1]) * 2.4, 1, 1, 0, None, shade=0); p.spr(20, x, y, 150, 0, lin(a[1]), .5, 1, 0, None, shade=0)
                for _ in range(22): an = U(0, 6.28); d = U(.02, .16); p.spr(21, x + math.cos(an) * d, y + math.sin(an) * d * .8, U(16, 44), an, lin(a[1]) * 2.6, .9, 1, 0, None, 1, .5, shade=0)
        elif k == 'glint': p.spr(39, a[1], a[2], 150, .2, lin(a[0]) * 2, 1, 1, 0, None, shade=0); p.spr(39, a[1] + .24, a[2] + .12, 70, .0, lin(a[0]) * 1.6, .8, 1, 0, None, shade=0)
        elif k == 'clouds':
            m = sky; hold = p.I.copy(); base = lin(a[0]); dark = c == 'storm'
            for i in range(38 if dark else 24): y = U(-.02, .34) if dark else U(.04, .50); p.spr(int(r.integers(16, 20)), U(-.1, 1.1), y, U(110, 260) * (1 if dark else .5 + y), U(-.6, .6), base * (U(.55, 1.25) if dark else U(1.0, 1.7)), U(.35, .7) if dark else U(.3, .62), 0, U(3, 8), None, U(1.3, 2.2), shade=.75)
            p.I = hold * (1 - m[..., None]) + p.I * m[..., None]
        elif k == 'storm':
            for x, y, s_, rot, cell, al in ((.50, .235, 175, .06, 50, 1), (.20, .16, 120, .3, 48, .55), (.83, .17, 130, -.28, 51, .6)):
                p.spr(cell, x, y, s_, rot, (.16, .34, .9), al * .75, 1, 11, None, 1, 2, shade=0, end=.2); p.spr(cell, x, y, s_, rot, (.5, .85, 1.7), al * .7, 1, 2.2, None, 1, 2, shade=0, end=.12, thin=2.4); p.spr(cell, x, y, s_, rot, (4.6, 6.0, 8), al, 1, .5, None, 1, 2, shade=0, end=.06, thin=4.5)
            p.spr(20, .5, .47, 260, 0, (.4, .7, 1.5), .34, 1, 0, None, shade=0); p.spr(39, .5, .47, 130, .3, (2.0, 2.6, 3.6), .9, 1, 0, None, shade=0)
            for _ in range(26): an = U(-2.9, -.2); d = U(.03, .2); p.spr(21, .5 + math.cos(an) * d, .5 + math.sin(an) * d * .8, U(16, 40), an, (2.4, 3.0, 4.0), .9, 1, 0, None, 1, .5, shade=0)
        elif k == 'rain':
            n = np.zeros((H, W), np.float32)
            for _ in range(420): x, y, L_ = U(0, W), U(0, H), U(14, 46); t_ = np.arange(int(L_)); X = (x - t_ * .22).astype(int); Y = (y + t_).astype(int); ok = (X >= 0) & (X < W) & (Y < H); n[Y[ok], X[ok]] += U(.2, .8)
            p.I += (G(n, .55) * .34)[..., None] * np.array([.6, .8, 1.0], np.float32)
        elif k == 'ember':
            for i in range(a[0]): q = U(0, 1) ** 2.5; an = U(-1, 1); y = U(.02, .82); x = .5 + an * (.18 + .42 * (1 - y)); p.spr(55, x, y, 14 + 26 * q, 0, lin(a[1]) * 4, U(.5, 1), 1, 0, foc + U(-1.6, 1.4), shade=0); p.spr(20, x, y, 22 + 60 * q, 0, lin(a[1]) * .8, .4, 1, 0, foc, shade=0)
        elif k == 'flames': FL.get(c, lambda p, U: 0)(p, U)
        elif k == 'speed':
            n = np.zeros((H, W), np.float32); an = -.52 if c == 'boulder' else 1.0
            for _ in range(46): x, y, L_ = U(0, W), U(0, H), U(60, 200); t_ = np.arange(int(L_)); X = (x + t_ * math.cos(an)).astype(int); Y = (y + t_ * math.sin(an)).astype(int); ok = (X >= 0) & (X < W) & (Y < H) & (Y >= 0); n[Y[ok], X[ok]] += (np.sin(t_ / L_ * math.pi) * U(.3, 1))[ok]
            p.I += (G(n, .9) * .55 * ss(foc, foc + .8, z))[..., None] * hc
    I = p.I; lo = np.maximum(I - .85, 0); I = I + .16 * np.stack([G(lo[..., i], 5) + G(lo[..., i], 17) + G(lo[..., i], 48) for i in range(3)], -1)
    Lm = float(np.exp(np.log(np.maximum(I.mean(-1), 1e-3))[int(H * .2):int(H * .85), int(W * .15):int(W * .85)].mean())); ex = np.clip(.27 / Lm, .75, 1.9) ** .75 * EX.get(c, 1); I = I * ex
    I = I * .92; I = np.where(I > 0, (I * (2.51 * I + .03)) / (I * (2.43 * I + .59) + .14), 0) * .55 + (1 - np.exp(-I * 1.35)) * .45; I = np.clip(I, 0, 1); L = I.mean(-1, keepdims=True); I = np.clip(L + (I - L) * 1.22, 0, 1)
    I = np.where(I <= .0031308, I * 12.92, 1.055 * np.maximum(I, 1e-6) ** (1 / 2.4) - .055); I = I + (I - np.stack([G(I[..., i], 1.0) for i in range(3)], -1)) * .5; I = np.clip(I, 0, 1)
    vg = 1 - .42 * ss(.55, 1.05, np.hypot((xx / W - .5) * 1.25, (yy / H - .47) * 1.15) * 1.25); I = I * vg[..., None]; return (np.clip(I, 0, 1) * 255 + r.uniform(0, 1, (H, W, 1))).clip(0, 255).astype(np.uint8)
EX = {'shark': .84, 'tortoise': .92}; NT = (.165, .372)
def fire(p, U):
    for i in range(9): p.spr(int(8 + i % 8), .5 + U(-.10, .10), .63 + U(-.02, .03), U(70, 130), U(-.15, .15), (4.5, 1.7, .35), .55, 1, 1, p.f + .2, .8, shade=.7)
FL = {'furnace': fire}
if __name__ == '__main__':
    out = sys.argv[2] if len(sys.argv) > 2 else R + 'work/cards/done'; os.makedirs(out, exist_ok=True)
    for c in sys.argv[1].split(','): Image.fromarray(paint(c)).save(f'{out}/{c}.png'); print('done', c, flush=True)
