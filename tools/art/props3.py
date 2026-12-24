# Things that stand on Lantern Row, the canal quarter at night: python3 props3.py name[,name] [coarser] -> work/props/name.npz
import sys, os, math; sys.path.insert(0, __file__.rsplit('/', 1)[0])
from props2 import *
CREAM, INK = '#cfc3a8', '#1c1a18'
def brick(sd, md, lt, dk='#241812'): return blocks('box', bh=0.088, bw=0.21, sd=sd, pal=(dk, md, lt), rel=0.007, mos=0, fine=1.8)
def turned(m): s = lambda P: P[:, [2, 1, 0]]; return lambda P, N, q: m(s(P), s(N), q)
def pane(u, x, y, z, w, h, k, rs, trim, shut=None, nx=2, ny=3):  # a sash window: lit glass, white bars, a sill, sometimes shutters
    u.add(box((x, y, z - 0.02), (w, h, 0.03), 0.004), 'b', glow(('#ffb556', '#ffc673', '#ff9f43')[rs.randint(3)], k) if k > 0 else glass('#141c26', 0.12), k=0)
    for a in range(nx + 1): q = -w + 2 * w * a / nx; u.add(box((x + q, y, z + 0.012), (0.03 if a in (0, nx) else 0.011, h + 0.03, 0.022), 0.004), 'b', trim, k=0)
    for a in range(ny + 1): q = -h + 2 * h * a / ny; u.add(box((x, y + q, z + 0.012), (w + 0.03, 0.03 if a in (0, ny) else 0.011, 0.022), 0.004), 'b', trim, k=0)
    u.add(box((x, y - h - 0.055, z + 0.04), (w + 0.075, 0.028, 0.06), 0.008), 'b', trim, k=0); u.add(box((x, y + h + 0.075, z + 0.012), (w + 0.05, 0.05, 0.03), 0.006), 'b', brick(9, '#7a6a58', '#a5927a'), k=0)
    if shut: [u.add(box((x + s * (w + 0.12), y, z + 0.02), (0.085, h + 0.02, 0.016), 0.006), 'b', shut, k=0) for s in (1, -1)]
def house(i):  # tall and narrow, gable to the water, no two of a height
    u = one(f'house{i}', 0.024); rs = RS(610 + i); W, H, R, D = ((1.28, 3.05, 1.55, 1.15), (1.02, 3.5, 1.35, 1.05), (1.5, 2.55, 1.6, 1.2), (1.12, 2.9, 1.45, 1.1))[i]
    wall = (brick(611, '#5c3a2a', '#8a5a40'), brick(612, '#6d6250', '#9a8b70', '#2b241b'), brick(613, '#3c4240', '#646b64', '#171a1a'), brick(614, '#73512f', '#a67c4c', '#2a1b0e'))[i]; trim = lambda P, N, s, m=plain(CREAM, 0.6): m(P, N, s); green = wood(('#2f4a3c', '#4b3a26', '#314a52', '#5a2f22')[i], '#10180f', (0, 1, 0), 14, 0.55, i, 0.002)
    u.add(box((0, H / 2 - 0.1, 0), (W, H / 2 + 0.1, D), 0.01), 'b', wall, k=0); u.add(box((0, 0.1, 0), (W + 0.05, 0.16, D + 0.05), 0.02), 'b', blocks('box', bh=0.3, bw=0.45, sd=615, pal=('#23211f', '#5d5a55', '#84807a'), mos=0), k=0)
    # the gable: steps, a bell, or a plain spout
    if i in (0, 3): n = 5; pts = [(-W - 0.02, 0)]; [pts.extend([(-W * (1 - j / n) - 0.02, R * (j + 1) / n * 0.96), (-W * (1 - (j + 1) / n) - 0.02, R * (j + 1) / n * 0.96)]) for j in range(n)]; pts = pts[:-1] + [(-0.2, R * 0.96), (-0.2, R + 0.18)]; pts = pts + [(-x, y) for x, y in pts[::-1]]
    elif i == 1: L = [(-W, 0), (-W, 0.16), (-W * 0.86, 0.2), (-W * 0.72, 0.42), (-W * 0.6, 0.72), (-W * 0.42, 0.92), (-W * 0.42, 1.18), (-W * 0.3, 1.24), (-W * 0.2, 1.4), (0, 1.48)]; pts = L + [(-x, y) for x, y in L[::-1][1:]]
    else: L = [(-W, 0), (-W, 0.14), (-0.3, R - 0.28), (-0.3, R + 0.06)]; pts = L + [(-x, y) for x, y in L[::-1]]
    u.add(ext((0, H, D - 0.09), pts[::-1], 0.1, r=0.01), 'b', wall, k=0)
    if i == 1: u.add(ext((0, H, D - 0.06), [(x * 1.05, y + 0.05) for x, y in pts][::-1], 0.1).cut(ext((0, H, D), [(x * 0.93, y - 0.03) for x, y in pts][::-1], 0.3), 0.0), 'b', trim, k=0)
    elif i in (0, 3): [u.add(box((s * W * (1 - (j + 0.5) / n), H + R * (j + 1) / n * 0.96 + 0.02, D - 0.09), (W / n / 2 + 0.03, 0.03, 0.13), 0.006), 'b', trim, k=0) for j in range(n) for s in (1, -1)]; u.add(box((0, H + R + 0.2, D - 0.09), (0.24, 0.03, 0.13), 0.006), 'b', trim, k=0)
    else: [u.add(box((s * (W + 0.3) / 2, H + (R + 0.02) / 2 - 0.05, D - 0.08), (math.hypot(W - 0.3, R - 0.4) / 2 + 0.05, 0.035, 0.13), 0.006, rz(-s * math.degrees(math.atan2(R - 0.42, W - 0.3)))), 'b', trim, k=0) for s in (1, -1)]; u.add(box((0, H + R + 0.08, D - 0.08), (0.36, 0.035, 0.14), 0.006), 'b', trim, k=0)
    k_ = R / W; rf = Shape(lambda P: np.maximum(np.abs(P[:, 1] - (H + R - 0.02 - k_ * np.abs(P[:, 0]))) / math.hypot(1, k_) - 0.055, np.maximum(np.abs(P[:, 0]) - W - 0.1, np.maximum(-D - 0.1 - P[:, 2], P[:, 2] - D + 0.14))) * 0.8, V(-W - 0.12, H - 0.3, -D - 0.12), V(W + 0.12, H + R + 0.08, D - 0.12)); u.add(rf, 'b', turned(shing(616 + i, '#3e3c40', '#5c5a5e', '#17161a', '#c9d3e2')), k=0)
    u.add(Shape(lambda P: np.maximum(P[:, 1] - (H + R - 0.08 - k_ * np.abs(P[:, 0])), np.maximum(H - 0.1 - P[:, 1], np.abs(P[:, 2]) - D + 0.1)) * 0.6, V(-W, H - 0.1, -D), V(W, H + R, D)), 'b', wall, k=0); u.add(cyl((0, H + R, -D - 0.1), (0, H + R, D - 0.15), 0.05, 0.02), 'b', plain('#6b6660', 0.8), k=0)
    # windows, a loading door under the hoist, the front door with its step
    nr = 2 if H < 3 else 3; nc = 2 if W < 1.2 else 3; dx = 2 * W / nc; y0 = 1.42; st = (H - y0) / max(1, nr - 1) if nr > 2 else (H - y0)
    for r in range(nr):
        for c in range(nc):
            x = -W + dx * (c + 0.5); y = y0 + 0.02 + r * st * 0.98
            if y + 0.3 < H + 0.05: pane(u, x, y, D, 0.17, 0.27 if r == 0 else 0.23, (0.0 if rs.uniform() < 0.24 else rs.uniform(0.16, 0.34)), rs, trim, green if (r + c + i) % 2 and W > 1.2 or i == 3 else None)
    pane(u, 0, H + 0.42, D, 0.17, 0.24, 0.26 if i != 2 else 0, rs, trim, green); door = (-1, 1, -1, 1)[i] * W * 0.42; u.add(box((door, 0.48, D + 0.02), (0.24, 0.46, 0.04), 0.01), 'b', green, k=0); [u.add(box((door + a, 0.5, D + 0.05), (b, c, 0.045), 0.008), 'b', trim, k=0) for a, b, c in ((-0.27, 0.035, 0.52), (0.27, 0.035, 0.52))]; u.add(box((door, 1.03, D + 0.06), (0.33, 0.05, 0.08), 0.01), 'b', trim, k=0); u.add(ell((door + 0.16, 0.48, D + 0.08), 0.026), 'b', au(), k=0); u.add(box((door, 0.9, D + 0.05), (0.2, 0.06, 0.02), 0.004), 'b', glow('#ffb04a', 0.3), k=0)
    [u.add(box((door, 0.04 - j * 0.03, D + 0.18 + j * 0.16), (0.36 + j * 0.05, 0.075, 0.14), 0.015), 'b', plain('#77736c', 0.85), k=0) for j in range(2)]
    w2 = -door * 0.9; pane(u, w2, 0.62, D, 0.3, 0.3, 0.32, rs, trim, None, 4, 3)
    lx = door + (0.42 if door < 0 else -0.42); u.add(tb([(lx, 1.12, D), (lx, 1.2, D + 0.14), (lx, 1.14, D + 0.22)], [0.014, 0.014, 0.012]), 'b', iron(0.45), k=0); lan(u, (lx, 0.98, D + 0.22), 0.075)
    if i != 1: u.add(box((0, H + 0.85, D + 0.2), (0.035, 0.04, 0.24), 0.008), 'b', wood('#4d3a28', '#1a110a', (0, 0, 1)), k=0); u.add(cyl((0, H + 0.82, D + 0.36), (0, H + 0.62, D + 0.36), 0.01, 0.002), 'b', iron(), k=0); u.add(tor((0, H + 0.6, D + 0.36), 0.035, 0.011, (0, 0, 1)), 'b', iron(), k=0)
    cx = W * 0.5 * (1 if door < 0 else -1); u.add(box((cx, H + R * 0.5 + 0.42, -D * 0.35), (0.17, 0.5, 0.15), 0.01), 'b', wall, k=0); u.add(box((cx, H + R * 0.5 + 0.93, -D * 0.35), (0.21, 0.035, 0.19), 0.008), 'b', trim, k=0); [u.add(cyl((cx + a, H + R * 0.5 + 0.95, -D * 0.35), (cx + a, H + R * 0.5 + 1.1, -D * 0.35), 0.055, 0.01), 'b', plain('#8a5238', 0.8), k=0) for a in (-0.08, 0.08)]
    return u
def lan(u, c, r=0.09, col='#ff9d38', k=1.0):  # a small iron lantern with four glass sides
    x, y, z = c; u.add(box((x, y, z), (r * 0.7, r, r * 0.7), 0.01), 'b', glow(col, k), k=0); [u.add(box((x + a * r * 0.72, y, z + b * r * 0.72), (0.011, r * 1.05, 0.011), 0.003), 'b', iron(0.45), k=0) for a in (1, -1) for b in (1, -1)]; u.add(lathe((x, y + r, z), [(0, 0), (r * 1.25, 0), (r * 1.18, r * 0.12), (r * 0.5, r * 0.55), (r * 0.3, r * 0.8), (0, r * 0.86)], r=0.003), 'b', iron(0.45), k=0); u.add(box((x, y - r * 1.05, z), (r * 0.85, 0.014, r * 0.85), 0.004), 'b', iron(0.45), k=0); u.add(tor((x, y + r * 2.0, z), r * 0.22, 0.008, (0, 0, 1)), 'b', iron(), k=0)
def lampk(i):  # a street lamp: fluted iron post, ladder bar, a glass head
    u = one(f'lampk{i}', 0.018); m = metal('#2f3a38', 0.45, 0.4, seed=3); H = 1.95; lx = (0.0, 0.32)[i]
    u.add(lathe((0, 0, 0), [(0, -0.2), (0.17, -0.2), (0.17, 0.06), (0.13, 0.1), (0.12, 0.24), (0.075, 0.3), (0.055, 0.42), (0.045, 0.46), (0.036, 1.0), (0.05, 1.02), (0.05, 1.07), (0.033, 1.09), (0.027, H - 0.3), (0.045, H - 0.27), (0.045, H - 0.22), (0, H - 0.22)], r=0.004), 'b', m, k=0)
    if i == 0: u.add(cyl((-0.17, H - 0.42, 0), (0.17, H - 0.42, 0), 0.013, 0.003), 'b', m, k=0); [u.add(ell((s * 0.17, H - 0.42, 0), 0.02), 'b', m, k=0) for s in (1, -1)]; hd = (0, H, 0)
    else: u.add(tb([(0, H - 0.25, 0), (0.05, H + 0.05, 0), (0.2, H + 0.14, 0), (0.32, H + 0.04, 0)], [0.022, 0.02, 0.018, 0.012]), 'b', m, k=0.01); u.add(tor((0.09, H - 0.14, 0), 0.06, 0.01, (0, 0, 1)), 'b', m, k=0); hd = (lx, H - 0.18, 0)
    x, y, z = hd; pr = lambda a, b, h0, h1: Shape(lambda P: np.maximum(np.maximum(np.abs(P[:, 0] - x), np.abs(P[:, 2] - z)) - (a + (b - a) * np.clip((P[:, 1] - y - h0) / (h1 - h0), 0, 1)), np.maximum(y + h0 - P[:, 1], P[:, 1] - y - h1)) * 0.9, V(x - 0.2, y + h0, z - 0.2), V(x + 0.2, y + h1, z + 0.2)); u.add(pr(0.07, 0.115, -0.2, 0.1), 'b', glow('#ffa23c', 1.0), k=0)
    for a in (1, -1):
        for b in (1, -1): u.add(cone((x + a * 0.072, y - 0.2, z + b * 0.072), (x + a * 0.118, y + 0.1, z + b * 0.118), 0.011, 0.011), 'b', m, k=0)
    u.add(pr(0.155, 0.03, 0.1, 0.24), 'b', m, k=0); u.add(ell((x, y + 0.27, z), 0.032), 'b', au(), k=0); u.add(box((x, y - 0.21, z), (0.08, 0.018, 0.08), 0.004), 'b', m, k=0); return u
def paper(i):  # a paper lantern on its string: ribbed, a little lopsided, each its own colour
    u = one(f'paper{i}', 0.012); c = ('#ff8f2e', '#ffc04d', '#ff6a2b', '#ffd98a')[i]; r = (0.155, 0.13, 0.115, 0.14)[i]; f = (0.95, 1.25, 0.9, 0.8)[i]
    u.add(ell((0, 0, 0), (r, r * f, r)).disp(lambda P: 0.006 * np.cos(P[:, 1] / r * 17), 0.01), 'b', lambda P, N, s: (lambda M: (setattr(M, 'col', M.col * m1(0.72 + 0.28 * ss(-0.4, 0.5, np.cos(P[:, 1] / r * 17)))), M)[1])(glow(c, 0.42)(P, N, s)), k=0); [u.add(cyl((0, s * r * f * 0.92 - 0.015, 0), (0, s * r * f * 0.92 + 0.015, 0), r * 0.45, 0.004), 'b', wood('#3a2415', '#140b05'), k=0) for s in (1, -1)]; u.add(cyl((0, r * f, 0), (0, r * f + 0.1, 0), 0.007, 0.002), 'b', iron(), k=0)
    [u.add(cyl((a, -r * f - 0.02, b), (a, -r * f - 0.1, b), 0.007, 0.002), 'b', cloth('#c9a24a', 40), k=0) for a, b in ((0, 0), (0.018, 0.01), (-0.016, 0.012))]; return u
def boatk(i):  # a flat canal boat, tied up for the winter
    u = one(f'boatk{i}', 0.022); L, W = ((1.75, 0.56), (1.35, 0.47))[i]; hull = ('#33463f', '#5a3527')[i]
    beam = lambda z: W * np.clip(1 - np.abs(z / L) ** 2.6, 0, 1) ** 0.55; sheer = lambda z: 0.30 + 0.16 * (z / L) ** 2
    def f(P, g=0.0): z, y = P[:, 2], P[:, 1]; b = beam(z) * (0.72 + 0.28 * np.clip((y + 0.02) / 0.3, 0, 1)) - g; return np.maximum(np.abs(P[:, 0]) - b, np.maximum(y - sheer(z) + g * 0.0, -0.08 + g - y)) * 0.75
    o = Shape(lambda P: np.maximum(f(P), -np.maximum(f(P, 0.05), -(P[:, 1] - 0.02) - 0.0)), V(-W, -0.1, -L), V(W, 0.52, L)); u.add(o, 'b', blend(wood(hull, '#0f1512', (0, 0, 1), 11, 0.6, 620 + i, 0.004), wood('#a58a5e', '#4a3820', (0, 0, 1), 11, 0.7, 621), lambda P, N: ss(-0.055, -0.035, P[:, 1] - sheer(P[:, 2]))), k=0)
    for z in (-0.5, 0.35) if i else (-0.85, 0.75): u.add(box((0, 0.22, z), (float(beam(np.array(z))) * 0.94, 0.022, 0.1), 0.006), 'b', wood('#8b7250', '#3a2a18', (1, 0, 0), 12), k=0)
    if i == 0: u.add(Shape(lambda P: np.maximum(np.maximum(P[:, 1] - 0.44 - 0.14 * np.cos(np.clip(P[:, 0] / 0.55, -1.4, 1.4)) + 0.03 * np.abs(np.sin(P[:, 2] * 5)) - 0.014 * noise(P, 5, 1), np.abs(P[:, 0]) - beam(P[:, 2]) - 0.02), np.maximum(np.abs(P[:, 2] + 0.05) - 0.62, 0.26 - P[:, 1])) * 0.7, V(-W, 0.24, -0.7), V(W, 0.62, 0.62)), 'b', cloth('#7d7458', 30, 0.001, 0.012, 5), k=0); lan(u, (0, 0.62, -L * 0.9), 0.08); u.add(cone((0, 0.3, -L * 0.9), (0, 0.5, -L * 0.9), 0.02, 0.018), 'b', iron(), k=0)
    else: u.add(cone((0.16, 0.3, -1.0), (-0.12, 0.28, 0.95), 0.02, 0.022), 'b', wood('#8b7250', '#3a2a18', (0, 0, 1)), k=0); u.add(box((-0.12, 0.29, 1.05), (0.055, 0.01, 0.16), 0.006), 'b', wood('#8b7250', '#3a2a18', (0, 0, 1)), k=0); u.add(tor((0.05, 0.1, -0.75), 0.13, 0.032), 'b', cloth('#b7a071', 60, rel=0.005), k=0.01); u.add(tor((0.06, 0.15, -0.74), 0.1, 0.03), 'b', cloth('#b7a071', 60, rel=0.005), k=0.01)
    return u
def barrel(u, c, r=0.21, h=0.29, sd=0, R=None):
    c = V(*c); st = lambda P, N, s: (lambda M, e: (setattr(M, 'col', M.col * m1(0.45 + 0.55 * ss(0, 0.10, e))), M)[1])(wood('#7a5838', '#2a1a0d', (0, 1, 0) if R is None else R @ V(0, 1, 0), 13, 0.75, sd, 0.004)(P, N, s), (lambda f: np.minimum(f, 1 - f))((np.arctan2(P[:, 0] - c[0], P[:, 2] - c[2]) / 6.2832 * 15) % 1))
    b = lathe((0, 0, 0), [(0, -h), (r * 0.84, -h), (r * 0.96, -h * 0.5), (r, 0), (r * 0.96, h * 0.5), (r * 0.84, h), (r * 0.76, h), (r * 0.76, h - 0.035), (0, h - 0.035)], r=0.004); hp = [tor((0, y, 0), q, 0.013) for y, q in ((-h * 0.82, r * 0.88), (-h * 0.35, r * 0.985), (h * 0.35, r * 0.985), (h * 0.82, r * 0.88))]
    for s, m in [(b, st)] + [(q, iron(0.5)) for q in hp]: s = s.turn(R) if R is not None else s; u.add(s.move(*c), 'b', m, k=0)
def crate(u, c, s, a, sd=0):
    w = lambda ax, k: wood(('#8f7450', '#7c6242', '#9c8159')[k % 3], '#35250f', ax, 13, 0.85, sd + k, 0.004); R = ry(a); c = V(*c); u.add(box(c, (s * 0.93, s * 0.93, s * 0.93), 0.01, R), 'b', w((1, 0, 0), 1), k=0)
    for q in (1, -1):
        for y in (1, -1): u.add(box(c + R @ V(0, y * s * 0.86, q * s * 0.95), (s, s * 0.14, s * 0.06), 0.006, R), 'b', w((1, 0, 0), 2), k=0); u.add(box(c + R @ V(q * s * 0.95, y * s * 0.86, 0), (s * 0.06, s * 0.14, s), 0.006, R), 'b', w((0, 0, 1), 0), k=0)
        for x in (1, -1): u.add(box(c + R @ V(x * s * 0.88, 0, q * s * 0.96), (s * 0.12, s, s * 0.06), 0.006, R), 'b', w((0, 1, 0), 4), k=0)
        u.add(box(c + R @ V(0, s * 0.95, q * s * 0.5), (s, s * 0.05, s * 0.2), 0.006, R), 'b', w((1, 0, 0), 5 + q), k=0)
def cargo(i):  # what the boats left on the quay
    u = one(f'cargo{i}', 0.018)
    if i == 0: barrel(u, (0, 0.29, 0), sd=1); barrel(u, (0.44, 0.27, 0.12), 0.19, 0.27, 2); barrel(u, (0.2, 0.2, 0.52), 0.19, 0.26, 3, ry(28) @ rz(90)); barrel(u, (0.2, 0.84, 0.03), 0.18, 0.25, 4)
    elif i == 1: crate(u, (0, 0.25, 0), 0.25, 8, 1); crate(u, (0.56, 0.21, 0.08), 0.21, -14, 5); crate(u, (0.2, 0.68, 0.02), 0.18, 24, 9); barrel(u, (-0.48, 0.26, 0.1), 0.18, 0.26, 6)
    else:
        for j, (x, y, z, r) in enumerate(((0, 0.17, 0, 0.27), (0.42, 0.15, 0.1, 0.24), (0.16, 0.15, 0.4, 0.23), (0.2, 0.42, 0.1, 0.22))): u.add(ell((x, y, z), (r, r * 0.74, r * 0.8), ry(j * 47)).disp(lambda P: 0.014 * noise(P, 6, j) + 0.01 * ridge(P, 5, 2, j), 0.02), 'b', cloth(('#8c7a55', '#7a6a4a', '#93835f')[j % 3], 26, 0.003, 0.012, 6, seed=j), k=0); u.add(cone((x + r * 0.7, y + 0.1, z), (x + r * 1.0, y + 0.2, z), 0.05, 0.06), 'b', cloth('#8c7a55', 26, 0.003), k=0.03)
    return u
def stallk(i):  # a market stall: striped awning, trays, two lanterns
    u = one(f'stallk{i}', 0.022); a, b = (('#2f5a49', '#d8ccb0'), ('#a8742a', '#dccfb2'))[i]; w = lambda ax, s=0: wood('#6a5038', '#24180d', ax, 11, 0.8, s, 0.005)
    for x in (-0.95, 0.95):
        for z, h in ((-0.48, 1.52), (0.5, 1.18)): u.add(box((x, h / 2, z), (0.035, h / 2, 0.035), 0.008), 'b', w((0, 1, 0)), k=0)
    aw = Shape(lambda P: np.maximum(np.abs(P[:, 1] - (1.56 - 0.32 * (P[:, 2] + 0.55) - 0.035 * np.cos(P[:, 0] * 6.283 / 0.95) * ss(-0.5, 0.4, P[:, 2]))) * 0.93 - 0.018, np.maximum(np.abs(P[:, 0]) - 1.08, np.maximum(-0.62 - P[:, 2], P[:, 2] - 0.68))) * 0.85, V(-1.1, 1.05, -0.64), V(1.1, 1.66, 0.7)); st = blend(cloth(a, 30, seed=1), cloth(b, 30, seed=2), lambda P, N: ss(-0.06, 0.06, np.sin(P[:, 0] * 6.283 / 0.36))); u.add(aw, 'b', st, k=0)
    u.add(Shape(lambda P: np.maximum(np.abs(P[:, 2] - 0.68 - 0.008 * np.sin(P[:, 0] * 20)) - 0.014, np.maximum(np.abs(P[:, 0]) - 1.08, np.maximum(P[:, 1] - 1.2, 1.0 + 0.05 * np.abs(np.sin(P[:, 0] * 3.1416 / 0.18)) - P[:, 1]))) * 0.8, V(-1.1, 0.98, 0.64), V(1.1, 1.22, 0.72)), 'b', st, k=0)
    u.add(box((0, 0.58, 0.28), (0.98, 0.03, 0.36), 0.008), 'b', w((1, 0, 0), 3), k=0); u.add(box((0, 0.3, 0.52), (0.95, 0.27, 0.025), 0.006), 'b', w((0, 1, 0), 4), k=0); rs = RS(640 + i)
    for j in range(5): x = -0.78 + j * 0.39; u.add(box((x, 0.65, 0.3), (0.17, 0.05, 0.27), 0.01).cut(box((x, 0.7, 0.3), (0.145, 0.06, 0.245), 0.006), 0.004), 'b', w((1, 0, 0), 6 + j), k=0); c = ('#c9702a', '#d8b25a', '#7d9a4a', '#b5402c', '#e4d8b8')[(j + i) % 5]; [u.add(ell((x + rs.uniform(-0.11, 0.11), 0.7 + rs.uniform(0, 0.025), 0.3 + rs.uniform(-0.2, 0.2)), rs.uniform(0.032, 0.05)), 'b', plain(c, 0.5), k=0) for _ in range(15)]
    lan(u, (-0.55, 0.98, 0.45), 0.075); lan(u, (0.6, 0.98, 0.45), 0.075); return u
def bollard():
    u = one('bollard', 0.014); u.add(lathe((0, 0, 0), [(0, -0.1), (0.12, -0.1), (0.11, 0.04), (0.08, 0.08), (0.07, 0.26), (0.11, 0.3), (0.12, 0.36), (0.07, 0.41), (0, 0.42)], r=0.006), 'b', iron(0.5), k=0); u.add(tor((0, 0.15, 0), 0.092, 0.024), 'b', cloth('#b7a071', 60, rel=0.005), k=0.008); u.add(tor((0, 0.2, 0.004), 0.088, 0.024), 'b', cloth('#b7a071', 60, rel=0.005), k=0.008); return u
def quay(i):  # two tiles of low wall along the edge: brick under a stone cap
    u = one(f'quay{i}', 0.022); rs = RS(650 + i); x = -1.0; m = brick(651 + i, '#54392c', '#7d5945'); cap = blocks('box', bh=9, bw=9, sd=655 + i, pal=('#2c2b2a', '#77746e', '#a09c94'), mos=0, rel=0.01)
    if i == 2: [u.add(cone((a, -0.1, 0), (a, 0.62, 0), 0.045, 0.038), 'b', iron(0.5), k=0) for a in (-0.98, 0.0, 0.98)]; [u.add(ell((a, 0.65, 0), 0.05), 'b', au(), k=0) for a in (-0.98, 0.0, 0.98)]; [u.add(cyl((-1.0, y, 0), (1.0, y, 0), 0.016, 0.004), 'b', iron(0.5), k=0) for y in (0.2, 0.5)]; [u.add(cyl((a, 0.2, 0), (a, 0.5, 0), 0.011, 0.003), 'b', iron(0.5), k=0) for a in np.arange(-0.9, 0.95, 0.12)]; return u
    u.add(box((0, 0.12, 0), (1.0, 0.24, 0.13), 0.008).disp(lambda P: 0.006 * noise(P, 7, i), 0.01), 'b', m, k=0)
    while x < 0.98: w = min(rs.uniform(0.32, 0.5), 1.0 - x); w = 1.0 - x if 1.0 - x - w < 0.15 else w; (rs.uniform() < 0.94 or i == 0) and u.add(box((x + w / 2, 0.4 + rs.uniform(-0.006, 0.01), rs.uniform(-0.01, 0.01)), (w / 2 - 0.008, 0.05, 0.18), 0.02, ry(rs.uniform(-1.5, 1.5))).disp(lambda P: 0.008 * ridge(P, 5, 3, i), 0.02), 'b', cap, k=0); x += w
    return u
def bridgeH():  # humpbacked brick bridge: setts on the crown, stone caps, iron lamps at two corners
    u = one('bridgeH', 0.024); m = brick(661, '#5e4132', '#8d6650'); cap = blocks('box', bh=9, bw=0.42, sd=662, pal=('#2c2b2a', '#7d7a73', '#aaa59c'), mos=0, rel=0.012); st = blocks('box', bh=9, bw=0.23, sd=663, pal=('#1f1d1b', '#5b554d', '#857d71'), mos=0, rel=0.016); top = lambda z: 0.03 + 0.07 * np.cos(np.clip(z / 1.75, -1, 1) * 1.57)
    body = Shape(lambda P: np.maximum(np.maximum(np.abs(P[:, 0]) - 1.42, np.abs(P[:, 2]) - 1.78), np.maximum(P[:, 1] - top(P[:, 2]), -0.85 - P[:, 1])), V(-1.42, -0.85, -1.78), V(1.42, 0.14, 1.78)).cut(cyl((-3, -0.98, 0), (3, -0.98, 0), 0.88, 0.01), 0.01); u.add(body, 'b', blend(m, st, lambda P, N: ss(0.6, 0.8, N[:, 1])), k=0)
    for s in (1, -1):
        w = Shape(lambda P, s=s: np.maximum(np.maximum(np.abs(P[:, 0] - s * 1.5) - 0.11, np.abs(P[:, 2]) - 1.8), np.maximum(P[:, 1] - top(P[:, 2]) - 0.24, -0.7 - P[:, 1])), V(s * 1.5 - 0.12, -0.7, -1.82), V(s * 1.5 + 0.12, 0.4, 1.82)).cut(cyl((-3, -0.98, 0), (3, -0.98, 0), 0.9, 0.01), 0.01); u.add(w, 'b', m, k=0); u.add(Shape(lambda P, s=s: np.maximum(np.maximum(np.abs(P[:, 0] - s * 1.5) - 0.15, np.abs(P[:, 2]) - 1.8), np.abs(P[:, 1] - top(P[:, 2]) - 0.27) - 0.035), V(s * 1.5 - 0.16, 0.2, -1.82), V(s * 1.5 + 0.16, 0.45, 1.82)), 'b', turned(cap), k=0)
        for z in (-1.82, 1.82): u.add(box((s * 1.5, 0.16, z), (0.17, 0.34, 0.17), 0.02), 'b', m, k=0); u.add(box((s * 1.5, 0.52, z), (0.21, 0.04, 0.21), 0.015), 'b', cap, k=0); s * z < 0 and lan(u, (s * 1.5, 0.72, z), 0.12); s * z > 0 and u.add(ell((s * 1.5, 0.64, z), 0.1), 'b', cap, k=0)
        r = 0.9; [u.add(box((s * 1.615, -0.98 + math.cos(a) * (r + 0.09), math.sin(a) * (r + 0.09)), (0.02, 0.1, 0.05), 0.006, rx(math.degrees(a))), 'b', cap, k=0) for a in np.linspace(-1.1, 1.1, 15)]
    return u
def bridgeD():  # a timber drawbridge, painted dark green, chains up to its frame's stumps
    u = one('bridgeD', 0.022); rs = RS(670); L = 1.68; g = lambda ax, sd: blend(wood('#34574a', '#0e1b16', ax, 12, 0.6, sd, 0.004), wood('#7f6a50', '#33241a', ax, 12, 0.85, sd), lambda P, N: ss(0.18, 0.45, fbm(P, 4.5, 3, sd)))
    for s in (1, -1): u.add(box((s * 1.22, -0.12, 0), (0.12, 0.12, 1.86), 0.02), 'b', wood('#4b3a29', '#1a110a', (0, 0, 1), 10), k=0)
    for z in (-1.7, 1.7): u.add(box((0, -0.42, z * 0.98), (1.55, 0.42, 0.16), 0.02), 'b', brick(671, '#5e4132', '#8d6650'), k=0)
    z = -L; j = 0
    while z < L - 0.02: w = min(rs.uniform(0.15, 0.22), L - z); u.add(box((rs.uniform(-0.02, 0.02), 0.02 + rs.uniform(-0.006, 0.006), z + w / 2), (rs.uniform(1.38, 1.43), 0.045, w / 2 - 0.009), 0.012, ry(rs.uniform(-0.8, 0.8))).disp(lambda P: 0.008 * ridge(P * V(0.7, 3, 6), 2, 3, j), 0.02), 'b', wood(('#6f5b45', '#5f4d3a', '#7c6850')[rs.randint(3)], '#21170e', (1, 0, 0), 13, 0.82, j + 70, 0.006), k=0); [u.add(ell((s * 1.22, 0.07, z + w / 2), 0.017), 'b', iron(0.45), k=0) for s in (1, -1)]; z += w; j += 1
    for x in (-0.02,): [u.add(box((s * 0.62, 0.066, 0), (0.03, 0.012, L - 0.05), 0.004), 'b', iron(0.5), k=0) for s in (1, -1)]
    for s in (1, -1):
        for zz in (-1.62, 0, 1.62): u.add(box((s * 1.47, 0.26, zz), (0.055, 0.34, 0.055), 0.012), 'b', g((0, 1, 0), 72 + s), k=0); u.add(box((s * 1.47, 0.62, zz), (0.075, 0.02, 0.075), 0.008), 'b', plain(CREAM, 0.6), k=0)
        for y in (0.28, 0.5): u.add(box((s * 1.47, y, 0), (0.028, 0.026, 1.62), 0.008), 'b', g((0, 0, 1), 75 + s) if y > 0.4 else iron(0.5), k=0)
        for zz in (-1.62, 1.62): s * zz > 0 and (lan(u, (s * 1.47, 0.77, zz), 0.115))
    return u
def gatek():  # the water gate: two drum towers, an arch between, a clock with its light on
    u = one('gatek', 0.032); m = blocks('round', bh=0.2, bw=0.4, sd=681, R=0.85, pal=('#26221f', '#5a5049', '#857a6e'), mos=0); mb = blocks('box', bh=0.2, bw=0.4, sd=682, pal=('#26221f', '#5a5049', '#857a6e'), mos=0); tr = plain(CREAM, 0.65)
    for s in (1, -1):
        u.add(cyl((s * 1.75, -0.2, 0), (s * 1.75, 3.0, 0), 0.8, 0.02), 'b', (lambda q: (lambda P, N, a: q(P - V(s * 1.75, 0, 0), N, a)))(m), k=0); u.add(cyl((s * 1.75, 2.95, 0), (s * 1.75, 3.2, 0), 0.9, 0.03), 'b', mb, k=0); u.add(cone((s * 1.75, 3.2, 0), (s * 1.75, 4.6, 0), 0.03, 0.03), 'b', iron(), k=0)
        u.add(lathe((s * 1.75, 3.2, 0), [(0, 0), (1.02, 0), (0.98, 0.08), (0.62, 0.55), (0.34, 1.05), (0.1, 1.45), (0, 1.5)], r=0.01), 'b', scales('#34363e', '#585c68', '#14161c', (7, 5, 7), 0.02, 683, 0.5, None, 0.3), k=0); u.add(ell((s * 1.75, 4.75, 0), 0.075), 'b', au(), k=0)
        for y in (0.95, 2.1): u.add(box((s * 1.75, y, 0.79), (0.12, 0.24, 0.04), 0.02), 'b', glow('#ffb04a', 0.3), k=0); u.add(box((s * 1.75, y, 0.815), (0.012, 0.24, 0.02), 0.004), 'b', tr, k=0); u.add(box((s * 1.75, y - 0.29, 0.82), (0.19, 0.03, 0.06), 0.01), 'b', tr, k=0); u.add(box((s * 1.75, y + 0.29, 0.81), (0.18, 0.04, 0.05), 0.01), 'b', tr, k=0)
    w = box((0, 1.55, -0.05), (1.2, 1.75, 0.5), 0.02).cut(box((0, 0.5, 0), (0.78, 1.05, 2), 0.01).join(cyl((0, 1.5, -2), (0, 1.5, 2), 0.78, 0.01), 0), 0.01); u.add(w, 'b', mb, k=0); [u.add(box((math.sin(a) * 0.87, 1.5 + math.cos(a) * 0.87, 0.46), (0.085, 0.1, 0.05), 0.012, rz(-math.degrees(a))), 'b', tr, k=0) for a in np.linspace(-1.5, 1.5, 11)]
    u.add(box((0, 3.75, -0.05), (0.72, 0.62, 0.45), 0.02), 'b', mb, k=0); u.add(box((0, 3.32, -0.02), (1.25, 0.05, 0.58), 0.015), 'b', tr, k=0); u.add(ext((0, 4.36, -0.05), [(-0.86, 0), (0.86, 0), (0.0, 0.92)], 0.55, r=0.02), 'b', scales('#34363e', '#585c68', '#14161c', (7, 5, 7), 0.02, 684, 0.5, None, 0.3), k=0); u.add(ell((0, 5.36, -0.05), 0.08), 'b', au(), k=0)
    u.add(cyl((0, 3.78, 0.36), (0, 3.78, 0.45), 0.44, 0.01), 'b', tr, k=0); u.add(cyl((0, 3.78, 0.4), (0, 3.78, 0.47), 0.36, 0.005), 'b', glow('#ffd890', 0.3), k=0); [u.add(box((math.sin(a) * 0.3, 3.78 + math.cos(a) * 0.3, 0.475), (0.013, 0.04, 0.012), 0.003, rz(-math.degrees(a))), 'b', iron(0.4), k=0) for a in np.arange(12) * math.pi / 6]; u.add(cone((0, 3.78, 0.485), (0.12, 3.92, 0.485), 0.018, 0.01), 'b', iron(0.4), k=0); u.add(cone((0, 3.78, 0.49), (-0.02, 4.06, 0.49), 0.014, 0.008), 'b', iron(0.4), k=0); return u
def snowlump(i):  # a drift with a crust
    u = one(f'snow{i}', 0.03); rs = RS(690 + i); s = None
    for j in range(5 + i): r = rs.uniform(0.28, 0.6); q = ell((rs.uniform(-0.6, 0.6), 0, rs.uniform(-0.35, 0.35)), (r, r * rs.uniform(0.32, 0.55), r * rs.uniform(0.6, 0.95))); s = q if s is None else s.join(q, 0.22)
    sn = lambda P, N, a: Mat(len(P), mix(hexc('#aebbd2'), hexc('#e6ebf3'), m1(ss(-0.4, 0.5, fbm(P, 2.4, 3, i)))) * (1 + 0.05 * m1(noise(P, 40, i))), 0.012 * fbm(P, 6, 3, i) + 0.003 * noise(P, 38, 2), 0.8); u.add(s.disp(lambda P: 0.03 * noise(P, 2.2, i), 0.05), 'b', sn, k=0); return u
def fir(i):  # spruce, boughs from the ground up; needles and snow are laid on later
    u = one(f'fir{i}', 0.04); rs = RS(700 + i); H = (4.6, 3.6, 5.4)[i]; R = (0.2, 0.16, 0.23)[i]; m = wood('#5b4736', '#1f150e', (0, 1, 0), 11, 0.92, i, 0.02); lx, lz = rs.uniform(-0.2, 0.2, 2); ln = lambda y: V(lx * (y / H) ** 1.6, y, lz * (y / H) ** 1.6)
    u.add(tb([ln(0) - V(0, 0.3, 0), ln(H * 0.2), ln(H * 0.6), ln(H)], [R * 1.4, R, R * 0.55, 0.02]), 'b', m, k=0.05); tips = []; y = H * 0.09; a = rs.uniform(0, 6.28); u.group('twig', vox=0.035)
    while y < H * 0.98:
        t = (y - H * 0.09) / (H * 0.89); L = (1.42 * (1 - t) ** 0.92 + 0.10) * rs.uniform(0.72, 1.12) * (H / 4.8) ** 0.6; a += 2.4 + rs.uniform(-0.3, 0.3); d = V(np.sin(a), 0, np.cos(a)); p = ln(y); sag = 0.30 * L * (1 - 0.8 * t); P = [p, p + d * L * 0.5 + V(0, -sag * 0.7, 0), p + d * L + V(0, -sag, 0)]; u.add(tb(P, [0.04 * (1 - 0.6 * t) + 0.01, 0.022, 0.008], 4), 'b', m, g='twig', k=0.02)
        for q, w in ((0.3, 0.75), (0.58, 1.0), (0.82, 0.95), (1.0, 0.75)):
            if q * L > 0.16: j = min(1, int(q * 2)); f = q * 2 - j; c = P[j] + (P[j + 1] - P[j]) * min(f, 1); tips.append([*(c + rs.normal(size=3) * 0.03), w * (0.6 + 0.5 * min(L, 1.2)), a])
        y += rs.uniform(0.045, 0.08) * (1.2 - 0.5 * t)
    tips.append([*(ln(H) + V(0, 0.02, 0)), 0.4, 0]); u.tips = np.array(tips); return u
NAMES3 = dict(bollard=bollard, bridgeH=bridgeH, bridgeD=bridgeD, gatek=gatek, **{f'{n}{i}': (lambda f=f, i=i: f(i)) for n, f, c in (('house', house, 4), ('lampk', lampk, 2), ('paper', paper, 4), ('boatk', boatk, 2), ('cargo', cargo, 3), ('stallk', stallk, 2), ('quay', quay, 3), ('snow', snowlump, 3), ('fir', fir, 3)) for i in range(c)})
if __name__ == '__main__':
    k = float(sys.argv[2]) if len(sys.argv) > 2 else 1.0
    for n in (NAMES3 if sys.argv[1] == 'all' else sys.argv[1].split(',')): t = time.time(); u = NAMES3[n](); d = solid(u, k); hasattr(u, 'tips') and d.update(tips=u.tips); np.savez(f'work/props/{n}.npz', **d); print(n, d['v'].shape, round(time.time() - t, 1), 's', flush=True)
