# The metal, gold, lacquer and paper of the screens, cast as reliefs and lit in Blender: python3 ui.py [name,name] [samples]
import sys, os, math; sys.path.insert(0, __file__.rsplit('/', 1)[0])
from render import *; from sdf import V, ss, mix, hexc, poly2, curve; from noise import noise, fbm, ridge, cells
from PIL import Image, ImageFilter, ImageDraw, ImageFont
from scipy.ndimage import gaussian_filter as blur, distance_transform_edt as edt, zoom
A = os.path.dirname(os.path.abspath(__file__)); R_ = A + '/../../work/ui'; os.makedirs(R_, exist_ok=True); PIECES = {}
class P:  # a piece: w x h points, a relief, a colour, how rough, how metal, how it glows
    def __init__(s, w, h, seed=1):
        s.w, s.h = w, h; y, x = np.mgrid[0:h, 0:w].astype(np.float32); s.x = x + .5 - w / 2; s.y = h / 2 - y - .5; s.z = np.zeros((h, w), np.float32); s.c = np.zeros((h, w, 3), np.float32); s.r = np.full((h, w), .5, np.float32); s.m = np.zeros((h, w), np.float32); s.g = np.zeros((h, w), np.float32); s.d = np.full((h, w), 1e3, np.float32); s.seed = seed; s.over = None
        s.q = np.stack([s.x.ravel() / 60, s.y.ravel() / 60, np.zeros(w * h)], 1).astype(np.float32); s.n1 = fbm(s.q, 1.1, 4, seed).reshape(h, w); s.n2 = fbm(s.q, 5, 4, seed + 3).reshape(h, w); s.n3 = noise(s.q * V(1, 9, 1), 6, seed + 7).reshape(h, w); s.fine = noise(s.q, 30, seed + 9).reshape(h, w)
    def lay(s, d, z, mat, top=True, add=False):  # d: shape (minus inside), z: height over it
        w = np.clip(.5 - d, 0, 1); nz = s.z + z if add else z; s.z = np.where(d < .5, np.maximum(s.z, nz) if top and not add else nz, s.z); c, r, m = mat(s)[:3]; s.c = mix(s.c, np.broadcast_to(c, s.c.shape), w[..., None]); s.r = mix(s.r, r, w); s.m = mix(s.m, m, w); s.g = s.g * (1 - w); s.d = np.minimum(s.d, d); return s
def rr(s, x, y, w, h, r): qx, qy = np.abs(s.x - x) - w / 2 + r, np.abs(s.y - y) - h / 2 + r; return np.hypot(np.maximum(qx, 0), np.maximum(qy, 0)) + np.minimum(np.maximum(qx, qy), 0) - r
def ci(s, x, y, r): return np.hypot(s.x - x, s.y - y) - r
def el(s, x, y, a, b): k = np.hypot((s.x - x) / a, (s.y - y) / b); return (k - 1) * min(a, b)
def pg(s, pts): return poly2(s.x.ravel(), s.y.ravel(), pts).reshape(s.h, s.w)
def ln(s, a, b, r, r1=None): a, b = np.array(a, float), np.array(b, float); d = b - a; t = np.clip(((s.x - a[0]) * d[0] + (s.y - a[1]) * d[1]) / (d @ d), 0, 1); return np.hypot(s.x - a[0] - d[0] * t, s.y - a[1] - d[1] * t) - (r if r1 is None else r + (r1 - r) * t)
def path(s, pts, r, n=8, r1=None): c = curve([(x, y, 0) for x, y in pts], n)[:, :2]; m = len(c) - 1; return np.min([ln(s, c[i], c[i + 1], r if r1 is None else r + (r1 - r) * i / m, None if r1 is None else r + (r1 - r) * (i + 1) / m) for i in range(m)], 0)
def smn(a, b, k): h = np.maximum(k - np.abs(a - b), 0) / k; return np.minimum(a, b) - h * h * k / 4
bev = lambda d, h, w: h * np.sin(np.clip(-d / w, 0, 1) * np.pi / 2)            # a rounded shoulder
flat = lambda d, h, w: h * ss(0, 1, np.clip(-d / w, 0, 1))
dome = lambda d, h, r: h * np.sqrt(np.clip(1 - (1 - np.clip(-d / r, 0, 1)) ** 2, 0, 1))
def gold(s, c='#e9ad45', r=.24): k = 1 + .10 * s.n1; return hexc(c) * k[..., None] * mix(1, .72, ss(.1, .6, s.n2) * .5)[..., None], r + .10 * ss(-.2, .5, s.n2) + .05 * s.n3, 1.0
def pale(s): return gold(s, '#f6d58c', .2)
def bronze(s): return gold(s, '#b5713a', .32)
def iron(s, c='#777a80'): pit = ss(.15, .5, s.n2); return mix(hexc(c), hexc('#4a3f38'), (pit * .55)[..., None]) * (1 + .12 * s.n1)[..., None], .36 + .22 * pit, 1.0 - .25 * pit
def dark(s): return iron(s, '#4b4a4c')
def lacq(s, c='#110d0a', r=.3): return hexc(c) * (1 + .5 * s.n1 + .12 * s.fine)[..., None], r + .04 * s.n3, 0.0
def wine(s): return lacq(s, '#5c1712', .24)
def navy(s): return lacq(s, '#123a86', .18)
def leather(s): return hexc('#2a1d14') * (1 + .35 * s.n1 + .3 * s.fine)[..., None], .62, 0.0
def paper(s, c='#e6d3a8'): f = .5 + .5 * s.n1; return mix(hexc(c), hexc('#c9ab74'), np.clip(f * .55 + .25 * s.fine, 0, 1)[..., None]) * (1 + .06 * s.n3)[..., None], .92, 0.0
def ink(s, a='#0c2f8f', b='#2f8bff'): t = ss(-.9, .9, s.y / (s.h / 2) + .3 * s.n1); return mix(hexc(b), hexc(a), t[..., None]), .06, 0.0
def flatc(c, r=.5, m=0.): return lambda s: (np.broadcast_to(hexc(c), s.c.shape), r, m)
def screw(s, x, y, r, mat=pale): d = ci(s, x, y, r); return s.lay(d, s.z + 0 + dome(d, r * .75, r), mat, False)
def beads(s, pts, r, mat=pale):
    for x, y in pts: d = ci(s, x, y, r); s.lay(d, dome(d, r * .95, r) + s.base, mat)
def ring(n, w, h, r, inset=0):  # points evenly round a rounded box
    P_ = []; w, h, r = w - 2 * inset, h - 2 * inset, max(1, r - inset); segs = [((-w / 2 + r, h / 2), (w / 2 - r, h / 2)), (w / 2 - r, h / 2 - r, 90, 0), ((w / 2, h / 2 - r), (w / 2, -h / 2 + r)), (w / 2 - r, -h / 2 + r, 0, -90), ((w / 2 - r, -h / 2), (-w / 2 + r, -h / 2)), (-w / 2 + r, -h / 2 + r, -90, -180), ((-w / 2, -h / 2 + r), (-w / 2, h / 2 - r)), (-w / 2 + r, h / 2 - r, 180, 90)]
    for q in segs:
        if len(q) == 2: a, b = np.array(q[0]), np.array(q[1]); P_ += [a + (b - a) * t for t in np.linspace(0, 1, 60, endpoint=False)]
        else: P_ += [np.array([q[0] + r * math.cos(math.radians(a)), q[1] + r * math.sin(math.radians(a))]) for a in np.linspace(q[2], q[3], 24, endpoint=False)]
    P_ = np.array(P_ + P_[:1]); L = np.concatenate([[0], np.cumsum(np.hypot(*np.diff(P_, axis=0).T))]); t = np.linspace(0, L[-1], n, endpoint=False); return np.stack([np.interp(t, L, P_[:, 0]), np.interp(t, L, P_[:, 1])], 1)
def piece(f): PIECES[f.__name__] = f; return f

# ---- frames round the card pictures: 480 x 600, the window 408 x 528 with round corners ----
def frame(k):
    s = P(480, 600, 11 + k * 7); o = rr(s, 0, 0, 466, 586, 46); i = -rr(s, 0, 0, 388, 508, 26); d = np.maximum(o, i); base = [dark, bronze, gold, gold][k]
    prof = bev(o, 15, 13) - 5 * ss(16, 11, np.abs(i + 0)) * 0; prof = np.minimum(prof, 3 + bev(i, 12, 9)); s.lay(d, prof, base, False); mid = np.abs(np.maximum(o, -i - 34) + 17)
    if k == 0:  # iron: hammered, a dark groove, square rivets
        s.z += .9 * s.n2 * (d < 0); g = np.abs(o + 19) - 2.2; s.lay(g, s.z - 3.2 * ss(2, -1, g), flatc('#17140f', .8), False)
        for x in (-1, 1):
            for y in (-1, 1): q = rr(s, x * 207, y * 267, 26, 26, 6); s.lay(q, 12 + bev(q, 8, 7), iron)
        for x in (-216, 216): q = ci(s, x, 0, 8); s.lay(q, 13 + dome(q, 6, 8), iron)
    if k == 1:  # bronze: a rope between two rails
        a = np.arctan2(s.y / 586, s.x / 466); t = np.where(np.abs(s.x) / 466 > np.abs(s.y) / 586, s.y, s.x); g = np.abs(o + 18) - 6; s.lay(g, 8 + dome(g, 6, 6) + 2.2 * np.sin((t + (o + 18) * 1.0) * .52) * ss(0, -4, g), pale if 0 else bronze, False); s.lay(np.abs(o + 18) - 7.5, s.z, bronze, False)
        for x in (-1, 1):
            for y in (-1, 1): q = ci(s, x * 208, y * 268, 17); s.lay(q, 12 + dome(q, 11, 17), bronze); q = ci(s, x * 208, y * 268, 7); s.lay(q, 22 + dome(q, 5, 7), pale)
    if k >= 2:  # gold: a beaded rim, leaves at the corners; royal adds dark blue enamel and a small crown
        if k == 3: g = np.abs(o + 19) - 7; s.lay(g, 9 + 0 * g + .4 * dome(g, 4, 7), navy, False)
        else: g = np.abs(o + 19) - 6; s.lay(g, s.z - 3.5 * ss(1, -3, g), lambda s: gold(s, '#a8701f', .42), False)
        s.base = 9; 
        if k == 2: beads(s, ring(92, 466, 586, 46, 19), 4.6)
        for x in (-1, 1):
            for y in (-1, 1):
                for a0, L in ((0, 74), (90, 74), (45, 0)):
                    if L: 
                        a = math.radians(a0); ex, ey = x * (212 - math.cos(a) * L), y * (272 - math.sin(a) * L); q = path(s, [(x * 212, y * 272), (x * (212 - math.cos(a) * L * .5 + math.sin(a) * 6), y * (272 - math.sin(a) * L * .5 + math.cos(a) * 6)), (ex, ey)], 13, 8, 2); s.lay(q, 13 + dome(q, 7, 11) - 2.4 * ss(2.6, .4, np.abs(q + 7)), pale if k == 3 else gold)
                q = ci(s, x * 209, y * 269, 19); s.lay(q, 15 + dome(q, 12, 19), gold); q = ci(s, x * 209, y * 269, 9.5); s.lay(q, 25 + dome(q, 7, 9.5), (lambda s: (np.broadcast_to(hexc('#1f6cf0'), s.c.shape), .05, 0.)) if k == 3 else pale)
        if k == 3: crownlet(s, 0, 279, .92, 22)
    return s
def crownlet(s, x, y, k, z0=18, mat=gold):  # a small five point crown
    q = pg(s, [(x + a * k, y + b * k) for a, b in ((-44, -14), (44, -14), (52, 24), (27, 6), (0, 36), (-27, 6), (-52, 24))]) - 1.5; s.lay(q, z0 + bev(q, 9, 9), mat); q = rr(s, x, y - 13 * k, 92 * k, 13 * k, 5); s.lay(q, z0 + 5 + bev(q, 6, 6), pale)
    for a, b, r in ((-52, 27, 7), (52, 27, 7), (0, 40, 9)): q = ci(s, x + a * k, y + b * k, r * k); s.lay(q, z0 + 4 + dome(q, 8, r * k), pale)
for k_ in range(4): PIECES[f'frame{k_}'] = (lambda k: lambda: frame(k))(k_)
@piece
def back():  # the back of a card: dark lacquer, a gold crown over the river line
    s = P(480, 600, 5); d = rr(s, 0, 0, 466, 586, 46); s.lay(d, bev(d, 10, 9), gold, False); q = rr(s, 0, 0, 428, 548, 30); s.lay(q, 6 + 0 * q, lambda s: lacq(s, '#141d33', .28), False); s.base = 6
    lat = np.minimum(np.abs(((s.x + s.y) / 34) % 2 - 1), np.abs(((s.x - s.y) / 34) % 2 - 1)) * 17 - 1.1; lat = np.maximum(lat, rr(s, 0, 0, 396, 516, 20)); s.lay(lat, 6 + bev(lat, 2, 1), lambda s: gold(s, '#8a6a34', .4), False); q = np.abs(rr(s, 0, 0, 402, 522, 22)) - 3; s.lay(q, 6 + bev(q, 4, 3), gold)
    q = el(s, 0, 0, 128, 128); s.lay(q, 8 + bev(q, 8, 10), gold); q = ci(s, 0, 0, 112); s.lay(q, 9 + 0 * q, navy, False); crownlet(s, 0, -8, 1.62, 12); return s

# ---- buttons, panels, plates: stretched in nine parts ----
def button(w, h, body, rim, r=30, seed=3, deep=1):
    s = P(w, h, seed); d = rr(s, 0, -5, w - 12, h - 14, r); s.lay(d, bev(d, 10, 8), lambda s: rim(s) if rim is not gold else gold(s, '#a56a20', .35), False); d = rr(s, 0, 4, w - 12, h - 24, r - 2); s.lay(d, 12 + bev(d, 14, 11), rim); g = rr(s, 0, 4, w - 40, h - 52, r - 14); s.lay(g, 26 - 5 * ss(0, -5, g) + 1.8 * bev(g + 6, 1, 26) - 9 * (2 * s.y / h) ** 2, body, False); return s
@piece
def btn_gold():
    s = button(360, 180, lambda s: gold(s, '#f0b548', .3), pale); s.z += .10 * s.n3 * (s.d < -20); return s
@piece
def btn_dark(): return button(360, 180, lacq, gold, seed=8)
@piece
def btn_blue(): return button(360, 180, lambda s: lacq(s, '#1b4fae', .22), gold, seed=9)
@piece
def btn_red(): return button(360, 180, lambda s: lacq(s, '#8d2018', .22), gold, seed=10)
@piece
def round_(): s = P(168, 168, 4); d = ci(s, 0, -3, 78); s.lay(d, bev(d, 9, 7), lambda s: gold(s, '#a56a20', .35), False); d = ci(s, 0, 3, 76); s.lay(d, 10 + bev(d, 13, 10), gold); g = ci(s, 0, 3, 60); s.lay(g, 18 + 2 * bev(g, 1, 40), lacq, False); return s
@piece
def panel():  # dark lacquer, a thin gold line, a boss at each corner
    s = P(420, 420, 6); d = rr(s, 0, 0, 408, 408, 40); s.lay(d, bev(d, 12, 11), gold, False); g = rr(s, 0, 0, 376, 376, 28); s.lay(g, 7 + .6 * s.n1, lambda s: lacq(s, '#0e0b08', .46), False); q = np.abs(rr(s, 0, 0, 348, 348, 18)) - 1.6; s.lay(q, 7 + bev(q, 2.4, 1.6), lambda s: gold(s, '#b98a3e', .35))
    for x in (-1, 1):
        for y in (-1, 1): 
            for a in (0, 1): q = path(s, [(x * 186, y * 186), (x * (186 - (56 if a else 8)), y * (186 - (8 if a else 56))), (x * (186 - (104 if a else 1)), y * (186 - (1 if a else 104)))], 11, 8, 1.6); s.lay(q, 10 + dome(q, 7, 10), gold)
            q = ci(s, x * 184, y * 184, 17); s.lay(q, 12 + dome(q, 12, 17), pale)
    return s
@piece
def slab():  # a quieter panel: lacquer with a bronze edge
    s = P(300, 300, 7); d = rr(s, 0, 0, 290, 290, 34); s.lay(d, bev(d, 7, 6), lambda s: gold(s, '#8d6632', .38), False); g = rr(s, 0, 0, 276, 276, 27); s.lay(g, 3 + .5 * s.n1, lambda s: lacq(s, '#120e0b', .5), False); return s
@piece
def sunk():  # a hollow cut in the lacquer, for lists and empty places
    s = P(300, 300, 17); d = rr(s, 0, 0, 290, 290, 34); s.lay(d, 10 - bev(-rr(s, 0, 0, 276, 276, 27) * -1, 9, 9), lambda s: lacq(s, '#0f0c0a', .55), False); q = np.abs(d + 4) - 1.6; s.lay(q, 11 + bev(q, 2, 1.6), lambda s: gold(s, '#6e5128', .42), False); return s
@piece
def sheet():  # paper with a worn edge
    s = P(420, 420, 8); d = rr(s, 0, 0, 404, 404, 16) + 3.2 * s.n2 + 2.2 * s.n1 + 2 * s.fine; s.lay(d, bev(d, 4, 5) + .9 * s.n1 + .35 * s.fine + .5 * s.n2, paper, False); e = ss(-34, 0, d + 8 * s.n1); s.c = s.c * mix(1, np.array([.68, .52, .34]), (e * .75)[..., None]); return s
@piece
def plate():  # a name plate: iron band, gold ends
    s = P(420, 120, 9); d = rr(s, 0, 0, 408, 104, 30); s.lay(d, bev(d, 10, 8), gold, False); g = rr(s, 0, 0, 384, 80, 20); s.lay(g, 6 + .5 * s.n1, lambda s: lacq(s, '#0f0c09', .42), False); return s
@piece
def ribbon():  # a hanging cloth band for big words
    s = P(660, 190, 12); 
    for x in (-1, 1): q = pg(s, [(x * 200, 40), (x * 322, 40), (x * 288, -18), (x * 322, -78), (x * 200, -78)]) - 2; s.lay(q, 2 + bev(q, 3, 4) + 2 * np.sin(s.x * .09), lambda s: (hexc('#7a5a22') * (1 + .2 * s.n2)[..., None], .6, .4), False)
    d = rr(s, 0, 14, 520, 128, 12); s.lay(d, 14 + bev(d, 6, 6) + 2.0 * np.sin(s.x * .028) + .6 * s.n1, lambda s: (hexc('#c08f3a') * (1 + .16 * s.n2 + .1 * s.fine)[..., None], .5, .55), False); g = rr(s, 0, 14, 512, 100, 4); s.lay(g, s.z - 1, lambda s: (hexc('#221a14') * (1 + .3 * s.n2 + .3 * s.fine)[..., None], .7, 0.), False); return s

# ---- the battle tray ----
def oakx(s, tone='#5e3519'):  # warm oak boards lying across
    x, y = s.x.ravel(), s.y.ravel(); q = np.stack([x / 230, y / 26, 0 * x + s.s0], 1).astype(np.float32); g = fbm(q, 1.2, 5, 31).reshape(s.h, s.w); r = np.abs(np.sin((g * 4.6 + s.y / 60) * 3.1)); f = noise(np.stack([x / 26, y / 2.6, 0 * x], 1).astype(np.float32), 1, 8).reshape(s.h, s.w); return hexc(tone) * (1 - .46 * (1 - r) - .34 * np.clip(f, 0, 1) + .22 * g)[..., None], .40 + .22 * (1 - r), 0.0
@piece
def tray():  # an oak board with a gold lip; four velvet places for the hand and a small one for the next card
    W, H = 1236, 560; s = P(W, H, 21); s.s0 = 3; top = s.y - (H / 2 - 26 - 16 * np.cos(np.clip(s.x / W * 2, -1, 1) * np.pi) * -1); d = np.maximum(top, np.abs(s.x) - W / 2 - 40); s.lay(d, bev(d, 18, 15), gold, False); g = d + 22; s.lay(g, 9 + 1.6 * s.n1, oakx, False)
    for i, y in enumerate((60, -120)): q = np.abs(s.y - y + 3 * s.n1) - 1.6; s.lay(np.maximum(q, d + 26), 4 + 0 * q, lambda s: lacq(s, '#1a0d06', .7), False)
    velvet = lambda s: (mix(hexc('#17336e'), hexc('#0a1736'), ss(-150, 150, s.y - 25)[..., None]) * (1 + .22 * s.n1 + .35 * s.fine)[..., None], .85, 0.)
    def well(x, y, w, h, r): q = rr(s, x, y, w + 14, h + 14, r + 7); s.lay(q, 9 + bev(q, 9, 7), gold); q = rr(s, x, y, w, h, r); s.lay(q, 2 - bev(q, 8, 10), velvet, False)
    for i in range(4): well(-272 + i * 250, 25, 228, 288, 24)
    well(-507, -26, 146, 184, 18); return s
@piece
def tube():  # the frame of the Ink glass, open in the middle: 980 x 96
    s = P(980, 96, 22); o = rr(s, 0, 0, 968, 84, 40); i = -rr(s, 0, 0, 940, 56, 27); d = np.maximum(o, i); s.lay(d, np.minimum(bev(o, 12, 8), 3 + bev(i, 9, 6)), gold, False)
    for k in range(1, 10): x = -470 + 94 * k; q = np.maximum(np.abs(s.x - x) - 2.2, np.abs(s.y) - 30); s.lay(q, 5 + bev(q, 3, 2), lambda s: gold(s, '#8d6632', .4))
    return s

# ---- jewels ----
def dropshape(s, x, y, k): c = [(46 * math.sin(t) * math.sin(t / 2) ** 1.55 * 1.12, 58 * math.cos(t) + 2) for t in np.linspace(.02, 2 * math.pi - .02, 90)]; c = [(a if i < 45 else -abs(a), b) for i, (a, b) in enumerate(c)]; return pg(s, [(x + a * k, y + b * k) for a, b in c])
@piece
def drop():
    s = P(168, 192, 31); d = dropshape(s, 0, 0, 1.36) - 9; s.lay(d, bev(d, 13, 9), gold, False); g = dropshape(s, 0, 0, 1.36) + 2; s.lay(g, 8 + dome(g, 26, 40), ink, False); return s
@piece
def level():  # a small shield for the card's level
    s = P(132, 120, 32); q = [(-54, 44), (54, 44), (54, -6), (30, -36), (0, -50), (-30, -36), (-54, -6)]; d = pg(s, q) - 6; s.lay(d, bev(d, 11, 8), gold, False); g = pg(s, q) + 5; s.lay(g, 7 + .4 * s.n1, lambda s: lacq(s, '#1b1511', .3), False); return s
def bigcrown(mat, gem, seed): s = P(240, 204, seed); crownlet(s, 0, -14, 1.9, 4, gold); q = pg(s, [(a * 1.9, b * 1.9 - 14) for a, b in ((-44, -14), (44, -14), (52, 24), (27, 6), (0, 36), (-27, 6), (-52, 24))]) + 7; mat is gold or s.lay(q, 11 + dome(q, 7, 20), mat, False); q = rr(s, 0, -39, 175, 25, 9); s.lay(q, 16 + bev(q, 8, 8), pale); [s.lay(q := el(s, a, -40, 11, 8), 22 + dome(q, 8, 8), gem) for a in (-58, 0, 58)]; return s
@piece
def crown_blue(): return bigcrown(lambda s: lacq(s, '#2f7bf5', .16), pale, 33)
@piece
def crown_red(): return bigcrown(lambda s: lacq(s, '#dd3a28', .18), pale, 34)
@piece
def crown_gold(): return bigcrown(gold, lambda s: (np.broadcast_to(hexc('#1f6cf0'), s.c.shape), .05, 0.), 35)
@piece
def crown_none(): s = P(240, 204, 36); q = pg(s, [(a * 1.9, b * 1.9 - 14) for a, b in ((-44, -20), (44, -20), (52, 24), (27, 6), (0, 36), (-27, 6), (-52, 24))]) - 5; s.lay(q, 10 - bev(q, 9, 9), lambda s: lacq(s, '#120e0b', .5), False); q = np.abs(q) - 3; s.lay(q, 10 + bev(q, 4, 3), lambda s: gold(s, '#8d6632', .36)); return s
@piece
def trophy():
    s = P(192, 204, 37); 
    for x in (-1, 1): q = path(s, [(x * 44, 62), (x * 82, 60), (x * 76, 14), (x * 30, -8)], 8, 8, 6); s.lay(q, 6 + dome(q, 9, 8), gold)
    q = pg(s, [(-56, 84), (56, 84), (52, 34), (38, 2), (12, -18), (-12, -18), (-38, 2), (-52, 34)]) - 3; s.lay(q, 6 + dome(q, 30, 52), gold); q = rr(s, 0, 84, 122, 15, 7); s.lay(q, 16 + bev(q, 9, 7), pale); q = pg(s, [(-11, -12), (11, -12), (15, -52), (-15, -52)]) - 2; s.lay(q, 6 + dome(q, 13, 14), gold); q = rr(s, 0, -28, 38, 12, 6); s.lay(q, 12 + bev(q, 9, 6), pale); q = pg(s, [(-32, -50), (32, -50), (46, -74), (-46, -74)]) - 3; s.lay(q, 8 + bev(q, 10, 9), gold); q = rr(s, 0, -80, 112, 18, 6); s.lay(q, 10 + bev(q, 9, 7), dark); crownlet(s, 0, 42, .62, 34, pale); return s

# ---- icons, struck in gold: 144 x 144 ----
def icon(f, name, mat=gold): PIECES['i_' + name] = lambda: (lambda s: (f(s, mat), s)[1])(P(144, 144, 40 + len(name)))
def st(s, d, h=12, w=9, z=0, mat=gold): s.lay(d, z + bev(d, h, w), mat)
def sword(s, a, b, m, z=0, k=1.): a, b = np.array(a, float), np.array(b, float); u = (b - a) / np.hypot(*(b - a)); n = np.array([-u[1], u[0]]); L = np.hypot(*(b - a)); g = a + u * L * .27; q = pg(s, [g + n * 7 * k, g + u * L * .6 + n * 6 * k, b, g + u * L * .6 - n * 6 * k, g - n * 7 * k]) - 1; dd = np.abs((s.x - a[0]) * n[0] + (s.y - a[1]) * n[1]); st(s, q, 1, 2, z, iron); s.z = np.where(q < 0, z + 9 * np.clip(1 - dd / (8.5 * k), 0, 1) + 3, s.z); st(s, ln(s, g + n * 19 * k, g - n * 19 * k, 5 * k), 9, 5, z + 4, m); st(s, ln(s, a, g, 4.5 * k), 8, 5, z + 3, leather); st(s, ci(s, *a, 7.5 * k), 10, 7, z + 4, m)
def f_battle(s, m): sword(s, (-46, -50), (50, 54), m, 0, 1.15); sword(s, (46, -50), (-50, 54), m, 9, 1.15)
def f_deck(s, m):
    for i, (x, y, a) in enumerate(((-24, -2, 17), (22, -2, -15), (0, 4, 0))):
        t = math.radians(a); X, Y = s.x - x, s.y - y; s2 = type('q', (), {})(); s2.x, s2.y = X * math.cos(t) + Y * math.sin(t), -X * math.sin(t) + Y * math.cos(t); q = rr(s2, 0, 0, 68, 96, 10); st(s, q, 8, 6, i * 9, m); g = rr(s2, 0, 0, 50, 78, 5); s.lay(g, i * 9 + 5 + 0 * g, navy if i == 2 else lacq, False)
    crownlet(s, 0, 2, .42, 24, pale)
def f_album(s, m): q = rr(s, 2, 0, 100, 116, 12); st(s, q, 12, 7, 0, leather); q = rr(s, 44, 0, 14, 98, 3); st(s, q, 8, 5, 4, paper); [st(s, np.maximum(ln(s, (x * 47, y * 53), (x * 47 - x * 10, y * 53), 9), 0 * s.x - 9), 7, 6, 10, m) for x in (-1, 1) for y in (-1, 1)]; st(s, np.abs(rr(s, 0, 0, 74, 88, 6)) - 2, 4, 2, 11, m); crownlet(s, 0, -2, .56, 14, m)
def f_friend(s, m):
    for x, c, z in ((-26, navy, 0), (26, wine, 6)): st(s, ci(s, x, 22, 24), 20, 22, z, m); q = np.maximum(el(s, x, -52, 40, 56), -(s.y + 54)); st(s, q, 16, 14, z, c); st(s, np.abs(q) - 3, 6, 3, z + 11, m)
def f_gear(s, m): a = np.arctan2(s.y, s.x); r = np.hypot(s.x, s.y); q = r - 46 - 11 * ss(-.35, .35, np.cos(a * 8)); st(s, np.maximum(q, 20 - r), 14, 8, 0, m); g = np.abs(r - 34) - 3; s.lay(g, 9 + 0 * g, lacq, False)
def f_back(s, m): st(s, pg(s, [(-50, 0), (4, 50), (4, 22), (50, 22), (50, -22), (4, -22), (4, -50)]) - 3, 13, 10, 0, m)
def f_close(s, m): st(s, np.minimum(ln(s, (-36, -36), (36, 36), 12), ln(s, (-36, 36), (36, -36), 12)), 13, 11, 0, m)
def f_check(s, m): st(s, np.minimum(ln(s, (-42, -2), (-12, -34), 11), ln(s, (-12, -34), (44, 36), 11)), 13, 11, 0, m)
def f_lock(s, m): st(s, np.maximum(np.abs(np.hypot(s.x, s.y - 14) - 30) - 8, -(s.y - 6)), 11, 8, 0, iron); st(s, rr(s, 0, -24, 92, 70, 14), 14, 10, 4, m); q = np.minimum(ci(s, 0, -16, 9), pg(s, [(-5, -18), (5, -18), (8, -42), (-8, -42)])); s.lay(q, 10 + 0 * q, flatc('#0c0a08', .8), False)
def f_up(s, m): st(s, pg(s, [(0, 54), (52, 0), (24, 0), (24, -50), (-24, -50), (-24, 0), (-52, 0)]) - 3, 14, 11, 0, m)
def f_hp(s, m): st(s, smn(smn(ci(s, -23, 16, 27), ci(s, 23, 16, 27), 6), pg(s, [(-47, 4), (47, 4), (0, -52)]) - 3, 8), 22, 24, 0, lambda s: lacq(s, '#d2352a', .16))
def f_dmg(s, m): sword(s, (-40, -44), (46, 50), m, 0, 1.5)
def f_range(s, m): st(s, np.abs(ci(s, 0, 0, 44)) - 7, 11, 7, 0, m); st(s, ci(s, 0, 0, 13), 12, 11, 0, lambda s: lacq(s, '#d2352a', .16)); [st(s, ln(s, (a * 30, b * 30), (a * 58, b * 58), 6), 11, 6, 4, m) for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1))]
def f_speed(s, m): q = smn(pg(s, [(-22, 50), (12, 50), (12, 2), (50, -14), (54, -38), (-24, -38)]) - 5, ci(s, 36, -22, 18), 8); st(s, q, 16, 16, 0, leather); st(s, rr(s, 14, -45, 90, 12, 5), 11, 6, 2, m); st(s, rr(s, -5, 46, 44, 13, 5), 11, 6, 8, m); [st(s, path(s, [(-18, 24 - i * 17), (-44, 30 - i * 16), (-64 + i * 6, 44 - i * 18)], 9, 6, 2), 10, 7, 8, pale) for i in range(3)]
def f_time(s, m): st(s, np.abs(ci(s, 0, -4, 46)) - 8, 12, 8, 0, m); s.lay(ci(s, 0, -4, 38), 4 + 0 * s.x, paper, False); st(s, ln(s, (0, -4), (0, 22), 4), 6, 4, 6, dark); st(s, ln(s, (0, -4), (16, -14), 4), 6, 4, 6, dark); st(s, rr(s, 0, 56, 22, 16, 5), 12, 7, 0, m)
def f_target(s, m): st(s, pg(s, [(-46, 46), (46, 46), (46, 0), (24, -34), (0, -52), (-24, -34), (-46, 0)]) - 5, 14, 10, 0, m); g = pg(s, [(-46, 46), (46, 46), (46, 0), (24, -34), (0, -52), (-24, -34), (-46, 0)]) + 7; s.lay(g, 9 + 0 * g, navy, False); st(s, ci(s, 0, 4, 15), 12, 13, 8, pale)
def f_count(s, m): [(st(s, ci(s, x, y + 20, 14), 14, 13, z, m), st(s, np.maximum(el(s, x, y - 26, 25, 34), -(s.y - y + 28)), 12, 11, z, m)) for x, y, z in ((-30, 6, 0), (30, 6, 0), (0, -6, 12))]
def f_air(s, m): [st(s, path(s, [(0, -20 - i * 4), (sx * 30, 24 - i * 17), (sx * (66 - i * 9), 36 - i * 22)], 13, 8, 3), 11, 10, i * 3, pale if i == 1 else m) for sx in (-1, 1) for i in range(3)]; st(s, ln(s, (0, 8), (0, -40), 9, 4), 14, 9, 8, m)
def f_music(s, m): st(s, np.minimum(ci(s, -28, -34, 17), ci(s, 32, -24, 17)), 14, 14, 0, m); st(s, np.minimum(ln(s, (-14, -34), (-14, 34), 5), ln(s, (46, -24), (46, 44), 5)), 10, 5, 2, m); st(s, pg(s, [(-19, 40), (51, 54), (51, 32), (-19, 18)]) - 1, 12, 7, 2, m)
def f_sound(s, m): st(s, pg(s, [(-52, 18), (-30, 18), (0, 44), (0, -44), (-30, -18), (-52, -18)]) - 3, 14, 10, 0, m); a = np.abs(np.arctan2(s.y, s.x + 6)); r = np.hypot(s.x + 6, s.y); [st(s, np.maximum(np.abs(r - R) - 6, (a - .8) * 40), 11, 6, 0, m) for R in (32, 56)]
def f_buzz(s, m): st(s, rr(s, 0, 0, 50, 92, 10), 12, 8, 0, m); s.lay(rr(s, 0, 4, 36, 64, 4), 7 + 0 * s.x, navy, False); [st(s, path(s, [(x * 40, 26), (x * 47, 9), (x * 40, -9), (x * 47, -26)], 5), 9, 5, 0, m) for x in (-1, 1)]
def f_eye(s, m): q = np.maximum(ci(s, 0, -44, 72), ci(s, 0, 44, 72)); st(s, q, 14, 10, 0, m); g = np.maximum(ci(s, 0, -44, 62), ci(s, 0, 44, 62)); s.lay(g, 9 + 0 * g, paper, False); st(s, ci(s, 0, 0, 16), 10, 14, 8, navy)
def f_swap(s, m): [st(s, np.minimum(path(s, [(-k * 44, k * 6), (-k * 26, k * 34), (k * 22, k * 32)], 9), pg(s, [(k * 18, k * 56), (k * 54, k * 26), (k * 14, k * 6)]) - 2), 12, 8, 0, m) for k in (-1, 1)]
def f_copy(s, m): [(st(s, rr(s, x, y, 66, 82, 9), 9, 6, z, m), s.lay(rr(s, x, y, 50, 66, 4), z + 6 + 0 * s.x, paper, False)) for x, y, z in ((-16, 12, 0), (16, -12, 10))]
def f_flag(s, m): st(s, ln(s, (-36, -58), (-36, 56), 6), 12, 6, 0, m); q = pg(s, [(-30, 52), (50, 46), (32, 22), (50, -4), (-30, 2)]) - 2; s.lay(q, 6 + bev(q, 7, 5) + 3 * np.sin(s.x * .11), lambda s: (hexc('#ece3cf') * (1 + .1 * s.n2)[..., None], .8, 0.), False)
def f_star(s, m): st(s, pg(s, [(math.sin(i * math.pi / 5) * (58 if i % 2 == 0 else 26), math.cos(i * math.pi / 5) * (58 if i % 2 == 0 else 26) - 3) for i in range(10)]) - 3, 18, 20, 0, m)
for n_, f_ in list(globals().items()):
    if n_.startswith('f_'): icon(f_, n_[2:])

# ---- the name, the table the cards lie on, the bar at the bottom, the Ink itself, a hand that points ----
FONT = '/home/user/fonts/ttf/'
def letters(s, text, font, size, x=0, y=0, track=0, arch=0):  # a word as a shape: minus inside
    k = 2; im = Image.new('L', (s.w * k, s.h * k), 0); d = ImageDraw.Draw(im); f = ImageFont.truetype(font, size * k); W = sum(d.textlength(c, font=f) + track * k for c in text) - track * k; X = s.w * k / 2 + x * k - W / 2
    for c in text: w = d.textlength(c, font=f); t = (X + w / 2 - s.w * k / 2) / (W / 2); d.text((X + w / 2, s.h * k / 2 - y * k + arch * k * t * t), c, font=f, fill=255, anchor='ms'); X += w + track * k
    m = np.asarray(im) > 127; e = (edt(~m) - edt(m)) / k; return blur(e, 1.0)[::k, ::k].astype(np.float32)
@piece
def logo():
    s = P(1200, 470, 51); d = letters(s, 'PARCROWN', FONT + LOGO, 184, 0, -132, 3, 22); o = smn(d - 13, d - 13, 1); s.lay(blur(o, 2), 0 + bev(o, 16, 12), lambda s: gold(s, '#8a5a22', .34)); s.lay(d - 6, 12 + 0 * d, lambda s: lacq(s, '#2a0f08', .3), False); t = ss(-160, 20, s.y)
    s.lay(d, 12 + bev(d, 22, 13), lambda s: (mix(hexc('#d9862a'), hexc('#ffd676'), t[..., None]) * (1 + .1 * s.n1)[..., None], .2 + .1 * ss(-.2, .5, s.n2), 1.), False)
    crownlet(s, 0, 146, 1.75, 6, gold); q = pg(s, [(a * 1.75, b * 1.75 + 146) for a, b in ((-44, -14), (44, -14), (52, 24), (27, 6), (0, 36), (-27, 6), (-52, 24))]) + 7; s.lay(q, 13 + dome(q, 7, 20), lambda s: lacq(s, '#2f7bf5', .16), False); q = rr(s, 0, 146 - 47, 162, 23, 9); s.lay(q, 18 + bev(q, 8, 8), pale); [s.lay(q := el(s, a, 146 - 48, 10, 7), 24 + dome(q, 8, 8), lambda s: lacq(s, '#dd3a28', .18)) for a in (-54, 0, 54)]
    for x in (-1, 1): q = path(s, [(x * 108, 112), (x * 190, 126), (x * 262, 104), (x * 330, 112 - 26)], 5.5, 8, 1.6); st(s, q, 10, 5, 2, gold); q = path(s, [(x * 150, 122), (x * 196, 148), (x * 236, 146), (x * 232, 132)], 4, 8, 1.6); st(s, q, 8, 4, 2, gold)
    return s
@piece
def table():  # dark old oak
    s = P(824, 1784, 61); rng = np.random.default_rng(4); xs = [-412]; 
    while xs[-1] < 412: xs.append(xs[-1] + rng.uniform(118, 196))
    y = s.y / 60; wob = 5 * fbm(np.stack([s.y.ravel() / 160, np.zeros(s.w * s.h), np.zeros(s.w * s.h)], 1).astype(np.float32), 1, 3, 9).reshape(s.h, s.w)
    z = np.zeros((s.h, s.w), np.float32); c = np.zeros((s.h, s.w, 3), np.float32); ro = np.zeros((s.h, s.w), np.float32)
    for i in range(len(xs) - 1):
        a, b = xs[i] + wob * (.5 + .3 * i), xs[i + 1] + wob * (.5 + .3 * (i + 1)); m = (s.x >= a) & (s.x < b); u = (s.x - (a + b) / 2) / 60; ky, kx = rng.uniform(-12, 12), rng.uniform(-.5, .5); kn = np.exp(-(((u - kx) / .30) ** 2 + ((y - ky) / .55) ** 2)); q = np.stack([(u + kn * .9 * np.sign(u - kx)).ravel() * 3.6 + i * 7, y.ravel() * .13 + i * 3, np.full(s.w * s.h, i * 5.)], 1).astype(np.float32)
        g = fbm(q, 1.4, 5, 20 + i).reshape(s.h, s.w); r_ = np.abs(np.sin((g * 5.5 + u * 1.3 + kn * 5) * 3.1)); fi = noise(q * V(9, 3, 1), 3, 60 + i).reshape(s.h, s.w); e = np.minimum(s.x - a, b - s.x); base = hexc(('#5a3a22', '#4c3120', '#63432a', '#533420')[i % 4]) * rng.uniform(.85, 1.1)
        z = np.where(m, 7 * ss(0, 7, e) + 2.2 * g + 1.6 * r_ - 2.2 * np.clip(fi - .15, 0, 1) - 3 * kn, z); cc = base * (1 - .42 * (1 - r_) - .35 * np.clip(fi, 0, 1) - .6 * kn + .25 * g)[..., None]; cc = cc * mix(.35, 1, ss(0, 9, e))[..., None]; c = np.where(m[..., None], cc, c); ro = np.where(m, .46 + .25 * (1 - r_), ro)
    v = np.hypot(s.x / 560 + .22, (s.y - 260) / 1180); s.z = z.astype(np.float32); s.c = np.clip(c * mix(1.0, .22, ss(.15, 1.0, v))[..., None], 0, 1).astype(np.float32); s.r = ro.astype(np.float32); s.d = np.full((s.h, s.w), -9, np.float32); return s
@piece
def nav():  # under the three doors of the game: 1236 x 270
    W, H = 1236, 270; s = P(W, H, 62); d = np.maximum(s.y - (H / 2 - 22), np.abs(s.x) - W / 2 - 40); s.lay(d, bev(d, 14, 12), gold, False); g = d + 17; s.lay(g, 9 + 1.2 * s.n1, leather, False); q = np.abs(d + 27) - 1.6; s.lay(q, 9 + bev(q, 2.6, 1.8), lambda s: gold(s, '#a87b34', .36))
    for x in (-206, 206): q = np.maximum(np.abs(s.x - x) - 2.4, np.abs(s.y + 10) - 82); s.lay(q, 9 + bev(q, 4, 3), lambda s: gold(s, '#8d6632', .36)); q = pg(s, [(x - 9, -10), (x, 4), (x + 9, -10), (x, -24)]) - 1; s.lay(q, 9 + bev(q, 7, 6), pale)
    return s
@piece
def tabon():  # behind the door you are in: 400 x 220
    s = P(400, 220, 63); d = rr(s, 0, 0, 384, 200, 22); s.lay(d, bev(d, 10, 8), gold, False); g = rr(s, 0, 0, 364, 180, 14); s.lay(g, 5 + 1.0 * s.n1, lambda s: (mix(hexc('#1b3f8f'), hexc('#0c1f4e'), ss(-90, 90, s.y)[..., None]) * (1 + .3 * s.n1 + .15 * s.fine)[..., None], .5, 0.), False); return s
@piece
def inkfill():  # what is in the tube, repeating along x: 376 x 60
    s = P(376, 60, 64); a = s.x / 376 * 2 * np.pi; q = np.stack([np.cos(a).ravel() * 1.6, np.sin(a).ravel() * 1.6, s.y.ravel() / 34], 1).astype(np.float32); f = fbm(q, 1.6, 4, 5).reshape(s.h, s.w); g = f; d = np.abs(s.y) - 30; k = np.sqrt(np.clip(1 - (s.y / 31) ** 2, 0, 1)); s.lay(d, 24 * k + 1.5 * f, lambda s: (mix(hexc('#0a2a86'), hexc('#3f97ff'), np.clip(.45 + .8 * f + .25 * s.y / 30, 0, 1)[..., None]), .1, 0.), False); s.d = np.full((s.h, s.w), -9, np.float32); return s
@piece
def hand():  # a gauntlet that shows what to do, its finger tip at the top left
    s = P(240, 270, 65); M = lambda s: gold(s, '#f0c878', .26); cu = lambda s: lacq(s, '#2456b8', .3)
    q = pg(s, [(-8, -58), (72, -40), (86, -104), (4, -114)]) - 8; st(s, q, 24, 24, 0, cu); q = ln(s, (-12, -62), (78, -44), 13); st(s, q, 30, 12, 0, M)
    q = smn(el(s, 32, -14, 50, 44), rr(s, 28, -30, 74, 50, 18), 14); st(s, q, 32, 34, 0, paper2)
    for i, (x, y) in enumerate(((66, 10), (48, 26), (24, 34))): q = ln(s, (x - 6, y - 28), (x, y), 15); st(s, q, 36 - i * 1, 15, 4 + i * 3, paper2)
    q = path(s, [(-2, -2), (-30, 36), (-56, 80)], 18, 6, 15); st(s, q, 34, 16, 12, paper2); q = path(s, [(8, -34), (-18, -14), (-30, 6)], 16, 6, 13); st(s, q, 30, 14, 16, paper2); return s
def paper2(s): return hexc('#f4e2c0') * (1 + .10 * s.n1 + .05 * s.fine)[..., None], .5, 0.0
LOGO = 'eczar-800.ttf'

def studio():
    w = bpy.data.worlds.new('w'); bpy.context.scene.world = w; n, l = nodes(w); H, W = 256, 512; v, u = np.mgrid[0:H, 0:W]; el_ = (v + .5) / H * np.pi - np.pi / 2; az = (u + .5) / W * 2 * np.pi - np.pi  # Blender: +x at the middle, z up
    d = np.stack([np.cos(el_) * np.cos(az), -np.cos(el_) * np.sin(az), np.sin(el_)], -1)
    g = lambda dx, dy, dz, sharp: np.clip((d * (np.array([dx, dy, dz]) / np.linalg.norm([dx, dy, dz]))).sum(-1), 0, 1) ** sharp  # x right, y up, z to the eye
    e = .12 + .95 * g(0, .42, 1, 5)[..., None] * np.array([1, .93, .82]) + 6.5 * g(-.5, .8, .6, 24)[..., None] * np.array([1, .95, .86]) + 1.7 * g(.95, .25, .35, 30)[..., None] * np.array([.75, .86, 1]) + .5 * g(0, -1, .4, 6)[..., None] * np.array([1, .72, .45]) + 1.3 * g(0, 1, .15, 40)[..., None]
    im = bpy.data.images.new('env', W, H, float_buffer=True); q = np.concatenate([e, np.ones((H, W, 1))], 2).astype(np.float32); im.pixels.foreach_set(q.ravel()); im.update(); t = n.new('ShaderNodeTexEnvironment'); t.image = im; l.new(t.outputs[0], n['Background'].inputs[0]); n['Background'].inputs[1].default_value = 1.0; return w
def cast(name, spp=48, sh=True):
    s = PIECES[name](); clear(); h, w = s.h, s.w; keep = s.d < 2.5; n = np.arange(w * h, dtype=np.int32).reshape(h, w); f = np.stack([n[:-1, :-1], n[1:, :-1], n[1:, 1:], n[:-1, 1:]], -1).reshape(-1, 4); k = keep.ravel()[f].all(1); f = f[k]; used = np.unique(f); re = np.full(w * h, -1, np.int32); re[used] = np.arange(len(used)); f = re[f]
    v = np.stack([s.x.ravel(), s.y.ravel(), s.z.ravel()], 1)[used] / 100; dat = np.stack([np.clip(s.r, .03, 1), s.m, 0 * s.m, s.g], -1).reshape(-1, 4)[used]
    o = meshobj(name, np.stack([v[:, 0], v[:, 1], v[:, 2]], 1), f, np.clip(s.c, .002, 1).reshape(-1, 3)[used].astype(np.float32), dat, fortmat('m')); studio()
    sun((-.45, .8, .9), 2.2, (1, .95, .86), 6); cm = cam((0, 0, 30), (0, 0, 0), 20, w, h); cm.data.type = 'ORTHO'; cm.data.ortho_scale = max(w, h) / 100; cm.data.sensor_fit = 'AUTO'; cycles(spp, True, 4); sc = bpy.context.scene; sc.render.film_transparent = True; sc.render.image_settings.color_mode = 'RGBA'; render(f'{R_}/{name}.png')
    im = np.asarray(Image.open(f'{R_}/{name}.png').convert('RGBA')).astype(np.float32) / 255; a = np.clip(.5 - s.d, 0, 1); rgb = im[..., :3]; solid_ = im[..., 3] > .5; 
    if not solid_.all(): i = edt(~solid_, return_distances=False, return_indices=True); rgb = rgb[i[0], i[1]]
    L_ = np.clip(rgb, 0, 1) ** 2.2 * 1.55; L_ = L_ * (1 + L_ / 3.2) / (1 + L_ * .62); rgb = np.clip(L_, 0, 1) ** (1 / 2.2)
    if sh: q = blur(np.concatenate([a[:5] * 0, a[:-5]]), 4) * .55; A2 = a + (1 - a) * q; rgb = np.where(A2[..., None] > 1e-3, rgb * a[..., None] / np.maximum(A2, 1e-3)[..., None], 0); a = A2
    Image.fromarray((np.concatenate([rgb, a[..., None]], 2) * 255 + .5).astype(np.uint8)).save(f'{R_}/{name}.png'); print(name, w, h, flush=True)
if __name__ == '__main__':
    want = [x for x in PIECES] if len(sys.argv) < 2 or sys.argv[1] == 'all' else sys.argv[1].split(',')
    for n in want: cast(n, int(sys.argv[2]) if len(sys.argv) > 2 else 48)
