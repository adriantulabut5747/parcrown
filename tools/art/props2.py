# Things that stand in the other two arenas: python3 props2.py name [coarser] -> work/props/name.npz
import sys, os; sys.path.insert(0, __file__.rsplit('/', 1)[0])
from props import *; from mats import shade2
def rockm(pal, k, sd, base=rockm): return base(pal, k * 0.55, sd, mc=('#80703a', '#b39a55', '#473c1f'))  # dry gold lichen, not jungle moss
GREY = ('#3a3d42', '#6d7278', '#a3a7a8'); RS = lambda s: np.random.RandomState(s)
def flatstone(c, h, sd, tilt=4): rs = RS(sd); s = box(c, h, 0.03, ry(rs.uniform(-9, 9)) @ rz(rs.uniform(-tilt, tilt)) @ rx(rs.uniform(-tilt, tilt))); d = nrm(V(rs.choice([-1, 1]), rs.uniform(-0.2, 0.5), rs.uniform(-1, 1))); return s.cut(half(V(*c) + d * h[0] * rs.uniform(0.75, 1.0), -d), 0.02).disp(lambda P: 0.02 * ridge(P, 4, 3, sd) + 0.01 * noise(P, 11, sd), 0.035)
# ---- Larchfall
def larch(i):  # bare lower trunk, limbs in loose tiers that dip and lift again; the needles are laid on later
    u = one(f'larch{i}', 0.04); rs = RS(300 + i); H = (6.6, 5.6, 7.4)[i]; R = (0.24, 0.2, 0.27)[i]; bark = lambda P: 0.03 * ridge(P * V(4, 0.7, 4), 1.6, 4, i) + 0.012 * noise(P * V(1, 0.5, 1), 16, i); m = wood(('#6d5444', '#7a5d49', '#5f4a3e')[i], '#2a1c14', (0, 1, 0), 11, 0.92, i, 0.02); lx, lz = rs.uniform(-0.35, 0.35, 2)
    ln = lambda y: V(lx * (y / H) ** 1.6 + 0.06 * np.sin(y * 1.3 + i), y, lz * (y / H) ** 1.6)
    u.add(tb([ln(0) - V(0, 0.3, 0), ln(H * 0.12), ln(H * 0.35), ln(H * 0.65), ln(H)], [R * 1.5, R, R * 0.8, R * 0.48, 0.03]).disp(bark, 0.05), 'b', m, k=0.05); tips = []
    for a in np.arange(5) * 1.257 + rs.uniform(0, 1): d = V(np.sin(a), 0, np.cos(a)); u.add(cone(V(0, 0.22, 0) + d * R * 0.6, d * R * rs.uniform(2.2, 3.2) + V(0, -0.1, 0), R * 0.42, R * 0.14).disp(bark, 0.05), 'b', m, k=0.08)
    y = H * 0.17; a = rs.uniform(0, 6.28); u.group('twig', vox=0.03)
    while y < H * 0.97:
        t = (y - H * 0.17) / (H * 0.8); L = (1.62 * (1 - t) ** 0.8 + 0.12) * rs.uniform(0.62, 1.12); a += 2.4 + rs.uniform(-0.35, 0.35); d = V(np.sin(a), 0, np.cos(a)); s = nrm(np.cross(d, V(0, 1, 0))) * rs.uniform(-0.2, 0.2); p = ln(y); sag = 0.34 * L * (1 - 0.6 * t)
        P = [p, p + d * L * 0.4 + V(0, -sag * 0.55, 0) + s * 0.4, p + d * L * 0.75 + V(0, -sag * 0.8, 0) + s, p + d * L + V(0, -sag * 0.35, 0) + s * 1.3]; u.add(tb(P, [0.05 * (1 - 0.6 * t) + 0.012, 0.032, 0.02, 0.01], 4), 'b', m, g='twig', k=0.02)
        for q, w in ((0.38, 0.8), (0.62, 1.0), (0.86, 0.95), (1.04, 0.7)):
            if q * L < 0.22: continue
            j = min(2, int(q * 3)); f = q * 3 - j; c = P[j] + (P[min(3, j + 1)] - P[j]) * min(f, 1.2); tips.append([*(c + rs.normal(size=3) * 0.05), w * (0.62 + 0.5 * min(L, 1.2)), a])
        y += rs.uniform(0.085, 0.15) * (1.15 - 0.45 * t)
    tips.append([*(ln(H) + V(0, 0.05, 0)), 0.5, 0]); u.tips = np.array(tips); return u
def birch(i):  # pale stems, two or three from one root
    u = one(f'birch{i}', 0.034); rs = RS(330 + i); tips = []
    def bk(P, N, s):
        a = np.arctan2(P[:, 0], P[:, 2]); b = fbm(P * V(2.2, 7.5, 2.2), 1.0, 3, i); ln = ss(0.28, 0.42, b); sc = ss(0.34, 0.5, fbm(P, 1.7, 3, i + 4)); col = mix(hexc('#d8d2c4'), hexc('#b7ad9c'), m1(ss(-0.3, 0.4, noise(P, 3, i)))); col = mix(col, hexc('#2c2823'), m1(np.clip(ln * 0.85 + sc * 0.9 + ss(0.75, 0.0, P[:, 1]) * ss(-0.2, 0.3, noise(P, 5, 3)), 0, 1))); col = mix(col, hexc('#c99a6c'), m1(ss(0.4, 0.55, noise(P * V(1, 3, 1), 4, 9)) * 0.35)); return Mat(len(P), col, -0.012 * ln - 0.02 * sc, 0.7)
    for j in range((2, 3, 1)[i]):
        a = j * 2.3 + i; d = V(np.sin(a), 0, np.cos(a)); H = (4.7, 4.0, 5.2)[i] * (1 - 0.16 * j); R = 0.15 - 0.02 * j; le = d * (0.55 + 0.3 * j); pt = lambda y: d * 0.12 + le * (y / H) ** 1.4 + V(0.07 * np.sin(y * 1.9 + j), y, 0.06 * np.cos(y * 1.6)); u.add(tb([pt(-0.2), pt(H * 0.3), pt(H * 0.65), pt(H)], [R * 1.35, R, R * 0.7, 0.03]), 'b', bk, k=0.05)
        for q in range(9): y = H * rs.uniform(0.4, 0.97); b = rs.uniform(0, 6.28); e = V(np.sin(b), 0, np.cos(b)); L = (1.15 - y / H * 0.65) * rs.uniform(0.8, 1.2); p = pt(y); u.add(tb([p, p + e * L * 0.5 + V(0, 0.3 * L, 0), p + e * L + V(0, 0.36 * L, 0)], [0.045, 0.028, 0.01], 4), 'b', bk, k=0.02); tips += [p + e * L + V(0, 0.36 * L, 0), p + e * L * 0.55 + V(0, 0.32 * L, 0)]
        tips.append(pt(H))
    u.tips = np.array(tips); return u
def dry(i):  # two tiles of wall laid without mortar: thin grey stones, some slipped, a few coping stones on edge
    u = one(f'dry{i}', 0.022); rs = RS(350 + i); m = [rockm(('#33363a', c, l), 0.35, 350 + i * 5 + j) for j, (c, l) in enumerate((('#6f7478', '#a5a9a8'), ('#7f7a70', '#b3ab9a'), ('#5d646c', '#949ca3')))]; y = 0.0
    for row in range(4):
        x = -1.02 + rs.uniform(-0.1, 0); h = rs.uniform(0.045, 0.065); top = row > 2
        while x < 0.98:
            w = rs.uniform(0.12, 0.26); gone = (row > 1 and rs.uniform() < 0.12 + 0.14 * i) or (i == 3 and row > 0 and -0.45 < x < 0.35)
            if not gone: u.add(flatstone((x + w, y + h, rs.uniform(-0.03, 0.03)), (w * 0.96, h * 0.98, rs.uniform(0.15, 0.2) - 0.012 * row), int(rs.randint(1e6)), 3 if row < 2 else 6), 'b', m[rs.randint(3)], k=0.0)
            x += 2 * w
        y += 2 * h * 0.94
    for j in range(5 + 3 * i): u.add(flatstone((rs.uniform(-0.9, 0.9), 0.03, rs.choice([-1, 1]) * rs.uniform(0.25, 0.42)), (rs.uniform(0.07, 0.15), 0.04, rs.uniform(0.06, 0.1)), 900 + j * 7 + i, 14), 'b', m[rs.randint(3)], k=0.0)
    return u
def rockg(i):  # split grey rock with lichen
    u = one(f'rockg{i}', 0.03); m = rockm(GREY, 0.55, 370 + i * 3); rs = RS(380 + i); k = [(1.0, 2), (0.85, 3), (0.6, 4), (1.05, 1)][i]
    for j in range(k[1] + 1): a = rs.uniform(0, 6.28); q = 0 if j == 0 else k[0] * rs.uniform(0.6, 1.1); r = k[0] * (1 if j == 0 else rs.uniform(0.3, 0.62)); u.add(crag((np.sin(a) * q, r * 0.42, np.cos(a) * q), r, 390 + i * 11 + j, (rs.uniform(0.8, 1.1), rs.uniform(0.9, 1.35), rs.uniform(0.7, 1.05)), n=9, layer=0.05), 'b', m, k=0.01)
    return u
def cliffg(i):  # upright grey crag, 9 wide, broken in columns
    u = one(f'cliffg{i}', 0.05); H = (4.4, 5.2)[i]
    def f(P):
        a, b, c = cells(P * V(0.9, 0.16, 0.9) + 0.12 * noise(P, 0.8, i)[:, None], 1.15, 401 + i); y = P[:, 1]; st = np.floor(y / 1.05 + c * 3.1); r = np.sin(st * 17.7 + c * 91) * 43758.5; r = r - np.floor(r); dep = 0.95 * fbm(P * V(1, 0.15, 1), 0.36, 3, 405 + i) + 0.55 * (c - 0.5) + 0.30 * (r - 0.5) - 0.20 * y - 0.26 * ss(0.12, 0.0, b - a) + 0.10 * ridge(P, 1.7, 4, 409 + i)
        return np.maximum(P[:, 2] - dep, y - H - 0.9 * fbm(P * V(1, 0, 1), 0.45, 3, 412 + i) - 0.5 * (c - 0.5)) * 0.55
    u.add(Shape(f, V(-4.6, -0.4, -2.4), V(4.6, H + 1.1, 1.9)), 'b', rockm(GREY, 0.45, 415 + i), k=0); return u
def bridgeT():  # squared timbers, crossed rails in worn red, two posts with a small lantern
    u = one('bridgeT', 0.022); rs = RS(420); L = 1.66
    for s in (1, -1): u.add(box((s * 1.2, -0.12, 0), (0.12, 0.12, 1.9), 0.02).disp(lambda P: 0.012 * noise(P * V(3, 3, 0.6), 5, 2), 0.02), 'b', wood('#5c4632', '#22160c', (0, 0, 1), 10, 0.88, 2, 0.012), k=0)
    for z in (-1.0, 1.0): u.add(box((0, -0.3, z), (1.36, 0.09, 0.1), 0.02), 'b', wood('#5c4632', '#22160c', (1, 0, 0), 10), k=0); [u.add(cone((s * 1.05, -1.2, z), (s * 0.98, -0.25, z), 0.12, 0.1), 'b', wood('#4d3b2a', '#1c120a', (0, 1, 0), 10), k=0) for s in (1, -1)]
    z = -L; j = 0
    while z < L - 0.02:
        w = min(rs.uniform(0.17, 0.25), L - z); c = ('#8c7355', '#7c6448', '#9b835f', '#6e5840', '#84694a')[rs.randint(5)]; u.add(box((rs.uniform(-0.04, 0.04), 0.01 + rs.uniform(-0.01, 0.01), z + w / 2), (rs.uniform(1.36, 1.44), 0.05, w / 2 - 0.011), 0.016, ry(rs.uniform(-1.2, 1.2))).disp(lambda P: 0.010 * ridge(P * V(0.7, 3, 6), 2, 3, j), 0.02), 'b', wood(c, '#2f2012', (1, 0, 0), 13, 0.86, j + 50, 0.007), k=0); [u.add(ell((s * 1.2, 0.065, z + w / 2), 0.02), 'b', iron(0.5), k=0) for s in (1, -1)]; z += w; j += 1
    red = lambda ax, sd: blend(wood('#8a3b2b', '#3a140d', ax, 12, 0.75, sd, 0.006), wood('#7f6a50', '#33241a', ax, 12, 0.85, sd), lambda P, N: ss(0.12, 0.42, fbm(P, 4.5, 3, sd)))
    for s in (1, -1):
        for zz in (-1.62, -0.55, 0.55, 1.62): u.add(box((s * 1.46, 0.12, zz), (0.065, 0.42 if abs(zz) > 1 else 0.34, 0.065), 0.015), 'b', red((0, 1, 0), 60 + s), k=0); u.add(box((s * 1.46, 0.56 if abs(zz) > 1 else 0.475, zz), (0.085, 0.022, 0.085), 0.01), 'b', wood('#6a5540', '#2c1d12'), k=0)
        u.add(box((s * 1.46, 0.40, 0), (0.035, 0.035, 1.62), 0.012), 'b', red((0, 0, 1), 64 + s), k=0)
        for a, b in ((-1.62, -0.55), (-0.55, 0.55), (0.55, 1.62)):
            for q in (0, 1): u.add(cone((s * 1.46, 0.08 if q else 0.37, a), (s * 1.46, 0.37 if q else 0.08, b), 0.022, 0.022), 'b', red((0, 0, 1), 66), k=0)
    for s, zz in ((1, 1.62), (-1, -1.62)): u.add(box((s * 1.46, 0.72, zz), (0.07, 0.1, 0.07), 0.01), 'b', glow('#ffb04a', 0.9), k=0); [u.add(box((s * 1.46 + x, 0.72, zz + y), (0.014, 0.11, 0.014), 0.004), 'b', iron(0.45), k=0) for x in (-0.07, 0.07) for y in (-0.07, 0.07)]; u.add(cone((s * 1.46, 0.83, zz), (s * 1.46, 0.95, zz), 0.115, 0.02), 'b', iron(0.45), k=0)
    return u
def bridgeC():  # great slabs of grey stone laid over piers
    u = one('bridgeC', 0.026); rs = RS(440); m = [rockm(('#33363a', c, l), 0.4, 440 + j) for j, (c, l) in enumerate((('#747a80', '#adb1b0'), ('#82807a', '#b7b2a6'), ('#646b73', '#9aa2a8')))]
    for z in (-0.62, 0.62):
        for j in range(3): u.add(flatstone((0, -0.95 + j * 0.27, z), (1.5 - 0.05 * j, 0.15, 0.34 - 0.03 * j), 441 + j + int(z * 10), 1.5), 'b', m[j], k=0)
    k = 0
    for z0, z1 in ((-1.72, -0.62), (-0.62, 0.55), (0.55, 1.74)):
        x = -1.46
        while x < 1.4:
            w = min(rs.uniform(0.62, 1.05), 1.46 - x); w = 1.46 - x if 1.46 - x - w < 0.4 else w; c = (x + w / 2, -0.01 + rs.uniform(-0.015, 0.015), (z0 + z1) / 2 + rs.uniform(-0.03, 0.03)); s = box(c, (w / 2 - 0.018, 0.10, (z1 - z0) / 2 - 0.018), 0.045, ry(rs.uniform(-1.6, 1.6)) @ rz(rs.uniform(-0.8, 0.8))); e = nrm(V(rs.choice([-1, 1]), 0.3, rs.choice([-1, 1]))); s = s.cut(half(V(*c) + e * V(w / 2, 0.1, (z1 - z0) / 2) * 1.05, -e), 0.04); u.add(s.disp(lambda P: 0.014 * ridge(P, 3.1, 4, 450 + k) + 0.006 * noise(P, 13, k), 0.03), 'b', m[rs.randint(3)], k=0); x += w; k += 1
    for s in (1, -1):
        for zz in (-1.62, -0.7, 0.35, 1.55): u.add(crag((s * (1.5 + rs.uniform(-0.03, 0.05)), 0.12, zz), rs.uniform(0.2, 0.29), 460 + int(zz * 10) + s, (0.75, 1.1, 0.95), n=9), 'b', m[rs.randint(3)], k=0)
    ivyrun(u, [((1.4, 0.12, -1.2), 0.3), ((-1.42, 0.12, 0.9), 0.35)], 8, ('#b07a2c', '#93502a', '#7f6a34')); return u
def stook():  # sheaves of hay stood together
    u = one('stook', 0.022); rs = RS(470); h = lambda sd: feather('#b8924a', '#6d4f22', '#e3c983', (0, 1, 0), 26, 0.016, sd, 0.85)
    for j in range(8): a = j * 0.785 + rs.uniform(-0.1, 0.1); d = V(np.sin(a), 0, np.cos(a)); u.add(tb([d * 0.42 + V(0, 0, 0), d * 0.2 + V(0, 0.52, 0), d * 0.1 + V(0, 0.8, 0), d * 0.24 + V(0, 1.08, 0)], [0.19, 0.14, 0.1, 0.17], 5).disp(lambda P: 0.016 * np.sin(np.arctan2(P[:, 0] - d[0] * 0.3, P[:, 2] - d[2] * 0.3) * 34 + 3 * noise(P, 2.5, j)) + 0.012 * noise(P * V(1, 0.3, 1), 14, j), 0.05), 'b', h(j), k=0.03)
    u.add(tor((0, 0.8, 0), 0.19, 0.032), 'b', cloth('#8a6a34', 50, rel=0.005), k=0.01); return u
def logs():  # a stack of split wood between two stakes
    u = one('logs', 0.024); rs = RS(480)
    def lm(c, sd): b = wood('#6a5340', '#2a1d13', (0, 0, 1), 9, 0.92, sd, 0.02); return lambda P, N, s: (lambda M, r, e: (setattr(M, 'col', mix(M.col, mix(hexc('#c9a26c'), hexc('#8f6639'), m1(ss(-0.2, 0.5, np.sin(r * 95) * 0.5 + 0.3 * noise(P, 9, sd)))), m1(e))), M)[1])(b(P, N, s), np.hypot(P[:, 0] - c[0], P[:, 1] - c[1]), ss(0.75, 0.9, np.abs(N[:, 2])))
    n = 0
    for row in range(4):
        for j in range(7 - row): c = (-0.93 + 0.31 * j + 0.155 * row + rs.uniform(-0.02, 0.02), 0.15 + 0.262 * row, rs.uniform(-0.06, 0.06)); r = rs.uniform(0.125, 0.158); u.add(cyl((c[0], c[1], c[2] - 0.55), (c[0], c[1], c[2] + 0.55), r, 0.02).disp(lambda P: 0.015 * noise(P * V(1, 1, 0.4), 9, n), 0.02), 'b', lm(c, 480 + n), k=0); n += 1
    for s in (1, -1): u.add(cone((s * 1.12, -0.2, 0.2), (s * 1.16, 1.15, 0.2), 0.06, 0.045), 'b', wood('#6b533c', '#2b1d12'), k=0)
    return u
def shing(sd, c='#6b5a4a', l='#94806a', d='#2b221a', snow=None):  # rows of split shingles on a slope that falls along z (and mirrored)
    dk, md, lt = map(hexc, (d, c, l))
    def g(P, N, s):
        q = np.abs(P[:, 2]) * 1.35; row = np.floor(q / 0.17); f = q / 0.17 - row; u_ = P[:, 0] / 0.15 + 0.5 * (row % 2) + 0.13 * np.sin(row * 7.1); k = np.floor(u_); fu = u_ - k; r = np.sin(k * 127.1 + row * 311.7 + sd) * 43758.5; r = r - np.floor(r); e = ss(0, 0.09, np.minimum(fu, 1 - fu)) * ss(0.0, 0.12, 1 - f); col = mix(md * 0.75, lt, m1(r)); col = mix(col, dk, m1(0.8 * (1 - e))); col = col * (1 + 0.18 * m1(ridge(P * V(8, 2, 1.5), 2, 3, sd))); mo = ss(0.25, 0.5, fbm(P, 1.3, 3, sd + 2)) * 0.6; col = mix(col, hexc('#6f7a3f'), m1(mo * (snow is None))); h = 0.035 * f * e + 0.02 * (r - 0.5) * e - 0.015 * (1 - e)
        if snow: w = ss(0.0, 0.18, fbm(P, 0.9, 3, sd + 3) + 0.42 * N[:, 1] - 0.05); col = mix(col, hexc(snow), m1(w)); h = mix(h, 0.05 + 0.01 * noise(P, 3, sd), w)
        return Mat(len(P), col, h, 0.88)
    return g
def cabin():  # a woodsman's cabin: round logs, shingles gone silver, a fieldstone chimney with the fire lit
    u = one('cabin', 0.028); rs = RS(500); W, D, H = 1.35, 1.0, 1.25
    for j in range(6):
        y = 0.12 + j * 0.215
        for s in (1, -1): u.add(cyl((-W - 0.16, y, s * D), (W + 0.16, y, s * D), 0.118, 0.02).disp(lambda P: 0.012 * noise(P * V(0.4, 1, 1), 8, j), 0.02), 'b', wood('#7a5c40', '#33220f', (1, 0, 0), 9, 0.9, 500 + j, 0.012), k=0); u.add(cyl((s * W, y + 0.1, -D - 0.16), (s * W, y + 0.1, D + 0.16), 0.118, 0.02), 'b', wood('#745840', '#33220f', (0, 0, 1), 9, 0.9, 510 + j, 0.012), k=0)
    u.add(box((0, H / 2, 0), (W, H / 2, D), 0.01), 'b', wood('#3f2f20', '#1c120a'), k=0)
    r = Shape(lambda P: np.maximum(np.maximum(P[:, 1] - (H + 0.98 - 0.80 * np.abs(P[:, 2])), (H + 0.80 - 0.80 * np.abs(P[:, 2])) - P[:, 1]) * 0.78, np.maximum(np.abs(P[:, 0]) - W - 0.36, np.abs(P[:, 2]) - D - 0.42)), V(-W - 0.4, 0.8, -D - 0.45), V(W + 0.4, H + 1.0, D + 0.45)); u.add(r, 'b', shing(520), k=0); g_ = Shape(lambda P: np.maximum(P[:, 1] - (H + 0.82 - 0.8 * np.abs(P[:, 2])), np.maximum(np.abs(P[:, 0]) - W, H - 0.1 - P[:, 1])) * 0.8, V(-W, H - 0.1, -D), V(W, H + 0.85, D)); u.add(g_, 'b', wood('#6e543c', '#2c1d10', (0, 1, 0), 8), k=0)
    u.add(cyl((-W - 0.4, H + 0.93, 0), (W + 0.4, H + 0.93, 0), 0.085, 0.02), 'b', wood('#6d5640', '#2a1b0f', (1, 0, 0), 9), k=0)
    u.add(box((0.25, 0.55, D + 0.09), (0.28, 0.5, 0.05), 0.01), 'b', wood('#8a5a33', '#3a2212', (0, 1, 0), 12), k=0); u.add(ell((0.44, 0.55, D + 0.16), 0.03), 'b', iron(), k=0)
    for x in (-0.62, 0.95): u.add(box((x, 0.72, D + 0.1), (0.2, 0.19, 0.03), 0.01), 'b', glow('#ffb452', 0.85), k=0); [u.add(box((x + a, 0.72 + b, D + 0.13), (c, d, 0.02), 0.006), 'b', wood('#54402c', '#22150b'), k=0) for a, b, c, d in ((0, 0, 0.016, 0.2), (0, 0, 0.2, 0.016), (0, 0.2, 0.24, 0.03), (0, -0.2, 0.24, 0.03), (0.22, 0, 0.03, 0.2), (-0.22, 0, 0.03, 0.2))]
    ch = rockm(('#33363a', '#7c7b77', '#b0aca1'), 0.3, 530); [u.add(flatstone((-0.75 + rs.uniform(-0.03, 0.03), H + 0.35 + j * 0.13, -0.35 + rs.uniform(-0.03, 0.03)), (0.24, 0.075, 0.22), 531 + j, 3), 'b', ch, k=0) for j in range(9)]; u.add(box((-0.75, H + 1.52, -0.35), (0.15, 0.03, 0.13), 0.01), 'b', glow('#ff7a28', 0.35), k=0)
    return u
def gateh():  # two great posts, a beam, and the horns of a goat cut from wood
    u = one('gateh', 0.026); w = lambda c, ax, sd: wood(c, '#24170c', ax, 8, 0.86, sd, 0.02)
    for s in (1, -1): u.add(tb([(s * 1.55, -0.2, 0), (s * 1.5, 1.4, 0.02), (s * 1.44, 2.85, 0)], [0.24, 0.2, 0.18]).disp(lambda P: 0.03 * ridge(P * V(4, 0.7, 4), 1.4, 3, 540 + s), 0.04), 'b', w('#6a5440', (0, 1, 0), 540 + s), k=0.02); [u.add(crag((s * 1.55 + x, 0.12, z), 0.24, 545 + int(x * 10) + s), 'b', rockm(GREY, 0.4, 546), k=0) for x, z in ((0.25, 0.1), (-0.22, 0.16), (0.05, -0.26))]; u.add(tor((s * 1.46, 2.3, 0), 0.2, 0.035), 'b', cloth('#c9b287', 60, rel=0.005), k=0); u.add(tor((s * 1.46, 2.24, 0), 0.2, 0.035), 'b', cloth('#c9b287', 60, rel=0.005), k=0)
    u.add(tb([(-2.0, 2.62, 0), (0, 2.78, 0), (2.0, 2.62, 0)], [0.15, 0.17, 0.15]).disp(lambda P: 0.02 * ridge(P * V(0.7, 4, 4), 1.4, 3, 550), 0.03), 'b', w('#6f5842', (1, 0, 0), 550), k=0.02)
    hd = Shape(lambda P: ell((0, 2.95, 0.12), (0.26, 0.36, 0.24)).f(P), V(-0.3, 2.55, -0.15), V(0.3, 3.35, 0.4)).join(ell((0, 2.68, 0.27), (0.15, 0.2, 0.15)), 0.1); u.add(hd, 'b', w('#8c6c4b', (0, 1, 0), 551), k=0.02)
    for s in (1, -1): u.add(tb([(s * 0.13, 3.2, 0.1), (s * 0.4, 3.7, 0.02), (s * 0.85, 3.72, -0.06), (s * 1.02, 3.3, 0.0), (s * 0.86, 3.05, 0.08)], [0.115, 0.105, 0.085, 0.055, 0.02]).disp(lambda P: 0.014 * np.sin(np.hypot(P[:, 0] - s * 0.5, P[:, 1] - 3.2) * 6 + np.arctan2(P[:, 1] - 3.25, P[:, 0] - s * 0.55) * 14), 0.02), 'b', w('#a58a63', (1, 0, 0), 552), k=0.02); u.add(ell((s * 0.12, 3.0, 0.32), 0.035), 'b', au(), k=0); u.add(ell((s * 0.33, 3.05, 0.1), (0.15, 0.05, 0.08), rz(-s * 25)), 'b', w('#8c6c4b', (1, 0, 0), 553), k=0.02)
    return u
def cairn():
    u = one('cairn', 0.02); rs = RS(560); y = 0; m = [rockm(('#33363a', c, l), 0.3, 560 + j) for j, (c, l) in enumerate((('#747a80', '#adb1b0'), ('#8a857a', '#bdb6a6')))]
    for j in range(7): r = 0.36 * (1 - j * 0.115); h = 0.075 * (1 - j * 0.05); u.add(ell((rs.uniform(-0.03, 0.03), y + h, rs.uniform(-0.03, 0.03)), (r, h * 1.1, r * rs.uniform(0.8, 1)), ry(rs.uniform(0, 180)) @ rz(rs.uniform(-5, 5))).disp(lambda P: 0.018 * ridge(P, 5, 3, j) + 0.014 * noise(P, 7, j), 0.03), 'b', m[j % 2], k=0); y += 2 * h * 0.92
    return u
def rail(i):  # split rail fence, two tiles
    u = one(f'rail{i}', 0.022); rs = RS(570 + i); w = lambda ax, sd: wood(('#8b7a63', '#7c6b56')[i % 2], '#33261a', ax, 10, 0.92, sd, 0.014)
    for x in (-0.98, 0.98): u.add(cone((x, -0.25, 0), (x + rs.uniform(-0.05, 0.05), 0.62, 0), 0.075, 0.062).disp(lambda P: 0.018 * ridge(P * V(5, 0.7, 5), 1.3, 3, i), 0.03), 'b', w((0, 1, 0), 571), k=0)
    for y in (0.24, 0.47):
        d = rs.uniform(-0.05, 0.05) if not (i == 1 and y > 0.4) else -0.4; u.add(tb([(-1.08, y, 0.05), (0, y + d * 0.4 - 0.02, 0.06), (1.08, y + d, 0.05)], [0.05, 0.055, 0.045], 4).disp(lambda P: 0.014 * ridge(P * V(0.8, 6, 6), 1.2, 3, i + 5), 0.02), 'b', w((1, 0, 0), 573 + int(y * 10)), k=0)
    return u
NAMES2 = dict(bridgeT=bridgeT, bridgeC=bridgeC, stook=stook, logs=logs, cabin=cabin, gateh=gateh, cairn=cairn, **{f'larch{i}': (lambda i=i: larch(i)) for i in range(3)}, **{f'birch{i}': (lambda i=i: birch(i)) for i in range(3)}, **{f'dry{i}': (lambda i=i: dry(i)) for i in range(4)}, **{f'rockg{i}': (lambda i=i: rockg(i)) for i in range(4)}, **{f'cliffg{i}': (lambda i=i: cliffg(i)) for i in range(2)}, **{f'rail{i}': (lambda i=i: rail(i)) for i in range(2)})
if __name__ == '__main__':
    k = float(sys.argv[2]) if len(sys.argv) > 2 else 1.0
    for n in sys.argv[1].split(','):
        t = time.time(); u = NAMES2[n](); d = solid(u, k)
        if hasattr(u, 'tips'): d['tips'] = u.tips
        np.savez(f'work/props/{n}.npz', **d); print(n, d['v'].shape, round(time.time() - t, 1), 's', flush=True)
