# Paints the picture sheet all sparks, smoke, fire, leaves and cracks are cut from (work/fx/fx.png), and the water's ripple picture.
import numpy as np, os, math
from PIL import Image
from scipy.ndimage import gaussian_filter as gf, map_coordinates as mc, distance_transform_edt as edt
C = 128; N = 8; R = np.random.default_rng(7); L = np.zeros((C * N, C * N), np.float32); A = np.zeros_like(L)
yy, xx = np.mgrid[0:C, 0:C]; X = (xx + 0.5) / C * 2 - 1; Y = 1 - (yy + 0.5) / C * 2; RR = np.hypot(X, Y); TH = np.arctan2(Y, X)
def put(i, l, a, w=1, h=1): y, x = divmod(i, N); L[y * C:(y + h) * C, x * C:(x + w) * C] = np.clip(l, 0, 1); A[y * C:(y + h) * C, x * C:(x + w) * C] = np.clip(a, 0, 1)
def ss(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def noise(sz, f, seed, oct=4, per=False):
    r = np.random.default_rng(seed); o = np.zeros((sz, sz)); amp = 1; tot = 0
    for k in range(oct):
        n = max(2, int(f * 2 ** k)); g = r.random((n, n)); g = np.pad(g, ((0, 3), (0, 3)), mode='wrap'); c = np.arange(sz) / sz * n; o += amp * mc(g, np.meshgrid(c + (0 if per else 0.5), c + (0 if per else 0.5), indexing='ij'), order=3, mode='wrap' if not per else 'nearest')[:sz, :sz]; tot += amp; amp *= 0.5
    return o / tot
def pn(sz, f, seed, oct=4):  # tiles seamlessly
    r = np.random.default_rng(seed); o = np.zeros((sz, sz)); amp = 1; tot = 0
    for k in range(oct):
        n = int(f * 2 ** k); g = r.random((n, n)); g = np.pad(g, 4, mode='wrap'); c = np.arange(sz) / sz * n + 4; o += amp * mc(g, np.meshgrid(c, c, indexing='ij'), order=3); tot += amp; amp *= 0.5
    return o / tot
G = 112; vz, vy, vx = np.meshgrid(*[np.linspace(-1, 1, G)] * 3, indexing='ij')  # a cloud is a real volume here: lumps, torn by noise, lit from the upper left, shadowing itself
def n3(f, seed, oct=4):
    r = np.random.default_rng(seed); o = np.zeros((G, G, G), np.float32); amp = 1; tot = 0
    for k in range(oct): n = int(f * 2 ** k) + 4; c = np.linspace(1.2, 1.2 + f * 2 ** k, G); g = r.random((n, n, n)).astype(np.float32); o += amp * (1 - np.abs(mc(g, np.meshgrid(c, c, c, indexing='ij'), order=2, mode='wrap') * 2 - 1) if k else mc(g, np.meshgrid(c, c, c, indexing='ij'), order=2, mode='wrap')); tot += amp; amp *= 0.55
    return o / tot
def cloud(P, rs, W, tear, hard, dens):
    D = np.full((G, G, G), -9.0, np.float32)
    for (px, py, pz), r in zip(P, rs): D = np.maximum(D, 1 - np.sqrt((vx - px) ** 2 + (vy - py) ** 2 + (vz - pz) ** 2) / r)
    d = ss(0, hard, D + (W - 0.62) * tear) * ss(0.98, 0.80, np.sqrt(vx * vx + vy * vy + vz * vz)); tau = np.zeros_like(d); sx, sy, sz = -0.56, 0.62, 0.55; st = 5
    for k in range(1, 11): a = [int(round(v * k * st)) for v in (sz, sy, sx)]; q = np.zeros_like(d); S = [slice(max(0, -v), G - max(0, v)) for v in a]; T = [slice(max(0, v), G - max(0, -v)) for v in a]; q[tuple(S)] = d[tuple(T)]; tau += q
    step = 2 / G; sun = np.exp(-tau * st * step * dens * 0.55); sky = 0.5 + 0.5 * vy; dt = d * dens * step; Tv = np.exp(-np.cumsum(dt[::-1], 0))[::-1]; w = Tv * (1 - np.exp(-dt)); al = w.sum(0); l = (w * (0.29 + 0.17 * sky + 0.62 * sun)).sum(0) / np.maximum(al, 1e-3); ix = edt(al < 0.03, return_distances=False, return_indices=True); l = l[ix[0], ix[1]]
    z = np.linspace(G - 1, 0, C); x = np.linspace(0, G - 1, C); m = np.meshgrid(z, x, indexing='ij'); return mc(l, m, order=1), mc(al, m, order=1)
def heap(seed, n, wide, high, size): r = np.random.default_rng(seed); a = r.random(n) * 6.283; d = np.sqrt(r.random(n)); return np.stack([np.cos(a) * d * wide, (r.random(n) * 2 - 1) * high, np.sin(a) * d * wide], 1), size * (0.55 + 0.55 * r.random(n))
P0, r0 = heap(47, 40, 0.62, 0.48, 0.27); W3 = n3(6, 21); W4 = n3(6, 22)
for k in range(8): q = k / 7; l, a = cloud(P0 * (0.72 + 0.50 * q), r0 * (1.05 + 0.22 * q), W3 * (1 - q) + W4 * q, 1.2 + 1.9 * q, 0.24 + 0.36 * q, 12 - 8 * q); put(k, l, a)
for k in range(8):  # fire, eight pictures that follow each other
    q = k / 8; s = 256; n1 = pn(s, 4, 3, 4); n2 = pn(s, 9, 5, 3); off = q; v = (yy / C * 0.62 + off) % 1; u = (xx / C * 0.62) % 1; f = mc(n1, [v * s, u * s], order=1, mode='wrap') * 0.62 + mc(n2, [((v + off) % 1) * s, u * s], order=1, mode='wrap') * 0.38; hgt = (Y + 1) / 2; wob = (mc(n1, [((hgt * 0.4 + off) % 1) * s, np.full_like(u, 0.3) * s], order=1, mode='wrap') - 0.5) * 0.9 * hgt; w = 0.78 * (1 - hgt) ** 0.55 * (0.35 + ss(0, 0.16, hgt)) ; d = 1 - np.abs(X + wob) / np.maximum(w, 1e-3); b = np.clip(d, 0, 1) * 1.15 + (f - 0.5) * 1.5 - hgt * 0.42; a = ss(0.10, 0.34, b) * ss(0.0, 0.08, hgt) * ss(1, 0.9, hgt) * ss(0.95, 0.7, np.abs(X)); put(8 + k, ss(0.12, 0.95, b), a)
for k in range(4): l, a = cloud(*heap(60 + k * 7, 30, 0.70, 0.40, 0.29), n3(6, 31 + k), 1.7, 0.40, 7.5); put(16 + k, l, a)
g = np.exp(-RR * RR * 5.5) * ss(1, 0.8, RR); put(20, np.ones_like(g), g)
st = np.exp(-np.abs(Y) * 26) * np.exp(-X * X * 5) + np.exp(-RR * RR * 90); put(21, np.ones_like(g), np.clip(st, 0, 1) * ss(1, 0.85, RR))
put(22, np.ones_like(g), np.exp(-((RR - 0.80) / 0.045) ** 2) + 0.28 * ss(0.35, 0.8, RR) * ss(0.86, 0.80, RR)); W = noise(C, 9, 91, 4); put(23, 0.75 + 0.25 * W, np.exp(-((RR - 0.70 - (W - 0.5) * 0.14) / 0.12) ** 2) * ss(1, 0.9, RR) * (0.5 + W * 0.7))
def arc(r0, th, t0, t1, seed): t = (TH - t0) % (2 * math.pi) / (t1 - t0); w = th * np.sin(np.clip(t, 0, 1) * math.pi) ** 0.7 * (0.25 + 0.75 * np.clip(t, 0, 1)); ins = (t < 1); d = (r0 - RR) / np.maximum(w, 1e-3); st = noise(C, 14, seed, 2); a = ins * ss(-0.02, 0.10, d) * ss(1.0, 0.25, d) * (0.55 + 0.45 * np.clip(t, 0, 1)); return 0.65 + 0.35 * ss(0.4, 0.0, d), a * (0.75 + 0.5 * st)
put(24, *arc(0.94, 0.42, -0.35, 2.9, 1)); put(25, *arc(0.94, 0.20, 0.2, 2.6, 2))
def leaf(cv, wd, seed): xc = X - cv * (Y * Y - 0.4); w = wd * np.clip(1 - Y * Y / 0.72, 0, 1) ** 0.8 * (1 + 0.18 * Y); a = ss(0, 0.03, w - np.abs(xc)); vein = np.exp(-(xc / 0.018) ** 2) + 0.55 * np.exp(-((((Y + np.abs(xc) * 0.9) * 7) % 1 - 0.5) / 0.10) ** 2); return 0.55 + 0.28 * ss(-wd, wd, xc) + 0.16 * (noise(C, 8, seed) - 0.5) + 0.22 * np.clip(vein, 0, 1), a
put(26, *leaf(0.28, 0.34, 3)); put(27, *leaf(-0.2, 0.22, 4))
bq = X - 0.16 * np.sin(Y * 2.2); w = 0.24 * np.clip(1 - (Y - 0.12) ** 2 / 0.70, 0, 1) ** 0.6; barb = 0.5 + 0.5 * np.sin((Y * 1.0 + np.abs(bq) * 1.4) * 60); a = ss(0, 0.03, w - np.abs(bq)) * (0.7 + 0.3 * barb) * (Y > -0.62) + np.exp(-(bq / 0.022) ** 2) * (np.abs(Y) < 0.9); put(28, 0.72 + 0.2 * barb + 0.3 * np.exp(-(bq / 0.02) ** 2), a)
pt = leaf(0.10, 0.5, 9); put(29, 0.8 + 0.2 * Y, ss(0, 0.05, 0.62 - np.hypot(X * (1.35 - 0.3 * Y), Y)))
dr = np.where(Y < 0, np.hypot(X, Y / 1.0), np.hypot(X * (1 + 1.6 * np.clip(Y, 0, 1)), Y * 0.72)); put(30, 0.55 + 0.45 * ss(0.2, 0.0, np.hypot(X + 0.12, Y + 0.05)) + 0.3 * ss(0.3, 0.45, dr), ss(0.52, 0.42, dr) * (0.55 + 0.45 * ss(0.15, 0.5, dr)))
cr = np.zeros((C, C)); cl = np.ones((C, C)) * 0.8
for k in range(26):
    t = R.random(); th = (R.random() - 0.5) * 2.1; r0 = 0.12; ln = 0.35 + 0.75 * R.random(); s = np.linspace(0, 1, 40); px = (np.sin(th) * ln * s) * 0.9; py = -0.62 + np.cos(th) * ln * 1.5 * s - 0.55 * s * s; wd = 0.06 * (1 - s) + 0.018 + 0.05 * (s > 0.93)
    for a_, b_, c_ in zip(px, py, wd): cr = np.maximum(cr, ss(c_, c_ * 0.4, np.hypot(X - a_, Y - b_)))
put(31, 0.7 + 0.3 * noise(C, 12, 5), cr)
def chip(seed, sx=1.0):
    r = np.random.default_rng(seed); m = np.full((C, C), 9.0); l = np.zeros((C, C)); th = np.sort(r.random(6) * 6.283); d = 0.42 + 0.22 * r.random(6); lit = 0.42 + 0.5 * (0.5 + 0.5 * np.cos(th - 2.2))
    q = np.stack([dd - (X * 1.35 * sx * math.cos(t) + Y * 1.35 * math.sin(t)) for t, dd in zip(th, d)]); mn = q.min(0); ar = q.argmin(0); l = np.where(mn > 0.16, 0.92, lit[ar]); return gf(l, 0.7) * (0.85 + 0.3 * noise(C, 10, seed + 3)), ss(0, 0.03, mn)
put(32, *chip(11)); put(33, *chip(17)); put(34, *chip(31)); put(35, *chip(29, 3.6))
W = noise(C, 5, 33, 3); d = RR - (W - 0.5) * 0.35; put(36, 0.16 + 0.75 * ss(0.22, 0.02, np.hypot(X + 0.2, Y - 0.24)) + 0.2 * ss(0.4, 0.62, d), ss(0.66, 0.60, d))
sp = ss(0.40, 0.34, RR - (W - 0.5) * 0.3)
for k in range(16):
    t = R.random() * 6.283; ln = 0.5 + 0.42 * R.random(); w0 = 0.05 + 0.03 * R.random()
    for s in np.linspace(0.2, 1, 26): sp = np.maximum(sp, ss(1.0, 0.6, np.hypot(X - math.cos(t) * ln * s, Y - math.sin(t) * ln * s) / (w0 * (1.25 - s) + (0.045 if s > 0.96 else 0))))
put(37, 0.2 + 0.25 * W, sp); cn = ss(0.80, 0.77, RR); rim = np.exp(-((RR - 0.68) / 0.05) ** 2); cw = np.exp(-((np.abs(X) - 0.0) / 0.04) ** 2) * (np.abs(Y) < 0.35); put(38, 0.55 + 0.35 * np.clip((X * -0.5 + Y * 0.6), -1, 1) + 0.25 * rim, cn)
gl = np.exp(-np.abs(X * Y) * 210) * np.exp(-RR * 3.4) * 1.6 + np.exp(-RR * RR * 60); put(39, np.ones_like(gl), gl * ss(1, 0.8, RR))
def crater(seed, n=34):  # ground broken into tilted plates by a blow: wide gaps in the middle, hair cracks at the rim
    r = np.random.default_rng(seed); th = r.random(n) * 6.283; d = 0.08 + 0.95 * r.random(n) ** 0.75; P = np.stack([np.cos(th) * d, np.sin(th) * d], 1); wx, wy = (noise(C, 9, seed + 1, 3) - 0.5) * 0.22, (noise(C, 9, seed + 2, 3) - 0.5) * 0.22
    D = np.stack([np.hypot(X + wx - p[0], Y + wy - p[1]) for p in P]); o = np.argsort(D, 0); d1, d2 = np.take_along_axis(D, o[:1], 0)[0], np.take_along_axis(D, o[1:2], 0)[0]; ed = d2 - d1; rr = RR + (noise(C, 5, seed + 3, 3) - 0.5) * 0.5
    reach = np.clip(1 - rr / 0.88, 0, 1); w = 0.012 + 0.10 * reach ** 1.6; gap = ss(w, w * 0.45, ed) * ss(0.90, 0.62, rr); tilt = r.random(n)[o[0]]; q = P[o[0]]; face = (X - q[..., 0]) * -0.5 + (Y - q[..., 1]) * 0.86; lip = ss(w * 2.6 + 0.02, w, ed) * (1 - gap) * ss(0.02, 0.10, face) * ss(0.85, 0.4, rr)
    plate = ss(0.72, 0.30, rr) * (0.16 + 0.34 * np.abs(tilt - 0.45)); l = np.where(tilt > 0.45, 0.62, 0.14); al = plate; l = l * (1 - lip) + 0.88 * lip; al = np.maximum(al, lip * 0.5); l = l * (1 - gap) + 0.05 * gap; al = al * (1 - gap) + 0.9 * gap
    return l, al * ss(1, 0.9, RR)
put(40, *crater(12)); W = noise(C, 6, 44, 4); put(41, 0.05 + 0.2 * W, ss(0.98, 0.2, RR + (W - 0.5) * 0.7) * 0.9)
fo = noise(C, 12, 47, 3); put(42, np.ones_like(fo), (np.exp(-((RR - 0.78) / 0.06) ** 2) * (0.4 + fo) + 0.55 * np.exp(-((RR - 0.52) / 0.045) ** 2) * fo) * ss(1, 0.92, RR))
cl = sum(np.exp(-((X - o - 0.18 * (Y + 0.1) ** 2 * 1.2) / (0.055 * np.clip(1 - Y * Y / 0.75, 0.01, 1))) ** 2) * (np.abs(Y) < 0.86) for o in (-0.42, -0.04, 0.34)); put(43, np.ones_like(cl), cl)
bt = np.zeros((C, C))
for s in (-1, 1):
    for k in range(7): t = math.pi / 2 * s + (k - 3) * 0.33; bt = np.maximum(bt, ss(0.14, 0.02, np.hypot(X - math.cos(t) * 0.62, Y - math.sin(t) * 0.55)))
put(44, np.ones_like(bt), bt); W = noise(C, 9, 50, 4); st = gf(np.random.default_rng(51).random((C, C)), (9, 1.2)); st = (st - st.min()) / np.ptp(st); ex = np.abs(X) + (W - 0.5) * 0.34; put(46, np.clip(0.55 + 0.7 * (st - 0.5) + 0.5 * np.exp(-((ex - 0.70) / 0.07) ** 2), 0, 1), ss(0.80, 0.56, ex) * np.exp(-Y * Y * 5) * ss(1, 0.85, np.abs(Y)) * (0.55 + 0.45 * st)); put(45, np.ones_like(g), ss(0.7, 0.5, RR) * 0.9)
def bolt(seed, h=256):  # one crooked stroke broken into ever smaller kinks, thick and thin along its way, with forked side branches
    r = np.random.default_rng(seed); yy2, xx2 = np.mgrid[0:h, 0:C]; x = (xx2 + 0.5) / C * 2 - 1; y = yy2 / h * 4; m = np.zeros((h, C)); gl = np.zeros((h, C)); hot = np.zeros((h, C))
    def crook(a, b, amp, lv):
        P = [np.array(a, float), np.array(b, float)]
        for q in range(lv):
            O = [P[0]]
            for a_, b_ in zip(P[:-1], P[1:]): d = b_ - a_; n = np.array([-d[1], d[0]]) / (np.hypot(*d) + 1e-9); O += [a_ + d * r.uniform(0.36, 0.64) + n * amp * r.choice([-1, 1]) * r.uniform(0.45, 1.0), b_]
            P = O; amp *= 0.52
        return P
    def line(P, w0, w1, g):
        nonlocal m, gl, hot
        n = len(P) - 1; wv = 1 + 0.38 * np.interp(np.linspace(0, 6, n + 1), np.arange(7), r.uniform(-1, 1, 7))
        for k in range(n):
            (ax, ay), (bx, by) = P[k], P[k + 1]; dx, dy = bx - ax, by - ay; t = np.clip(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy + 1e-9), 0, 1); d = np.hypot(x - ax - dx * t, y - ay - dy * t); u = (k + t) / n; w = (w0 + (w1 - w0) * u) * (wv[k] + (wv[k + 1] - wv[k]) * t)
            m = np.maximum(m, ss(w, w * 0.45, d)); hot = np.maximum(hot, ss(w * 0.75, 0, d)); gl = np.maximum(gl, (np.exp(-d * 9.0) * 0.55 + np.exp(-d * 3.6) * 0.34) * g * (1 - 0.5 * u if g < 1 else 1))
    x0 = r.uniform(-0.3, 0.3); mid = [np.array((x0, -0.1)), np.array((-x0 * 0.6 + r.uniform(-0.18, 0.18), 1.35)), np.array((x0 * 0.55 + r.uniform(-0.2, 0.2), 2.6)), np.array((0, 4.0))]; M = []
    for a, b in zip(mid[:-1], mid[1:]): M += crook(a, b, 0.24, 4)[:-1]
    M += [mid[-1]]; line(M, 0.098, 0.066, 1)
    for k in sorted(r.choice(np.arange(5, len(M) - 14), 6, replace=False)):
        q = M[k]; s0 = 1 if r.random() < 0.5 - q[0] * 0.6 else -1; L_ = r.uniform(0.45, 1.15); e = (np.clip(q[0] + s0 * L_ * r.uniform(0.35, 0.62), -0.88, 0.88), q[1] + L_ * r.uniform(0.6, 0.95)); B = crook(q, e, 0.09, 3); line(B, 0.040, 0.010, 0.62)
        if r.random() < 0.7: q2 = B[3]; line(crook(q2, (np.clip(q2[0] - s0 * L_ * 0.18, -0.88, 0.88), q2[1] + L_ * 0.42), 0.05, 2), 0.022, 0.007, 0.4)
    return 0.40 + 0.35 * m + 0.25 * hot, np.clip(m + gl * 0.8, 0, 1) * ss(1, 0.78, np.abs(x)) * ss(0, 0.25, y)
for k in range(4): put(48 + k, *bolt(100 + k), 1, 2)
bm = np.exp(-(X / (0.30 + 0.25 * (1 - (Y + 1) / 2))) ** 2 * 3) * ss(-1, -0.4, Y) * ss(1, 0.5, Y); put(52, np.ones_like(bm), bm * (0.7 + 0.5 * noise(C, 5, 61)))
s5 = np.cos(math.pi / 5) / np.cos((TH - math.pi / 2 + math.pi / 5) % (2 * math.pi / 5) - math.pi / 5) * 0.0 + (0.72 - 0.30 * np.abs(((TH - math.pi / 2) / (2 * math.pi / 5) % 1) - 0.5) * 2 * 0); tt = np.abs(((TH - math.pi / 2) / (2 * math.pi / 5) + 0.5) % 1 - 0.5) * 2; sr = 0.80 / (1 + 1.05 * tt); put(53, 0.7 + 0.3 * ss(0.5, 0, RR), ss(0.0, 0.04, sr - RR))
W = noise(C, 7, 66, 4); put(54, 0.4 + 0.6 * W, ss(0.62, 0.5, RR + (W - 0.5) * 0.6)); put(55, np.ones_like(g), np.exp(-RR * RR * 26))
sm = [noise(C, 4, 70 + k, 3) for k in range(1)]; put(60, np.zeros_like(g), ss(0.95, 0.15, RR)); rg = np.exp(-((RR - 0.90) / 0.022) ** 2) + 0.6 * np.exp(-((RR - 0.83) / 0.010) ** 2) + np.exp(-((RR - 0.865) / 0.03) ** 2) * (np.abs(((TH / (2 * math.pi) * 24) % 1) - 0.5) < 0.10); put(61, np.ones_like(rg), np.clip(rg, 0, 1) + 0.10 * ss(0.92, 0.88, RR) * (0.4 + 0.6 * RR))
ch = ss(0.13, 0.09, np.abs(Y + np.abs(X) * 0.75 - 0.25)) * (np.abs(X) < 0.62); put(62, np.ones_like(ch), ch); put(63, np.ones_like(g), np.ones_like(g))
put(47, 0.7 + 0.3 * Y, ss(0.55, 0.45, RR) * (0.35 + 0.65 * ss(0.2, 0.5, RR)) + ss(0.10, 0.03, np.hypot(X + 0.18, Y - 0.2)))   # bubble
O = os.path.dirname(os.path.abspath(__file__)) + '/../../work/fx/'; im = np.stack([L, L, L, A], -1); Image.fromarray((np.clip(im, 0, 1) * 255 + 0.5).astype(np.uint8)).save(O + 'fx.png')
pv = np.stack([L * A * 0.9 + 0.12 * (1 - A)] * 3, -1); Image.fromarray((np.clip(pv, 0, 1) * 255).astype(np.uint8)).save(O + 'fx_look.png')
# Water: slope x, slope y, foam cells, light net.
S = 256; h = pn(S, 4, 11, 4) + 0.5 * pn(S, 11, 12, 3); gx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)); gy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)); k = 0.5 / max(np.abs(gx).max(), np.abs(gy).max()) * 0.95
def cells(n, seed): r = np.random.default_rng(seed); P = r.random((n, 2)) * S; P = np.concatenate([P + [a * S, b * S] for a in (-1, 0, 1) for b in (-1, 0, 1)]); y, x = np.mgrid[0:S, 0:S]; d = np.sort(np.stack([np.hypot(x - p[0], y - p[1]) for p in P if -90 < p[0] < S + 90 and -90 < p[1] < S + 90]), 0); return d[0], d[1]
wob = [(pn(S, 5, 21) - 0.5) * 26, (pn(S, 5, 22) - 0.5) * 26]; a1, a2 = cells(46, 3); e = np.clip(1 - (a2 - a1) / 7, 0, 1); yy2, xx2 = np.mgrid[0:S, 0:S]; foam = mc(np.pad(e, 32, mode='wrap'), [yy2 + 32 + wob[0], xx2 + 32 + wob[1]], order=1) * (0.55 + 0.6 * pn(S, 9, 31)); b1, b2 = cells(30, 8); e = np.exp(-(b2 - b1) / 5.0); net = mc(np.pad(e, 32, mode='wrap'), [yy2 + 32 + wob[1] * 1.3, xx2 + 32 - wob[0] * 1.3], order=1)
w = np.stack([0.5 + gx * k, 0.5 + gy * k, foam, net], -1); Image.fromarray((np.clip(w, 0, 1) * 255 + 0.5).astype(np.uint8)).save(O + 'water.png'); Image.fromarray((np.clip(np.concatenate([w[..., 0], w[..., 2], w[..., 3]], 1), 0, 1) * 255).astype(np.uint8)).save(O + 'water_look.png')
