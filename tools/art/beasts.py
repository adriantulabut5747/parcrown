# The four legged ones.
from sdf import *; from mats import *; from mats import moss as mossm; from build import make
import sys, mats
fur = lambda *a, **k: mats.fur(*a, **{'clump': 1.0, **k})  # coats in locks; short coats turn it off

def legs4(u, x, yb, yf, zb, zf, s=1.0):  # bones of four legs: two parts and a foot each
    for sd, m in (('L', 1), ('R', -1)):
        u.bone('fUp' + sd, 'chest', m * x, yf, zf); u.bone('fLo' + sd, 'fUp' + sd, m * x, yf * 0.52, zf - 0.03 * s); u.bone('fFt' + sd, 'fLo' + sd, m * x, 0.055 * s, zf + 0.0 * s)
        u.bone('bUp' + sd, 'hips', m * x, yb, zb); u.bone('bLo' + sd, 'bUp' + sd, m * x * 1.05, yb * 0.5, zb - 0.1 * s); u.bone('bFt' + sd, 'bLo' + sd, m * x * 1.05, 0.055 * s, zb - 0.03 * s)

def eye(u, c, r, bone, iris='#e2a63a', out=(0.7, 0.1, 0.6), g='body', slit=False, white=None, lid=None, k=0.0):
    c = V(*c); o = nrm(out); u.both(ell(c, r), bone, glass('#0b0806'), g=g, k=k, soft=0.0015)
    up = V(0, 1, 0); sx = nrm(np.cross(up, o)); uy = np.cross(o, sx); ic = hexc(iris)
    def p(P, N, M):
        Q = P.copy(); Q[:, 0] = np.abs(Q[:, 0]); d = (Q - c) / r; q = np.sqrt((d ** 2).sum(1)); w = (q < 1.22) & ((d @ o) > -0.2)
        if not w.any(): return
        a, b = d @ sx, d @ uy; rr = np.sqrt(a * a + b * b); sgn = np.sign(P[:, 0]); aa = a * sgn
        col = np.where(m1(rr > 0.84), hexc(white or '#140d08'), ic * (0.55 + 0.75 * m1(ss(0.7, 0.2, rr))) * (1 + 0.5 * m1(ss(0.0, -0.7, b))))
        pu = (np.abs(a) / 0.2) ** 2 + (b / 0.62) ** 2 < 1 if slit else rr < 0.5
        col = np.where(m1(pu), V(0.006, 0.005, 0.005), col); hl = (aa - 0.3) ** 2 + (b - 0.38) ** 2 < 0.05; hl2 = (aa + 0.3) ** 2 + (b + 0.36) ** 2 < 0.012
        col = np.where(m1(hl | hl2), V(1, 1, 1), col); M.col[w] = col[w]; M.h[w] = 0; M.rough[w] = 0.12; M.metal[w] = 0; M.glow[w] = np.where(hl, 0.5, 0)[w]
    u.paints.append((p, None))

def scarf(u, bone, c, R0, r, ax, m=None, sx=(1, 1, 1), knot=None, L=0.12, g='body'):  # the side's colour, tied round a neck
    m = m or teamcloth(1, weave=0, fold=0.008); u.add(tor(c, R0, r, ax, sx), bone, m, g=g, k=0.012)
    if knot is not None:
        k = V(*knot); u.add(ell(k, r * 1.25), bone, m, g=g, k=0.01); u.add(cone(k, k + V(L * 0.35, -L, 0.02), r * 0.8, r * 0.5), bone, m, g=g, k=0.02); u.add(cone(k, k + V(-L * 0.3, -L * 0.85, 0.035), r * 0.8, r * 0.45), bone, m, g=g, k=0.02)
def fox():
    u = Unit('fox', tris=3400)
    u.bone('hips', None, 0, 0.43, -0.24); u.bone('spine', 'hips', 0, 0.45, -0.05); u.bone('chest', 'spine', 0, 0.45, 0.16); u.bone('neck', 'chest', 0, 0.55, 0.3); u.bone('head', 'neck', 0, 0.72, 0.4); u.bone('jaw', 'head', 0, 0.63, 0.5)
    for s, m in (('L', 1), ('R', -1)): u.bone('ear' + s, 'head', m * 0.13, 0.88, 0.34)
    u.bone('tail1', 'hips', 0, 0.45, -0.36); u.bone('tail2', 'tail1', 0, 0.43, -0.58); u.bone('tail3', 'tail2', 0, 0.45, -0.8); legs4(u, 0.115, 0.4, 0.4, -0.25, 0.2)
    O, W, D = '#d4601f', '#f3e6d2', '#33201a'
    flow = lambda P, N: np.where(m1(P[:, 2] > 0.3), V(0, 0.15, -1), V(0, -0.35, -1))
    orange = fur(O, '#7a2c10', '#f39a4a', flow, seed=1); white = fur(W, '#a8937c', '#fffaf0', flow, seed=2); sock = fur(D, '#120a08', '#5c3d2e', (0, -1, 0), seed=3)
    coat = blend(orange, white, lambda P, N: ss(0.0, 0.5, -N[:, 1] + 0.12 * noise(P, 16, 4)) * ss(0.62, 0.5, P[:, 1]) * (np.abs(P[:, 0]) < 0.2))
    u.add(ell((0, 0.44, -0.22), (0.145, 0.15, 0.2)), 'hips', coat, k=0.08); u.add(ell((0, 0.45, -0.02), (0.125, 0.13, 0.2)), 'spine', coat, k=0.1); u.add(ell((0, 0.44, 0.17), (0.15, 0.175, 0.17)), 'chest', coat, k=0.1)
    u.add(tube([(0, 0.48, 0.2, 0.14), (0, 0.58, 0.3, 0.13), (0, 0.68, 0.37, 0.13)]), 'neck', blend(orange, white, lambda P, N: ss(0.1, 0.4, N[:, 2] - 0.5 * N[:, 1] + 0.2 * noise(P, 14, 6))), k=0.08)
    for i in range(7):  # the ruff: tufts that break the outline
        a = -1.2 + i * 0.4; x = np.sin(a) * 0.13; u.add(cone((x, 0.57 + 0.02 * np.cos(i * 3), 0.25 + 0.1 * np.cos(a)), (x * 1.55, 0.42 + 0.03 * np.cos(i * 5), 0.24 + 0.13 * np.cos(a)), 0.055, 0.006), 'chest', white if abs(a) < 0.7 else orange, k=0.04)
    # Head: wide cheeks, a long neat muzzle, white below.
    face = lambda P, N: ss(0.735, 0.695, P[:, 1] - 0.1 * np.clip(np.abs(P[:, 0]) - 0.05, 0, 1) + 0.015 * noise(P, 18, 9)) * ss(0.36, 0.44, P[:, 2])
    hd = blend(orange, white, face); u.add(ell((0, 0.755, 0.41), (0.2, 0.165, 0.175)), 'head', hd, k=0.06)
    u.both(ell((0.1, 0.7, 0.44), (0.1, 0.085, 0.1)), 'head', hd, k=0.05); u.add(tube([(0, 0.725, 0.5, 0.105), (0, 0.705, 0.62, 0.062), (0, 0.7, 0.72, 0.038)]), 'head', hd, k=0.05)
    u.add(tube([(0, 0.655, 0.5, 0.06), (0, 0.652, 0.6, 0.035), (0, 0.662, 0.685, 0.02)]), 'jaw', white, k=0.012)
    u.add(ell((0, 0.722, 0.752), (0.03, 0.024, 0.024)), 'head', leather('#140e0d', 0.25), k=0.0)
    for s in (1, -1):
        for i in range(3): u.add(cone((s * 0.16, 0.71 - i * 0.03, 0.4 - i * 0.02), (s * (0.27 - i * 0.02), 0.66 - i * 0.045, 0.32 - i * 0.01), 0.04, 0.005), 'head', white if i else orange, k=0.03)
    ear = [(-0.075, 0), (0.075, 0), (0.05, 0.12), (0.012, 0.25), (-0.012, 0.25), (-0.06, 0.12)]; R = ry(18) @ rz(-14) @ rx(-8)
    ec = blend(orange, sock, lambda P, N: ss(0.99, 1.05, P[:, 1])); u.both(ext((0.125, 0.86, 0.35), ear, 0.026, R, 0.02).cut(ell((0.137, 0.93, 0.385), (0.042, 0.1, 0.028), R), 0.012), 'earL', ec, k=0.03)
    u.both(ell((0.134, 0.92, 0.36), (0.036, 0.075, 0.014), R), 'earL', white, k=0.01)
    eye(u, (0.088, 0.775, 0.545), (0.043, 0.05, 0.03), 'head', '#e8a92e', (0.45, 0.1, 0.88))
    # Legs: orange above, dark socks below.
    fl = blend(orange, sock, lambda P, N: ss(0.26, 0.17, P[:, 1] + 0.02 * noise(P, 20, 3)))
    u.both(cone((0.1, 0.42, 0.19), (0.115, 0.22, 0.17), 0.085, 0.05), 'fUpL', fl, k=0.06); u.both(cone((0.115, 0.22, 0.17), (0.115, 0.07, 0.2), 0.05, 0.037), 'fLoL', fl, k=0.03); u.both(ell((0.115, 0.035, 0.225), (0.048, 0.036, 0.066)), 'fFtL', sock, k=0.025)
    u.both(ell((0.1, 0.38, -0.24), (0.085, 0.14, 0.12)), 'bUpL', fl, k=0.06); u.both(cone((0.115, 0.3, -0.24), (0.12, 0.2, -0.34), 0.07, 0.044), 'bUpL', fl, k=0.04); u.both(cone((0.12, 0.2, -0.34), (0.12, 0.07, -0.29), 0.044, 0.035), 'bLoL', fl, k=0.02); u.both(ell((0.12, 0.035, -0.255), (0.047, 0.036, 0.068)), 'bFtL', sock, k=0.025)
    for x in (-0.018, 0.018): u.both(cone((0.115 + x, 0.045, 0.26), (0.115 + x, 0.03, 0.3), 0.017, 0.012), 'fFtL', sock, k=0.01); u.both(cone((0.12 + x, 0.045, -0.22), (0.12 + x, 0.03, -0.18), 0.017, 0.012), 'bFtL', sock, k=0.01)
    scarf(u, 'neck', (0, 0.585, 0.29), 0.135, 0.036, (0, 1, 0.62), knot=(0.0, 0.5, 0.425))
    for i in range(3): u.add(tor((-0.115, 0.13 + i * 0.026, 0.182), 0.044, 0.014, (0.15 - 0.12 * i, 1, 0.1)), 'fLoR', cloth('#ddd3bb', weave=0), k=0.004)
    # The brush.
    tl = blend(orange, white, lambda P, N: ss(-0.86, -0.93, P[:, 2] + 0.03 * noise(P, 14, 8)))
    u.add(tube([(0, 0.46, -0.34, 0.05), (0, 0.42, -0.48, 0.085), (0, 0.4, -0.66, 0.125), (0, 0.44, -0.84, 0.115), (0, 0.52, -1.0, 0.055), (0, 0.57, -1.08, 0.008)]), ['tail1', 'tail2', 'tail3'], tl, k=0.04, bend=0.03)
    for i in range(9): a = i * 2.4; z = -0.55 - i * 0.045; r = 0.1; x, y = np.cos(a) * r, np.sin(a) * r; u.add(cone((x * 0.7, 0.41 + y * 0.7 + (i - 4) * 0.006, z), (x * 1.35, 0.42 + y * 1.3 + (i - 4) * 0.008, z - 0.12), 0.04, 0.004), 'tail2' if i < 5 else 'tail3', tl, k=0.03)
    return u

def moss():
    u = Unit('moss', tris=2300); u.bone('body', None, 0, 0.3, 0); u.bone('head', 'body', 0, 0.3, 0.27); u.bone('jaw', 'head', 0, 0.22, 0.32); u.bone('cap', 'body', 0, 0.6, -0.04)
    for s, m in (('L', 1), ('R', -1)): u.bone('f' + s, 'body', m * 0.17, 0.2, 0.15); u.bone('b' + s, 'body', m * 0.17, 0.2, -0.15)
    lich = lambda P, N: 0.55 * ss(0.20, 0.42, fbm(P, 5.5, 4, 77)) * ss(-0.5, 0.3, N[:, 1]); li = plain('#a3a274', 0.95); mo = mossm(seed=1)
    st = blend(stone('#877e6d', '#d2c8b0', '#372f26', 0.022, 1.0, 3.0, 2), li, lich); st2 = blend(stone('#777467', '#bdb7a5', '#322d27', 0.02, 0.9, 4.0, 5), li, lich)
    # Overlapping slabs, each cut to flat faces: rock that broke, not pebbles.
    def slab(c, r, R, n=7, sd=0, k=0.018):
        rs = np.random.RandomState(sd); s = ell(c, r, R)
        for _ in range(n): d = nrm(rs.normal(size=3)); d[1] = abs(d[1]) * 0.8 - 0.1; d = nrm(d); s = s.cut(half(V(*c) + d * (np.abs(d) @ V(*r)) * rs.uniform(0.6, 0.74), -d), k * 0.45)
        return s.disp(lambda P: 0.011 * ridge(P, 5, 4, sd) + 0.006 * noise(P, 13, sd + 1) + 0.0035 * noise(P, 34, sd + 2), 0.022)  # chipped, not polished
    u.add(slab((0, 0.32, -0.02), (0.29, 0.25, 0.31), ry(10), 9, 3), 'body', st, k=0.02)
    for i, (c, r, a) in enumerate([((0.17, 0.42, 0.06), (0.17, 0.15, 0.18), 30), ((-0.16, 0.44, 0.0), (0.18, 0.16, 0.17), -40), ((0.04, 0.5, -0.12), (0.2, 0.14, 0.18), 70), ((-0.1, 0.34, -0.24), (0.15, 0.15, 0.13), 10), ((0.16, 0.3, -0.22), (0.13, 0.15, 0.13), 50)]): u.add(slab(c, r, ry(a) @ rz(a * 0.3), 6, i + 11), 'body', st if i % 2 else st2, k=0.012)
    for i, (x, y, z, h) in enumerate([(-0.07, 0.48, -0.27, 0.15), (0.08, 0.44, -0.29, 0.13), (0.0, 0.34, -0.33, 0.12), (-0.18, 0.4, -0.2, 0.1), (0.2, 0.4, -0.17, 0.1)]): u.add(slab((x, y, z), (0.05, h, 0.06), rx(-42) @ rz(x * -120), 5, i + 31, 0.008), 'body', st2, k=0.01)
    u.add(ell((0.02, 0.6, -0.03), (0.2, 0.075, 0.2)).disp(lambda P: 0.024 * noise(P, 13, 3), 0.03), 'body', mo, k=0.03, soft=0.012); u.add(ell((-0.15, 0.54, 0.1), (0.09, 0.05, 0.1)).disp(lambda P: 0.016 * noise(P, 16, 5), 0.02), 'body', mo, k=0.02, soft=0.01); u.add(ell((0.19, 0.5, -0.12), (0.08, 0.06, 0.1)).disp(lambda P: 0.016 * noise(P, 16, 6), 0.02), 'body', mo, k=0.02, soft=0.01)
    # Head: a brow like a ledge, gold eyes under it, stub teeth.
    u.add(slab((0, 0.29, 0.31), (0.17, 0.135, 0.13), rx(8), 7, 8), 'head', st, k=0.02); u.add(slab((0, 0.4, 0.36), (0.19, 0.055, 0.1), rx(14), 6, 9, 0.01), 'head', st2, k=0.012); u.add(slab((0, 0.2, 0.33), (0.14, 0.05, 0.1), rx(-4), 5, 10, 0.01), 'jaw', st2, k=0.008); u.add(ell((0.03, 0.45, 0.33), (0.13, 0.035, 0.08)).disp(lambda P: 0.014 * noise(P, 17, 8), 0.02), 'head', mo, k=0.015, soft=0.01)
    eye(u, (0.085, 0.325, 0.42), (0.045, 0.042, 0.03), 'head', '#ffc23a', (0.3, 0.02, 1))
    for i in range(4): u.add(cone((-0.075 + i * 0.05, 0.225, 0.42), (-0.075 + i * 0.05, 0.262, 0.43), 0.018, 0.012), 'jaw', bony('#d9d0ba', '#8d8570'), k=0.003)
    for b, z in (('f', 0.17), ('b', -0.17)): u.both(cone((0.16, 0.2, z * 0.9), (0.18, 0.07, z * 1.1), 0.085, 0.082).disp(lambda P: 0.012 * noise(P, 9, 2), 0.015), b + 'L', st, k=0.02); u.both(ell((0.183, 0.045, z * 1.1 + 0.015), (0.092, 0.045, 0.095)).cut(half((0, 0.004, 0), (0, 1, 0)), 0.01), b + 'L', st2, k=0.015); [u.both(ell((0.145 + j * 0.036, 0.028, z * 1.1 + 0.098), (0.017, 0.02, 0.016)), b + 'L', bony('#6b6353', '#3a342a'), k=0.006) for j in range(3)]
    shroom(u, 'cap', (0.06, 0.62, -0.05), 0.13, 0.085); shroom(u, 'cap', (-0.05, 0.63, 0.03), 0.08, 0.05); shroom(u, 'body', (-0.17, 0.5, -0.09), 0.055, 0.036)
    u.group('gear', vox=0.0115); scarf(u, 'body', (0, 0.285, 0.225), 0.196, 0.04, (0, 0.3, 1), sx=(1.14, 1, 1), knot=(0.17, 0.15, 0.3), L=0.13, g='gear', m=teamcloth(1, weave=0.5, fold=0.03)); return u
def shroom(u, bone, c, h, r, g='body', col='#c23a26'):
    x, y, z = c; u.add(tube([(x, y - 0.03, z, r * 0.36), (x + r * 0.1, y + h * 0.5, z, r * 0.3), (x + r * 0.05, y + h, z, r * 0.28)], 4), bone, plain('#efe4cc', 0.7), g=g, k=0.01)
    dots = lambda P, N: ss(0.36, 0.28, cells(P, 1.55 / r * 1.0, 5)[0]) * (N[:, 1] > 0.05); capm = blend(blend(plain(col, 0.35), plain('#fff4df', 0.6), dots), plain('#e8d3b0', 0.8), lambda P, N: ss(0.0, -0.3, N[:, 1])); u.add(ell((x + r * 0.05, y + h, z), (r, r * 0.72, r)).cut(half((x, y + h - r * 0.12, z), (0, 1, 0)), 0.01), bone, capm, g=g, k=0.004)

def monkeys():
    fur = lambda *a, **k: mats.fur(*a, **{'clump': 0.9, 'lock': 0.55, **k})
    u = Unit('monkeys', tris=2750); BR, TN = '#7a4a28', '#e2b183'
    fr = fur(BR, '#33190b', '#b87a48', lambda P, N: nrm(np.stack([0.3 * np.sign(P[:, 0]), -1 + 0 * P[:, 0], -0.4 + 0 * P[:, 0]], 1)), 26, 0.008, seed=3); f0 = fr; fr = blend(f0, fur('#4c2a16', '#1d0e06', '#8a5732', lambda P, N: nrm(np.stack([0.3 * np.sign(P[:, 0]), -1 + 0 * P[:, 0], -0.4 + 0 * P[:, 0]], 1)), 24, 0.009, seed=5), lambda P, N: ss(0.15, 0.75, -N[:, 2] * 0.55 + np.maximum(N[:, 1], 0) * 0.75 + 0.35 * noise(P, 9, 4))); tn = skin(TN, '#d98a63'); hand = leather('#6b4a35', 0.6, 40); palm = skin('#c98f63', '#a86a48')
    u.bone('hips', None, 0, 0.27, -0.05); u.bone('spine', 'hips', 0, 0.36, -0.03); u.bone('chest', 'spine', 0, 0.46, 0.0); u.bone('neck', 'chest', 0, 0.56, 0.03); u.bone('head', 'neck', 0, 0.6, 0.05); u.bone('jaw', 'head', 0, 0.6, 0.16)
    for s, m in (('L', 1), ('R', -1)):
        u.bone('arm' + s, 'chest', m * 0.13, 0.52, 0.02); u.bone('fore' + s, 'arm' + s, m * 0.22, 0.39, 0.0); u.bone('hand' + s, 'fore' + s, m * 0.25, 0.22, 0.05); u.bone('w' + s, 'hand' + s, m * 0.25, 0.18, 0.06); u.bone('leg' + s, 'hips', m * 0.085, 0.25, -0.03); u.bone('shin' + s, 'leg' + s, m * 0.13, 0.15, 0.04); u.bone('foot' + s, 'shin' + s, m * 0.13, 0.045, -0.02); u.bone('ear' + s, 'head', m * 0.21, 0.76, 0.03)
    for i in range(4): u.bone(f'tail{i + 1}', 'hips' if not i else f'tail{i}', 0, 0.27 + [0, 0.02, 0.16, 0.34][i], -0.13 - [0, 0.14, 0.24, 0.24][i])
    bel = blend(fr, fur(TN, '#a5714a', '#f6d9b4', (0, -1, 0), 24, 0.005), lambda P, N: ss(0.35, 0.7, N[:, 2] + 0.2 * noise(P, 14, 2)))
    u.add(ell((0, 0.29, -0.04), (0.125, 0.12, 0.115)), 'hips', bel, k=0.05); u.add(ell((0, 0.44, 0.0), (0.135, 0.14, 0.11)), 'chest', bel, k=0.08); u.add(ell((0, 0.56, 0.03), 0.075), 'neck', fr, k=0.04)
    u.add(ell((0, 0.755, 0.05), (0.205, 0.185, 0.19)), 'head', fr, k=0.03); fm = lambda P, N: ss(1.05, 0.94, np.minimum(np.hypot((np.abs(P[:, 0]) - 0.066) / 0.085, (P[:, 1] - 0.785) / 0.088), np.hypot(P[:, 0] / 0.12, (P[:, 1] - 0.675) / 0.08))) * (P[:, 2] > 0.1)
    u.group('body'); u.add(ell((0, 0.755, 0.054), (0.2, 0.18, 0.2)), 'head', blend(fr, tn, fm), k=0.004, soft=0.002); u.add(ell((0, 0.68, 0.215), (0.098, 0.068, 0.07)), 'head', tn, k=0.03); u.add(ell((0, 0.632, 0.2), (0.072, 0.034, 0.06)), 'jaw', tn, k=0.012); u.add(ell((0, 0.725, 0.262), (0.03, 0.02, 0.02)), 'head', leather('#5a3626', 0.5), k=0.008)
    def grin(P, N, M):  # a thief's grin, wider on one side, with a row of teeth
        x = P[:, 0] - 0.006; front = P[:, 2] > 0.19; q = 1 - (x / 0.076) ** 2; up = 0.652 + 5.2 * x * x + 0.1 * x; lo = up - 0.04 * np.clip(q, 0, 1) ** 0.8
        y = P[:, 1]; ins = np.minimum(np.minimum(up - y, y - lo), 0.076 - np.abs(x)); lip = ss(-0.0075, -0.0035, ins) * front; m = ss(-0.001, 0.0015, ins) * front; tooth = ss(0.0, 0.0015, y - (up - 0.0145 - 0.0015 * np.cos(x * 190))) * ss(0.0008, 0.0024, np.abs(((x + 0.0105) / 0.021) % 1 - 0.5) * 0.021 * -1 + 0.0105) * m
        M.col[:] = mix(M.col, hexc('#5a2a18'), m1(lip)); M.col[:] = mix(M.col, mix(hexc('#3a0f10'), hexc('#c4525a'), m1(ss(0.018, 0.034, up - y + 0.1 * np.abs(x)))), m1(m)); M.col[:] = mix(M.col, hexc('#fbf3e2'), m1(tooth))
        b = np.abs(P[:, 0]) - 0.066; w = ss(0.0105, 0.006, np.hypot(np.maximum(np.abs(b) - 0.03, 0), y - 0.846 - 0.3 * b)) * (P[:, 2] > 0.12); M.col[:] = mix(M.col, hexc('#4a2716'), m1(w))
    u.paints.append((grin, None)); eye(u, (0.066, 0.785, 0.225), (0.036, 0.046, 0.026), 'head', '#8a4a1c', (0.18, 0.02, 1))
    for i in range(5): a = -0.7 + i * 0.35; u.add(cone((np.sin(a) * 0.05, 0.91, 0.06), (np.sin(a) * 0.11, 1.0 + 0.03 * np.cos(a * 2) + 0.012 * (i % 2), 0.05 + 0.02 * (i % 2)), 0.035, 0.005), 'head', fr, k=0.03)
    u.both(ell((0.222, 0.765, 0.035), (0.062, 0.07, 0.03), ry(-18)), 'earL', fr, k=0.01); u.both(ell((0.226, 0.765, 0.054), (0.044, 0.05, 0.022), ry(-18)), 'earL', tn, k=0.004)
    u.both(cone((0.115, 0.52, 0.01), (0.22, 0.38, 0.0), 0.062, 0.045), 'armL', fr, k=0.04); u.both(cone((0.22, 0.38, 0.0), (0.25, 0.24, 0.045), 0.045, 0.04), 'foreL', fr, k=0.015); u.both(ell((0.253, 0.19, 0.055), (0.055, 0.058, 0.052)), 'handL', palm, k=0.014)
    for i in range(3): u.both(cone((0.222 + i * 0.032, 0.155, 0.08), (0.216 + i * 0.038, 0.105, 0.102), 0.023, 0.018), 'handL', palm, k=0.008)
    u.both(cone((0.212, 0.19, 0.075), (0.178, 0.158, 0.105), 0.021, 0.016), 'handL', palm, k=0.008)
    u.both(cone((0.085, 0.26, -0.02), (0.13, 0.155, 0.045), 0.08, 0.055), 'legL', fr, k=0.04); u.both(cone((0.13, 0.155, 0.045), (0.13, 0.05, -0.01), 0.05, 0.035), 'shinL', fr, k=0.015); u.both(ell((0.135, 0.028, 0.04), (0.045, 0.028, 0.085)), 'footL', hand, k=0.015)
    for i in range(3): u.both(ell((0.108 + i * 0.027, 0.02, 0.118), (0.014, 0.016, 0.02)), 'footL', hand, k=0.006)
    u.add(tube([(0, 0.26, -0.12, 0.034), (0.0, 0.25, -0.22, 0.03), (0, 0.36, -0.34, 0.028), (0.0, 0.52, -0.38, 0.027), (0.03, 0.68, -0.36, 0.028), (0.09, 0.77, -0.3, 0.027), (0.13, 0.73, -0.25, 0.02)], 5), ['tail1', 'tail2', 'tail3', 'tail4'], fr, k=0.02)
    scarf(u, 'neck', (0, 0.545, 0.03), 0.095, 0.036, (0, 1, 0.2), knot=(0.06, 0.52, 0.12), L=0.12)
    # What it steals goes on its back: a stoppered bottle of Ink on a cord.
    u.group('gear', vox=0.009, dens=1.2); inkb = blend(glass('#12204e', 0.06), plain('#f1e6cc', 0.7), lambda P, N: ss(0.004, 0.0, np.maximum(np.abs(P[:, 1] - 0.405) - 0.022, np.abs(P[:, 0] - 0.0) - 0.034)) * (N[:, 2] < -0.3))
    u.add(ell((0, 0.405, -0.165), (0.066, 0.068, 0.058)), 'chest', inkb, g='gear', k=0.0); u.add(cyl((0, 0.46, -0.165), (0, 0.505, -0.165), 0.026, 0.006), 'chest', glass('#12204e', 0.06), g='gear', k=0.012); u.add(tor((0, 0.482, -0.165), 0.029, 0.009, (0, 1, 0)), 'chest', leather('#c79a5a', 0.7), g='gear', k=0.002); u.add(cyl((0, 0.505, -0.165), (0.002, 0.535, -0.166), 0.022, 0.006), 'chest', wood('#c49a66', '#8a6238'), g='gear', k=0.001)
    u.add(tube([(0.03, 0.485, -0.16, 0.0085), (0.11, 0.53, -0.07, 0.0085), (0.115, 0.525, 0.06, 0.0085), (0.03, 0.46, 0.112, 0.0085), (-0.08, 0.38, 0.105, 0.0085), (-0.135, 0.35, 0.0, 0.0085), (-0.09, 0.4, -0.11, 0.0085), (-0.03, 0.47, -0.155, 0.0085)], 5), 'chest', leather('#d9b98a', 0.8), g='gear', k=0.002); return u

def hounds():
    u = Unit('hounds', tris=2700); DB, W = '#4a2d1c', '#efe4d2'
    u.bone('hips', None, 0, 0.42, -0.2); u.bone('spine', 'hips', 0, 0.44, -0.03); u.bone('chest', 'spine', 0, 0.45, 0.16); u.bone('neck', 'chest', 0, 0.54, 0.27); u.bone('head', 'neck', 0, 0.7, 0.34); u.bone('jaw', 'head', 0, 0.635, 0.42)
    for s, m in (('L', 1), ('R', -1)): u.bone('ear' + s, 'head', m * 0.15, 0.83, 0.3)
    u.bone('tail1', 'hips', 0, 0.48, -0.34); u.bone('tail2', 'tail1', 0, 0.58, -0.46); u.bone('tail3', 'tail2', 0, 0.7, -0.52); legs4(u, 0.125, 0.4, 0.42, -0.22, 0.2)
    flow = (0, -0.4, -1); dk = fur(DB, '#1c0f08', '#8a5a38', flow, 38, 0.004, 0.62, 3); wh = fur(W, '#a8967c', '#fffdf6', flow, 38, 0.004, 0.7, 4); tan = fur('#a8622e', '#5a2f12', '#d9975a', flow, 38, 0.004, 0.65, 5)
    coat = blend(dk, wh, lambda P, N: ss(0.05, 0.45, -N[:, 1] + 0.15 * noise(P, 13, 4)) * ss(0.56, 0.44, P[:, 1])); ch = blend(dk, wh, lambda P, N: ss(0.35, 0.6, N[:, 2] - 0.35 * N[:, 1] + 0.18 * noise(P, 10, 6)))
    u.add(ell((0, 0.44, -0.2), (0.135, 0.145, 0.17)), 'hips', coat, k=0.06); u.add(ell((0, 0.45, -0.02), (0.125, 0.125, 0.2)), 'spine', coat, k=0.1); u.add(ell((0, 0.44, 0.15), (0.165, 0.19, 0.17)), 'chest', ch, k=0.1); u.add(tube([(0, 0.5, 0.2, 0.13), (0, 0.6, 0.28, 0.115), (0, 0.68, 0.32, 0.11)]), 'neck', ch, k=0.06)
    hm = blend(dk, wh, lambda P, N: np.maximum(ss(0.035, 0.018, np.abs(P[:, 0]) + 0.006 * noise(P, 20, 3)) * ss(0.36, 0.42, P[:, 2]), ss(0.45, 0.5, P[:, 2] + 0.02 * noise(P, 15, 5)))); hm = blend(hm, tan, lambda P, N: ss(0.028, 0.02, np.hypot(np.abs(P[:, 0]) - 0.075, P[:, 1] - 0.86)) * (P[:, 2] > 0.35))
    u.add(ell((0, 0.775, 0.33), (0.185, 0.16, 0.175)), 'head', hm, k=0.04); u.add(ell((0, 0.705, 0.48), (0.092, 0.075, 0.12)), 'head', hm, k=0.05); u.both(ell((0.042, 0.672, 0.545), (0.05, 0.048, 0.055)), 'head', wh, k=0.02); u.add(tube([(0, 0.635, 0.4, 0.07), (0, 0.622, 0.5, 0.05), (0, 0.63, 0.565, 0.03)]), 'jaw', wh, k=0.01)
    u.add(ell((0, 0.735, 0.598), (0.042, 0.032, 0.03)), 'head', leather('#15100f', 0.15), k=0.004); u.add(tube([(0.018, 0.652, 0.5, 0.026), (0.025, 0.636, 0.585, 0.031), (0.029, 0.594, 0.616, 0.031), (0.030, 0.566, 0.614, 0.022)], 14, flat=((0, 0.5, 0.85), 0.36)), 'jaw', blend(plain('#e0686c', 0.28), plain('#a83c46', 0.35), lambda P, N: ss(0.007, 0.0015, np.abs(P[:, 0] - 0.028 - 0.003 * np.sin(P[:, 1] * 60))) * ss(0.555, 0.58, P[:, 1])), k=0.004)
    eye(u, (0.082, 0.79, 0.468), (0.042, 0.046, 0.03), 'head', '#7a4218', (0.35, 0.08, 1))
    u.both(tube([(0.14, 0.88, 0.3, 0.045), (0.215, 0.87, 0.31, 0.062), (0.245, 0.78, 0.335, 0.066), (0.235, 0.69, 0.345, 0.045), (0.225, 0.655, 0.345, 0.012)], 5, flat=((1, 0.1, 0.35), 0.42)), 'earL', dk, k=0.02)
    sl = blend(dk, wh, lambda P, N: ss(0.2, 0.14, P[:, 1] + 0.025 * noise(P, 14, 8)))
    u.both(cone((0.11, 0.44, 0.17), (0.125, 0.23, 0.17), 0.09, 0.056), 'fUpL', sl, k=0.06); u.both(cone((0.125, 0.23, 0.17), (0.125, 0.07, 0.2), 0.055, 0.044), 'fLoL', sl, k=0.02); u.both(ell((0.127, 0.04, 0.225), (0.058, 0.042, 0.075)), 'fFtL', wh, k=0.02)
    u.both(ell((0.108, 0.4, -0.2), (0.085, 0.15, 0.12)), 'bUpL', sl, k=0.05); u.both(cone((0.12, 0.31, -0.2), (0.13, 0.2, -0.31), 0.07, 0.046), 'bUpL', sl, k=0.03); u.both(cone((0.13, 0.2, -0.31), (0.13, 0.07, -0.25), 0.045, 0.04), 'bLoL', sl, k=0.015); u.both(ell((0.132, 0.04, -0.22), (0.056, 0.042, 0.075)), 'bFtL', wh, k=0.02)
    for x in (-0.024, 0.024): u.both(ell((0.127 + x, 0.035, 0.286), (0.021, 0.026, 0.024)), 'fFtL', wh, k=0.008); u.both(ell((0.132 + x, 0.035, -0.16), (0.021, 0.026, 0.024)), 'bFtL', wh, k=0.008)
    u.add(tube([(0, 0.48, -0.33, 0.05), (0, 0.56, -0.45, 0.045), (0, 0.68, -0.53, 0.04), (0, 0.8, -0.54, 0.03), (0, 0.86, -0.51, 0.008)], 5), ['tail1', 'tail2', 'tail3'], blend(dk, wh, lambda P, N: ss(0.74, 0.77, P[:, 1])), k=0.03)
    u.add(tor((0, 0.605, 0.285), 0.13, 0.03, (0, 0.88, 0.55)), 'neck', teamcloth(1, weave=0, fold=0.003), k=0.004)
    for i in range(8): a = i * 0.785 + 0.4; q = V(np.sin(a) * 0.157, 0.605 - 0.55 * np.cos(a) * 0.157, 0.285 + 0.88 * np.cos(a) * 0.157) ; u.add(ell(q, 0.0135), 'neck', gold(), k=0.001)
    u.add(ell((0, 0.485, 0.445), (0.034, 0.038, 0.013)), 'neck', gold(0.15, 0.1), k=0.002); return u

def goat():
    fur = mats.fur; u = Unit('goat', tris=3400); wl = fur('#e9dcc2', '#8d7a5c', '#fffaf0', lambda P, N: nrm(np.stack([0.25 * P[:, 0], -1 + 0 * P[:, 0], -0.25 + 0 * P[:, 0]], 1)), 17, 0.016, 0.9, 3); fc = fur('#ded0b4', '#9c8a6c', '#fff8ea', (0, 0.3, -1), 34, 0.004, 0.8, 5); hn = lambda s: horn('#26211f', '#6d645a', 12, 0.38, s, 0.011); hf = leather('#1c1715', 0.35)
    u.bone('hips', None, 0, 0.56, -0.25); u.bone('spine', 'hips', 0, 0.6, -0.04); u.bone('chest', 'spine', 0, 0.6, 0.2); u.bone('neck', 'chest', 0, 0.72, 0.34); u.bone('head', 'neck', 0, 0.92, 0.44); u.bone('jaw', 'head', 0, 0.84, 0.53)
    for s, m in (('L', 1), ('R', -1)): u.bone('ear' + s, 'head', m * 0.14, 0.95, 0.4)
    u.bone('beard', 'jaw', 0, 0.78, 0.6); u.bone('tail1', 'hips', 0, 0.68, -0.48); legs4(u, 0.14, 0.48, 0.5, -0.28, 0.24, 1.15)
    u.add(ell((0, 0.58, -0.24), (0.2, 0.2, 0.23)), 'hips', wl, k=0.08); u.add(ell((0, 0.6, -0.02), (0.205, 0.205, 0.26)), 'spine', wl, k=0.1); u.add(ell((0, 0.6, 0.2), (0.215, 0.24, 0.21)), 'chest', wl, k=0.1); u.add(tube([(0, 0.66, 0.26, 0.19), (0, 0.78, 0.36, 0.155), (0, 0.9, 0.41, 0.13)]), 'neck', wl, k=0.08)
    for i in range(26):  # hanging wool: long locks round the belly and chest
        a = i * 2.39996; z = -0.42 + (i % 13) * 0.067; s = 1 if i % 2 else -1; y = 0.46 + 0.04 * np.sin(a); x = s * (0.17 + 0.02 * np.cos(a)); u.add(cone((x, y, z), (x * 1.08 + 0.01 * np.sin(a), y - 0.17 - 0.05 * np.cos(a * 1.7), z - 0.035), 0.055, 0.006), 'hips' if z < -0.12 else 'chest' if z > 0.12 else 'spine', wl, k=0.035)
    for i in range(7): a = -1.1 + i * 0.37; u.add(cone((np.sin(a) * 0.13, 0.62, 0.38 + 0.05 * np.cos(a)), (np.sin(a) * 0.16, 0.37 - 0.05 * np.cos(a * 2), 0.4 + 0.07 * np.cos(a)), 0.065, 0.008), 'chest', wl, k=0.04)
    u.add(ell((0, 0.95, 0.44), (0.145, 0.14, 0.15)), 'head', fc, k=0.05); u.add(tube([(0, 0.92, 0.52, 0.105), (0, 0.87, 0.64, 0.075), (0, 0.845, 0.7, 0.062)]), 'head', fc, k=0.05); u.add(tube([(0, 0.835, 0.54, 0.06), (0, 0.805, 0.63, 0.045), (0, 0.8, 0.685, 0.036)]), 'jaw', fc, k=0.012); u.add(ell((0, 0.865, 0.752), (0.046, 0.028, 0.022)), 'head', leather('#4a3530', 0.35), k=0.012)
    u.both(ell((0.026, 0.862, 0.766), (0.009, 0.006, 0.01)), 'head', plain('#0c0807'), k=0); u.add(cone((0, 0.79, 0.64), (0, 0.6, 0.62), 0.045, 0.006), 'beard', wl, k=0.02); u.both(cone((0.022, 0.79, 0.62), (0.03, 0.65, 0.6), 0.035, 0.005), 'beard', wl, k=0.02)
    eye(u, (0.108, 0.965, 0.54), (0.036, 0.042, 0.034), 'head', '#e8a21e', (0.75, 0.05, 0.65)); u.both(ell((0.1, 1.005, 0.55), (0.05, 0.02, 0.045), rz(-20)), 'head', fc, k=0.012)
    u.both(tube([(0.13, 0.98, 0.4, 0.03), (0.21, 0.96, 0.4, 0.038), (0.29, 0.91, 0.41, 0.026), (0.32, 0.88, 0.42, 0.006)], 4, flat=((0, 0.3, 1), 0.45)), 'earL', fc, k=0.015)
    u.both(tube([(0.055, 1.05, 0.44, 0.052), (0.085, 1.17, 0.4, 0.05), (0.13, 1.27, 0.28, 0.043), (0.18, 1.29, 0.13, 0.034), (0.23, 1.22, 0.02, 0.023), (0.26, 1.13, -0.02, 0.005)], 6), 'head', hn(1), k=0.012)
    for i in range(4): u.add(cone((0.0 + 0.03 * np.sin(i * 2), 1.06, 0.45 - 0.03 * i), (0.05 * np.sin(i * 2.2), 1.02 - 0.02 * i, 0.57 - 0.05 * i), 0.04, 0.008), 'head', wl, k=0.02)
    lg = blend(wl, fc, lambda P, N: ss(0.36, 0.28, P[:, 1]))
    u.both(cone((0.135, 0.5, 0.22), (0.14, 0.27, 0.22), 0.1, 0.055), 'fUpL', lg, k=0.06); u.both(cone((0.14, 0.27, 0.22), (0.14, 0.1, 0.24), 0.05, 0.036), 'fLoL', fc, k=0.02); u.both(ell((0.13, 0.48, -0.25), (0.105, 0.17, 0.14)), 'bUpL', lg, k=0.06); u.both(cone((0.14, 0.36, -0.27), (0.147, 0.24, -0.39), 0.078, 0.046), 'bUpL', lg, k=0.03); u.both(cone((0.147, 0.24, -0.39), (0.147, 0.1, -0.32), 0.044, 0.036), 'bLoL', fc, k=0.015)
    for b, z, x in (('f', 0.255, 0.14), ('b', -0.305, 0.147)):
        for d in (-0.021, 0.021): u.both(cone((x + d, 0.085, z), (x + d * 1.25, 0.03, z + 0.028), 0.031, 0.036).cut(half((0, 0.002, 0), (0, 1, 0)), 0.005), b + 'FtL', hf, k=0.003)
    u.add(cone((0, 0.7, -0.44), (0, 0.76, -0.58), 0.055, 0.012), 'tail1', wl, k=0.03)
    # A war blanket and a brass collar bell.
    def blk(P): b = np.sqrt((P[:, 0] / 0.232) ** 2 + ((P[:, 1] - 0.59) / 0.232) ** 2) ; return np.maximum(np.maximum(np.abs(b - 1) * 0.23 - 0.0135, np.abs(P[:, 2] + 0.03) - 0.15 - 0.01 * np.sin(P[:, 1] * 40)), 0.47 - P[:, 1])
    tb = blend(teamcloth(1, weave=30, fold=0.006), cloth('#e8c36a', 0), lambda P, N: np.maximum(ss(0.118, 0.123, np.abs(P[:, 2] + 0.03)) * ss(0.142, 0.137, np.abs(P[:, 2] + 0.03)), ss(0.02, 0.014, np.abs(np.abs(P[:, 2] + 0.03) + (P[:, 1] * 9 % 1 - 0.5) * 0.06 - 0.055)) * 0.9))
    u.group('gear', vox=0.0105); u.add(Shape(blk, V(-0.27, 0.45, -0.2), V(0.27, 0.86, 0.15)), 'spine', tb, g='gear', k=0)
    for s in (1, -1):
        for i in range(6): u.add(cone((s * 0.205, 0.475, -0.155 + i * 0.05), (s * 0.212, 0.41, -0.155 + i * 0.05), 0.0135, 0.018), 'spine', cloth('#e8c36a', 0), g='gear', k=0.003)
    u.add(tor((0, 0.78, 0.36), 0.168, 0.022, (0, 0.75, 0.66)), 'neck', leather('#3a2214'), k=0.003); u.add(lathe((0, 0.63, 0.53), [(0, -0.05), (0.05, -0.05), (0.034, 0.0), (0.024, 0.03), (0, 0.036)], r=0.004), 'neck', gold(0.18, 0.2), k=0.002); return u

def parrot():
    u = Unit('parrot', tris=2900); fl = (0, -0.5, -0.85); red = feather('#cf2a1c', '#6b0f0a', '#ff6a3d', fl, 17, 0.006, 1); 
    u.bone('body', None, 0, 0.42, 0); u.bone('chest', 'body', 0, 0.5, 0.05); u.bone('neck', 'chest', 0, 0.6, 0.08); u.bone('head', 'neck', 0, 0.68, 0.1); u.bone('jaw', 'head', 0, 0.66, 0.24); u.bone('tail1', 'body', 0, 0.36, -0.2); u.bone('tail2', 'tail1', 0, 0.28, -0.46)
    for s, m in (('L', 1), ('R', -1)): u.bone('w1' + s, 'chest', m * 0.12, 0.55, 0.02); u.bone('w2' + s, 'w1' + s, m * 0.34, 0.57, 0.02); u.bone('w3' + s, 'w2' + s, m * 0.56, 0.57, -0.02); u.bone('leg' + s, 'body', m * 0.07, 0.3, -0.02); u.bone('foot' + s, 'leg' + s, m * 0.075, 0.2, 0.0)
    u.add(ell((0, 0.41, -0.05), (0.13, 0.14, 0.19), rx(-28)), 'body', red, k=0.05); u.add(ell((0, 0.5, 0.04), (0.14, 0.15, 0.135)), 'chest', red, k=0.07); u.add(ell((0, 0.61, 0.08), 0.12), 'neck', red, k=0.06)
    fc = lambda P, N: ss(0.105, 0.088, np.hypot((P[:, 2] - 0.2), (P[:, 1] - 0.745) * 1.05)) * (np.abs(P[:, 0]) > 0.05)
    def lines(P, N, s): M = plain('#f6ead8', 0.7)(P, N, s); w = ss(0.55, 0.9, np.sin(P[:, 1] * 260 + 18 * P[:, 2])); M.col = mix(M.col, hexc('#b3392a'), m1(w * 0.6)); return M
    u.add(ell((0, 0.765, 0.115), (0.168, 0.16, 0.168)), 'head', blend(red, lines, fc), k=0.04)
    u.add(tube([(0, 0.8, 0.235, 0.075), (0, 0.795, 0.325, 0.066), (0, 0.74, 0.385, 0.045), (0, 0.66, 0.385, 0.012)], 6, flat=((1, 0, 0), 0.8)), 'head', blend(bony('#f1e2c0', '#b89a66', 0.25), plain('#1c1614', 0.2), lambda P, N: ss(0.71, 0.69, P[:, 1])), k=0.01); u.add(tube([(0, 0.705, 0.24, 0.05), (0, 0.68, 0.3, 0.036), (0, 0.69, 0.335, 0.012)], 5), 'jaw', plain('#1c1614', 0.22), k=0.006)
    eye(u, (0.118, 0.79, 0.215), (0.028, 0.032, 0.028), 'head', '#f2d23a', (0.85, 0.05, 0.5), k=0.0)
    for i in range(4): u.add(tube([(0, 0.9 - i * 0.01, 0.08 - i * 0.04, 0.03), (0.01 * (i % 2), 0.97 - i * 0.014, 0.02 - i * 0.05, 0.026), (0.02 * (i % 2) - 0.01, 1.0 - i * 0.03, -0.07 - i * 0.05, 0.006)], 4), 'head', red if i else feather('#f2b52a', '#8a5a10', '#ffe27a', fl, 20, 0.004), k=0.015)
    # Wings laid open: red, then yellow, green, blue flight feathers, each its own blade.
    u.group('wing', vox=0.0105, dens=1.2)
    band_ = lambda P, N: np.abs(P[:, 0]); yel, grn, blu = feather('#f0b322', '#9a6410', '#ffe070', fl, 17, 0.005, 2), feather('#2f9a4a', '#0f4a22', '#7ad07a', fl, 17, 0.005, 3), feather('#1f5fc8', '#0c2560', '#6ab0ff', fl, 14, 0.006, 4)
    wm = blend(blend(blend(red, yel, lambda P, N: ss(0.0, -0.03, P[:, 2] - 0.0 + 0.01 * noise(P, 20, 2))), grn, lambda P, N: ss(-0.045, -0.07, P[:, 2] + 0.01 * noise(P, 20, 3))), blu, lambda P, N: ss(-0.1, -0.13, P[:, 2] + 0.05 * np.clip(np.abs(P[:, 0]) - 0.45, 0, 1) + 0.01 * noise(P, 20, 4)))
    def bands(P, N): z = P[:, 2] + 0.012 * noise(P, 20, 4) + 0.10 * np.clip(np.abs(P[:, 0]) - 0.36, 0, 1); C = mix(hexc('#d8301e'), hexc('#f6b826'), m1(ss(0.0, -0.025, z))); C = mix(C, hexc('#2f9f4c'), m1(ss(-0.045, -0.07, z))); C = mix(C, hexc('#2468d6'), m1(ss(-0.095, -0.13, z))); C = mix(C, hexc('#173d9a'), m1(ss(-0.2, -0.32, z))); return mix(C, hexc('#e9b93a'), m1(ss(0.3, 0.75, -N[:, 1]) * ss(-0.05, -0.12, z) * 0.75))
    u.both(tube([(0.1, 0.55, 0.03, 0.06), (0.24, 0.575, 0.045, 0.055), (0.42, 0.58, 0.035, 0.042), (0.62, 0.575, 0.0, 0.028)], 6, flat=((0, 1, 0), 0.6)), ['w1L', 'w2L', 'w3L'], wm, g='wing', k=0.02)
    for i in range(11):
        t = i / 10; x = 0.13 + 0.5 * t; a = np.radians(8 + 62 * t ** 1.5); L = 0.25 + 0.1 * np.sin(t * 2.6); b = 'w1L' if x < 0.3 else 'w2L' if x < 0.5 else 'w3L'; d = V(np.sin(a), -0.02, -np.cos(a)); c = V(x, 0.57, 0.02 - 0.02 * t); u.both(tube([(*(c + d * L * q), 0.036 * (0.8 + 0.5 * np.sin(q * 2.6)) if q < 1 else 0.01) for q in (0, 0.35, 0.7, 0.92, 1)], 3, flat=((0, 1, 0), 0.24)).move(0, -0.004 * (i % 2), 0), b, quill(bands, c, d, 0.040, L), g='wing', k=0.003)
    tl = lambda k: (lambda P, N: mix(mix(hexc('#d02c1c'), hexc('#e8781e'), m1(np.full(len(P), 0.25 * (k % 2)))), hexc('#1f5ccc'), m1(ss(-0.46 - 0.05 * k, -0.60 - 0.05 * k, P[:, 2]))))
    for i, s in enumerate((0, -1, 1, -2, 2)): L = 0.62 - 0.075 * abs(s); u.add(tube([(s * 0.016, 0.36 - 0.008 * abs(s), -0.18, 0.036), (s * 0.034, 0.30 - 0.012 * abs(s), -0.18 - L * 0.4, 0.040), (s * 0.052, 0.235 - 0.014 * abs(s), -0.18 - L * 0.8, 0.036), (s * 0.060, 0.205 - 0.014 * abs(s), -0.18 - L, 0.013)], 8, flat=((0, 1, -0.27), 0.46)), ['tail1', 'tail2'], quill(tl(abs(s)), (s * 0.016, 0.36, -0.18), (s * 0.044, -0.155, -L), 0.040, L * 1.03, sym=False), g='wing', k=0.003)
    u.both(cone((0.065, 0.32, -0.02), (0.075, 0.23, 0.0), 0.04, 0.02), 'legL', red, k=0.02)
    for i in range(3): u.both(tube([(0.075, 0.215, 0.0, 0.016), (0.075 + (i - 1) * 0.022, 0.185, 0.045, 0.014), (0.075 + (i - 1) * 0.03, 0.155, 0.05, 0.006)], 3), 'footL', leather('#4a443f', 0.6, 60), k=0.006)
    scarf(u, 'neck', (0, 0.61, 0.08), 0.112, 0.032, (0, 1, 0.35), knot=(0.0, 0.565, 0.19), L=0.13)
    # Goggles pushed up on its brow: it is a flyer by trade.
    u.group('gear', vox=0.0085); u.add(hbandp((0, 0.765, 0.115), (0.168, 0.16, 0.168), 0.845, 0.014, 0.009, -14), 'head', leather('#3a2416'), g='gear', k=0)
    for s in (1, -1): d = nrm(V(s * 0.3, 0.55, 0.8)); c = V(0, 0.765, 0.115) + d * 0.172; u.add(cyl(c, c + d * 0.022, 0.042, 0.005), 'head', gold(0.2, 0.2), g='gear', k=0.002); u.add(cyl(c + d * 0.018, c + d * 0.026, 0.031, 0.004), 'head', glass('#1d5a6a', 0.05), g='gear', k=0.0)
    return u
def hbandp(c, r, y, h, t, tilt):
    n = rx(tilt) @ V(0, 1, 0); a, b = ell(c, V(*r) + t), ell(c, V(*r) - 0.015); return Shape(lambda P: smax(smax(a(P), np.abs((P - V(0, y, c[2])) @ n) - h, 0.008), -b(P), 0.002), V(*c) - V(*r) - 0.03, V(*c) + V(*r) + 0.03)

def swifts():
    u = Unit('swifts', tris=1900, tex=256); fl = (0, -0.2, -1); dk = feather('#3b74ba', '#214d84', '#74b0e8', fl, 32, 0.003, 1, 0.5, 1.7); ed = feather('#234a78', '#0f2440', '#5f93c4', fl, 26, 0.003, 4, 0.4); cr = feather('#f3e2c6', '#b8966c', '#fffaf0', fl, 24, 0.003, 2); ch = feather('#f7ead2', '#dcc3a0', '#fffaf0', (0, -1, -.3), 52, 0.0012, 2, 0.8); rs = feather('#d95f30', '#a8421c', '#f5935a', (0, -1, -.3), 52, 0.0012, 3, 0.8)
    u.bone('body', None, 0, 0.3, 0); u.bone('head', 'body', 0, 0.33, 0.13); u.bone('tail1', 'body', 0, 0.29, -0.16)
    for s, m in (('L', 1), ('R', -1)): u.bone('w1' + s, 'body', m * 0.07, 0.33, 0.03); u.bone('w2' + s, 'w1' + s, m * 0.25, 0.35, 0.03)
    bm = blend(dk, ch, lambda P, N: ss(0.05, 0.4, -N[:, 1])); hm = blend(blend(dk, ch, lambda P, N: ss(0.32, 0.29, P[:, 1])), rs, lambda P, N: ss(0.35, 0.33, P[:, 1]) * ss(0.2, 0.24, P[:, 2]) )
    u.add(ell((0, 0.3, 0.0), (0.105, 0.098, 0.18)), 'body', bm, k=0.03); u.add(ell((0, 0.36, 0.165), (0.122, 0.112, 0.118)), 'head', hm, k=0.035); u.add(cone((0, 0.345, 0.27), (0, 0.33, 0.345), 0.028, 0.005), 'head', plain('#2a221e', 0.3), k=0.008)
    eye(u, (0.076, 0.378, 0.246), (0.031, 0.036, 0.024), 'head', '#2a1608', (0.5, 0.05, 0.85)); u.add(tor((0, 0.318, 0.08), 0.098, 0.026, (0, 0.35, 1)), 'body', teamcloth(1.15, weave=0), k=0.004); u.add(ell((0, 0.352, -0.035), (0.082, 0.058, 0.105)), 'body', teamcloth(1.1, weave=0), k=0.004)
    # Wings: a pale bar behind the shoulder, long dark tips laid over each other like a fan that is nearly closed.
    bar = lambda t: blend(dk, cr, lambda P, N: ss(-0.035 - 0.05 * t, -0.075 - 0.06 * t, P[:, 2]) * ss(-0.155 - 0.09 * t, -0.115 - 0.08 * t, P[:, 2])); under = lambda m_: blend(m_, cr, lambda P, N: ss(0.2, 0.6, -N[:, 1]) * 0.85)
    def flight(P, N): x = np.abs(P[:, 0]); e = P[:, 2] + 0.30 * np.clip(x - 0.09, 0, 1); C = mix(hexc('#4684c8'), hexc('#f3e2c6'), m1(ss(-0.02, -0.045, e) * ss(-0.115, -0.085, e))); C = mix(C, hexc('#1d4373'), m1(ss(-0.085, -0.115, e))); return mix(C, hexc('#f0dfc4'), m1(ss(0.2, 0.7, -N[:, 1]) * 0.85))
    u.group('wing', vox=0.0085)
    u.both(tube([(0.06, 0.33, 0.045, 0.056), (0.2, 0.352, 0.066, 0.052), (0.36, 0.347, 0.0, 0.044), (0.5, 0.327, -0.14, 0.032), (0.575, 0.312, -0.255, 0.014)], 8, flat=((0, 1, 0), 0.30)), ['w1L', 'w2L'], under(dk), g='wing', k=0.014)
    for i in range(7): t = i / 6; x = 0.085 + 0.36 * t; u.both(tube([(x, 0.338 - 0.004 * (i % 2), 0.03 - 0.07 * t, 0.040), (x + 0.012 + 0.035 * t, 0.331, -0.085 - 0.08 * t, 0.040 - 0.004 * t), (x + 0.022 + 0.07 * t, 0.326, -0.135 - 0.115 * t, 0.017)], 5, flat=((0, 1, 0), 0.22)), 'w1L' if i < 4 else 'w2L', quill(flight, (x, 0.334, 0.05 - 0.07 * t), (0.022 + 0.07 * t, -0.004, -0.165 - 0.045 * t), 0.036, 0.20 + 0.05 * t), g='wing', k=0.004)
    u.both(tube([(0.015, 0.296, -0.13, 0.046), (0.048, 0.291, -0.27, 0.034), (0.088, 0.286, -0.42, 0.011)], 6, flat=((0, 1, 0), 0.33)), 'tail1', quill(lambda P, N: mix(np.broadcast_to(hexc('#1d4373'), (len(P), 3)), hexc('#e8d6b8'), m1(ss(0.2, 0.7, -N[:, 1]) * 0.7)), (0.015, 0.296, -0.13), (0.073, -0.01, -0.29), 0.042, 0.30), g='wing', k=0.004); return u

def croc():
    u = Unit('croc', tris=3600); sc = scales('#4a6338', '#8aa35c', '#22331c', (13, 15, 13), 0.012, 2, 0.45, '#e3d7a8'); fine = scales('#4f6a3c', '#90aa62', '#26381f', (26, 26, 26), 0.006, 4, 0.45, '#e3d7a8'); bony_ = bony()
    u.bone('hips', None, 0, 0.3, -0.3); u.bone('spine', 'hips', 0, 0.32, -0.02); u.bone('chest', 'spine', 0, 0.32, 0.24); u.bone('head', 'chest', 0, 0.37, 0.46); u.bone('jaw', 'head', 0, 0.31, 0.5)
    for i in range(4): u.bone(f'tail{i + 1}', 'hips' if not i else f'tail{i}', 0, 0.28 - i * 0.05, -0.5 - i * 0.24)
    for s, m in (('L', 1), ('R', -1)): u.bone('fUp' + s, 'chest', m * 0.2, 0.28, 0.24); u.bone('fLo' + s, 'fUp' + s, m * 0.32, 0.2, 0.22); u.bone('fFt' + s, 'fLo' + s, m * 0.33, 0.05, 0.26); u.bone('bUp' + s, 'hips', m * 0.2, 0.27, -0.28); u.bone('bLo' + s, 'bUp' + s, m * 0.34, 0.19, -0.26); u.bone('bFt' + s, 'bLo' + s, m * 0.35, 0.05, -0.26)
    u.add(ell((0, 0.29, -0.26), (0.23, 0.17, 0.28)), 'hips', sc, k=0.08); u.add(ell((0, 0.3, 0.0), (0.26, 0.19, 0.3)), 'spine', sc, k=0.12); u.add(ell((0, 0.31, 0.27), (0.23, 0.175, 0.24)), 'chest', sc, k=0.1)
    u.add(ell((0, 0.42, 0.5), (0.2, 0.12, 0.17)), 'head', fine, k=0.06); u.add(tube([(0, 0.4, 0.55, 0.15), (0, 0.375, 0.72, 0.115), (0, 0.365, 0.9, 0.1), (0, 0.37, 1.02, 0.095)], 6, flat=((0, 1, 0), 0.55)), 'head', fine, k=0.05); u.both(ell((0.04, 0.425, 1.045), (0.042, 0.032, 0.045)), 'head', fine, k=0.03); u.both(ell((0.044, 0.452, 1.055), (0.011, 0.007, 0.012)), 'head', plain('#0c0f08'), k=0)
    u.add(tube([(0, 0.295, 0.46, 0.15), (0, 0.285, 0.7, 0.115), (0, 0.285, 0.9, 0.095), (0, 0.295, 1.0, 0.08)], 6, flat=((0, 1, 0), 0.42)), 'jaw', blend(fine, scales('#e3d7a8', '#f7efcc', '#a89a68', (18, 18, 18), 0.005), lambda P, N: ss(0.31, 0.27, P[:, 1])), k=0.004)
    for i in range(8):
        z = 0.62 + i * 0.056; x = 0.135 - 0.052 * i / 8 + 0.012 * np.cos(i * 2.2); u.both(cone((x, 0.345, z), (x + 0.012, 0.283 - 0.012 * (i % 3 == 0), z + 0.004), 0.0165, 0.002), 'head', bony_, k=0.003); u.both(cone((x - 0.012, 0.3, z + 0.028), (x - 0.002, 0.352 + 0.01 * (i % 2), z + 0.03), 0.0155, 0.002), 'jaw', bony_, k=0.003)
    u.both(ell((0.095, 0.5, 0.53), (0.062, 0.06, 0.07)), 'head', fine, k=0.03); eye(u, (0.125, 0.515, 0.56), (0.038, 0.042, 0.042), 'head', '#f2c52a', (0.75, 0.25, 0.6), slit=True); u.both(ell((0.115, 0.553, 0.55), (0.055, 0.02, 0.055), rz(-22)), 'head', fine, k=0.012)
    for i in range(9): z = 0.4 - i * 0.1; r = 0.075 + 0.02 * np.sin(i * 1.7); b = 'chest' if z > 0.14 else 'spine' if z > -0.16 else 'hips'; y = 0.47 - 0.1 * (z - 0.0) ** 2; [u.add(cone((s * x, y - 0.03 - x * 0.18, z - 0.012 * k), (s * x * 1.05, y + 0.035 - x * 0.22, z - 0.05), 0.04 - 0.05 * x, 0.004), b, scales('#38502c', '#6f8a4a', '#1a2815', (20, 20, 20), 0.006), k=0.02) for k, x in enumerate((0.055, 0.14)) for s in (1, -1)]
    u.add(tube([(0, 0.28, -0.45, 0.17), (0, 0.23, -0.72, 0.125), (0.0, 0.17, -0.98, 0.085), (0.0, 0.12, -1.22, 0.048), (0, 0.1, -1.42, 0.008)], 6), ['tail1', 'tail2', 'tail3', 'tail4'], sc, k=0.08)
    for i in range(8): z = -0.52 - i * 0.105; r = 0.165 - 0.0195 * i; y = 0.28 - (i * 0.105) * 0.2; u.add(cone((0, y + r * 0.75, z), (0, y + r + 0.05 - i * 0.003, z - 0.05), 0.04 - 0.003 * i, 0.003), f'tail{min(4, 1 + i // 2)}', scales('#38502c', '#6f8a4a', '#1a2815', (20, 20, 20), 0.006), k=0.015)
    for p, z, zz in (('f', 0.24, 0.23), ('b', -0.28, -0.27)):
        u.both(cone((0.17, 0.28, z), (0.33, 0.2, zz - 0.01), 0.1, 0.07), p + 'UpL', sc, k=0.05); u.both(cone((0.33, 0.2, zz - 0.01), (0.34, 0.07, z + 0.02), 0.066, 0.05), p + 'LoL', fine, k=0.02); u.both(ell((0.35, 0.035, z + 0.05), (0.07, 0.035, 0.085)), p + 'FtL', fine, k=0.02)
        for i in range(4): u.both(cone((0.305 + i * 0.032, 0.035, z + 0.11), (0.3 + i * 0.038, 0.016, z + 0.155), 0.018, 0.004), p + 'FtL', bony('#2e2a20', '#12100b'), k=0.006)
    # An old harness in the side's colour with a broken chain.
    u.add(band3((0, 0.31, 0.17), (0.262, 0.2), 0.04, 0.014), 'chest', teamcloth(0.95, weave=0, fold=0.005), k=0.004); u.add(band3((0, 0.31, 0.17), (0.268, 0.206), 0.008, 0.014), 'chest', leather('#2f1d10'), k=0.002); u.group('gear', vox=0.0105); ir = iron(0.4)
    u.add(tor((0, 0.515, 0.17), 0.036, 0.015, (0, 0, 1)), 'chest', ir, g='gear', k=0.002); u.add(tor((0.034, 0.553, 0.17), 0.05, 0.0155, (0.55, 1, 0)), 'chest', ir, g='gear', k=0)  # a staple on the strap and the ring that hangs from it
    for q, d in (((0.105, 0.524, 0.172), (0.25, 0.2, 1)), ((0.166, 0.483, 0.166), (0.75, 1, 0.1)), ((0.216, 0.425, 0.172), (0.3, 0.1, 1)), ((0.248, 0.353, 0.166), (1, 0.45, 0.1))): u.add(tor(q, 0.034, 0.0135, d), 'chest', ir, g='gear', k=0)
    return u
def band3(c, r, h, t):  # a strap round a body that runs along z
    c = V(*c); return Shape(lambda P: np.maximum(np.abs((np.hypot((P[:, 0] - c[0]) / r[0], (P[:, 1] - c[1]) / r[1]) - 1) * min(r)) - t, np.abs(P[:, 2] - c[2]) - h), c - V(r[0] + t * 2, r[1] + t * 2, h), c + V(r[0] + t * 2, r[1] + t * 2, h))

def beakm(col, dark, mouth, w, nos, nr, up):  # horn with growth lines, a mouth line and two nostrils
    b = bony(col, dark, 0.4); X = V(*nos)
    def f(P, N, s):
        M = b(P, N, s); g = np.sin((P[:, 2] * 0.8 - P[:, 1]) * 120 + 6 * noise(P, 9, 3)); d = np.abs(P[:, 1] - mouth(P)); a = ss(w, w * 0.35, d); q = np.linalg.norm((np.abs(P) * V(1, 0, 0) + P * V(0, 1, 1) - X) * V(1, 1.5, 0.6), axis=1); n = ss(nr, nr * 0.55, q); t = ss(0.35, 0.9, noise(P, 14, 6) * 0.5 + 0.5)
        M.col = M.col * (0.975 + 0.025 * m1(g)) * (1 - 0.34 * m1(t)); M.col = mix(M.col, hexc('#1c140a'), m1(np.clip(a + n, 0, 1) * 0.94)); M.h = M.h + 0.0003 * g - w * 0.5 * a - nr * 0.45 * n; return M
    return f
def turtlebones(u, k, neck, head, tail=True):
    u.bone('body', None, 0, 0.3 * k, 0); u.bone('shell', 'body', 0, 0.34 * k, 0); u.bone('neck', 'body', 0, neck[0], neck[1]); u.bone('head', 'neck', 0, head[0], head[1]); u.bone('jaw', 'head', 0, head[0] - 0.05 * k, head[1] + 0.05 * k)
    if tail: u.bone('tail1', 'body', 0, 0.22 * k, -0.52 * k); u.bone('tail2', 'tail1', 0, 0.16 * k, -0.72 * k)
def tortoise():
    u = Unit('tortoise', tris=3300); turtlebones(u, 1, (0.26, 0.38), (0.33, 0.56)); sk_ = scales('#8f8a5a', '#c4bd86', '#4a4830', (20, 20, 20), 0.007, 2, 0.7, '#d9cd9a'); 
    for s, m in (('L', 1), ('R', -1)): u.bone('f' + s, 'body', m * 0.27, 0.24, 0.26); u.bone('b' + s, 'body', m * 0.27, 0.24, -0.26)
    def dome(P): q = P - V(0, 0.27, 0); r = np.hypot(q[:, 0] / 0.42, q[:, 2] / 0.46); return smax(np.sqrt(r * r + (q[:, 1] / 0.44) ** 2) * 0.42 - 0.42, -q[:, 1], 0.03)
    pts = [V(0, 0.71, 0)] + [V(np.sin(a) * 0.29, 0.585, np.cos(a) * 0.32) for a in np.arange(6) * 1.0472] + [V(np.sin(a + 0.52) * 0.42, 0.41, np.cos(a + 0.52) * 0.46) for a in np.arange(12) * 0.5236]
    C = np.array(pts, np.float32)
    def plates(P):  # each scute: a raised plate with growth rings, gold in the seams
        d = np.sort(np.linalg.norm(P[:, None] - C[None], axis=2), 1); return d[:, 0], d[:, 1] - d[:, 0]
    def shellm(P, N, s):
        a, e = plates(P); ri = np.sin(e * 130 + 4 * noise(P, 9, 2)); M = stone('#6f7440', '#a9ab66', '#33371c', 0.006, 0.2, 5, 3, 0.5)(P, N, s); M.col *= (0.82 + 0.22 * m1(ri)) * (0.7 + 0.5 * m1(ss(0.0, 0.1, e))); G = gold(0.2, 0.3)(P, N, s); G.col = G.col * (0.72 + 0.34 * m1(ss(-0.9, 0.8, ri))); wn = noise(P, 6, 11) + 0.5 * noise(P, 17, 12); w = ss(0.062, 0.076, e + 0.014 * wn) * ss(-1.05, -0.8, wn)  # the middles of its scutes carry the gold, as in Parcade; moss-brown between them
        for k in ('rough', 'metal'): setattr(M, k, mix(getattr(M, k), getattr(G, k), w))
        M.col = mix(M.col, G.col, m1(w)); M.h = 0.0035 * ri * (1 - 0.35 * w) + 0.022 * ss(0.022, 0.06, e) + 0.004 * w; return M
    sh = Shape(dome, V(-0.45, 0.2, -0.5), V(0.45, 0.74, 0.5)); u.add(sh.disp(lambda P: -0.022 * ss(0.02, 0.07, plates(P)[1]), 0.03), 'shell', shellm, k=0.0, soft=0.003)
    rim = Shape(lambda P: (lambda q, a: np.hypot(np.hypot(q[:, 0] / 0.42, q[:, 2] / 0.46) * 0.44 - 0.44, (q[:, 1]) * 1.35) - 0.056 - 0.008 * np.cos(a * 18))(P - V(0, 0.29, 0), np.arctan2(P[:, 0], P[:, 2])), V(-0.52, 0.2, -0.56), V(0.52, 0.38, 0.56)); u.add(rim, 'shell', stone('#c9b184', '#efe0b8', '#7a6440', 0.006, 0.4, 5, 7, 0.6), k=0.012)
    u.add(tor((0, 0.655, 0), 0.16, 0.022, (0, 1, 0), (1, 1, 1.08)), 'shell', gold(0.16, 0.2), k=0.004); u.add(ell((0, 0.7, 0), (0.105, 0.075, 0.11)), 'shell', gold(0.14, 0.2), k=0.006)
    for i in range(6): a = i * 1.0472; u.add(ell((np.sin(a) * 0.165, 0.668, np.cos(a) * 0.178), 0.022), 'shell', glass('#0e6a48' if i % 2 else '#8a1420', 0.06), k=0.002)
    mo = mossm(seed=4); 
    for x, y, z, r in ((0.2, 0.56, -0.2, 0.12), (-0.24, 0.5, -0.16, 0.11), (-0.12, 0.6, -0.24, 0.1), (0.28, 0.44, 0.06, 0.07)): u.add(ell((x, y, z), (r, r * 0.5, r)).disp(lambda P: 0.02 * noise(P, 13, 3), 0.025), 'shell', mo, k=0.02, soft=0.01)
    shroom(u, 'shell', (0.2, 0.61, -0.22), 0.09, 0.06, col='#d98a2b'); shroom(u, 'shell', (0.27, 0.57, -0.16), 0.055, 0.038, col='#d98a2b'); fern(u, 'shell', (-0.22, 0.56, -0.2), 0.22, 6)
    u.add(ell((0, 0.25, 0), (0.36, 0.13, 0.4)), 'body', sk_, k=0.02); u.add(tube([(0, 0.24, 0.3, 0.12), (0, 0.27, 0.46, 0.105), (0, 0.33, 0.56, 0.1)]), 'neck', sk_, k=0.03)
    u.add(ell((0, 0.38, 0.62), (0.135, 0.125, 0.14)), 'head', sk_, k=0.04); u.add(ell((0, 0.345, 0.715), (0.098, 0.062, 0.078)), 'head', beakm('#cbb888', '#6f5d36', lambda P: 0.338 - 0.35 * P[:, 0] ** 2 / 0.1 - 0.022 * np.exp(-(P[:, 0] / 0.02) ** 2), 0.007, (0.026, 0.372, 0.785), 0.0095, 0.36), k=0.022); u.add(cone((0, 0.33, 0.782), (0, 0.292, 0.776), 0.024, 0.005), 'head', bony('#a8925c', '#5c4c2a', 0.4), k=0.018); u.add(ell((0, 0.284, 0.69), (0.086, 0.034, 0.082)), 'jaw', bony('#a8946399'[:7], '#5d4e2e', 0.45), k=0.003)
    u.both(tube([(0.03, 0.47, 0.70, 0.012), (0.05, 0.43, 0.752, 0.010), (0.062, 0.385, 0.765, 0.004)], 4), 'head', bony('#e2c766', '#8a7434', 0.4), k=0.012)
    eye(u, (0.085, 0.41, 0.715), (0.034, 0.036, 0.026), 'head', '#e8b22a', (0.5, 0.05, 0.85)); u.both(ell((0.08, 0.448, 0.72), (0.062, 0.021, 0.035), rz(16)), 'head', sk_, k=0.008)
    for b, z in (('f', 0.27), ('b', -0.28)):
        u.both(cone((0.25, 0.24, z * 0.9), (0.31, 0.08, z * 1.12), 0.1, 0.088), b + 'L', sk_, k=0.04); u.both(ell((0.315, 0.045, z * 1.12 + 0.02), (0.1, 0.045, 0.1)).cut(half((0, 0.003, 0), (0, 1, 0)), 0.01), b + 'L', sk_, k=0.02)
        for i in range(4): u.both(ell((0.25 + i * 0.042, 0.03, z * 1.12 + 0.105 - 0.01 * abs(i - 1.5)), (0.02, 0.022, 0.022)), b + 'L', bony('#e3d3a6', '#8d7a4c', 0.3), k=0.006)
    u.add(cone((0, 0.2, -0.42), (0, 0.13, -0.6), 0.06, 0.012), 'tail1', sk_, k=0.03)
    u.group('cloth', vox=0.0105); tc = blend(teamcloth(1, weave=0, fold=0.006), gold(0.3), lambda P, N: ss(0.345, 0.335, P[:, 1])); u.both(Shape(lambda P: np.maximum(np.maximum(np.abs(dome(P) - 0.006) - 0.011, np.abs(P[:, 2]) - 0.1 * (1 + 0.35 * ss(0.6, 0.35, P[:, 1]))), np.maximum(P[:, 1] - 0.63, 0.315 - P[:, 1])), V(0.1, 0.3, -0.15), V(0.47, 0.65, 0.15)), 'shell', tc, g='cloth', k=0); return u
def fern(u, bone, c, L, n=6, g='leaf', sd=0, col='#4f8a3a'):  # an arching spray
    u.group(g, vox=0.0095, uv=0.8); c = V(*c); lm = feather(col, '#1d3d18', '#a5cc6a', (0, 0, 1), 26, 0.003, sd, 0.6)
    for i in range(n): a = i * 6.283 / n + sd; d = V(np.sin(a), 0, np.cos(a)); l = L * (0.75 + 0.4 * ((i * 7) % 3) / 2); u.add(tube([(*(c + d * l * t * 0.95 + V(0, l * (1.15 * t - 1.05 * t * t), 0)), 0.03 * np.sin(np.clip(t * 2.7 + 0.35, 0, 3.05)) * (1 + 0.2 * np.sin(t * 30)) + 0.004) for t in np.linspace(0, 1, 6)], 3, flat=((0, 1, 0), 0.24)), bone, lm, g=g, k=0.004)

def snapper():
    u = Unit('snapper', tris=5200, tex=1024, vox=0.02); k = 1.9; turtlebones(u, k, (0.5, 0.78), (0.62, 1.12)); sk_ = scales('#5c6b46', '#94a070', '#2a3320', (11, 11, 11), 0.016, 2, 0.7, '#b9ae80'); fine = scales('#64734c', '#9caa78', '#2e3824', (17, 17, 17), 0.01, 3, 0.65, '#c4b88a')
    for s, m in (('L', 1), ('R', -1)): u.bone('f' + s, 'body', m * 0.56, 0.46, 0.5); u.bone('b' + s, 'body', m * 0.56, 0.46, -0.52)
    u.bone('head2', 'head', 0, 0.66, 1.3)
    def dome(P): q = P - V(0, 0.5, 0); r = np.hypot(q[:, 0] / 0.86, q[:, 2] / 0.98); return smax(np.sqrt(r * r + (q[:, 1] / 0.62) ** 2) * 0.8 - 0.8, -q[:, 1], 0.05)
    C = np.array([V(x, 1.12 - 0.5 * (x / 0.86) ** 2 - 0.35 * (z / 0.98) ** 2, z) for x, z in [(0, 0.62), (0, 0.2), (0, -0.22), (0, -0.64)] + [(s * 0.44, z) for s in (1, -1) for z in (0.52, 0.12, -0.3, -0.68)] + [(s * 0.78, z) for s in (1, -1) for z in (0.4, 0.0, -0.42)]], np.float32)
    def pl(P): d = np.sort(np.linalg.norm((P[:, None] - C[None]) * V(1, 0.6, 1), axis=2), 1); return d[:, 0], d[:, 1] - d[:, 0]
    shm0 = stone('#6b5237', '#a5855c', '#2f2115', 0.016, 0.45, 2.6, 3, 0.75)
    def shm(P, N, s): a, e = pl(P); M = shm0(P, N, s); ri = np.sin(a * 62 + 3 * noise(P, 5, 2)); M.col *= (0.85 + 0.2 * m1(ri)) * (0.4 + 0.6 * m1(ss(0.0, 0.09, e))); M.h += 0.006 * ri; return M
    u.add(Shape(dome, V(-0.95, 0.44, -1.05), V(0.95, 1.16, 1.05)).disp(lambda P: (lambda a, e: -0.05 * ss(0.0, 0.1, e) - 0.13 * np.clip(1 - a / 0.24, 0, 1) ** 1.2)(*pl(P)), 0.2), 'shell', shm, k=0.0, soft=0.004)
    for i in range(18): a = i * 0.349 + 0.17; x, z = np.sin(a), np.cos(a); u.add(ell((x * 0.88, 0.53, z * 1.0), (0.17, 0.075, 0.17)).join(cone((x * 0.92, 0.52, z * 1.04), (x * 1.06, 0.47, z * 1.2), 0.08, 0.02), 0.05), 'shell', shm0, k=0.03)
    mo = mossm('#5f7f42', '#9cb56c', '#273c1c', 9, 0.03, 4)
    for x, y, z, r in ((0.0, 1.1, 0.02, 0.36), (0.36, 0.98, -0.28, 0.32), (-0.38, 0.96, 0.18, 0.33), (-0.28, 0.98, -0.42, 0.33), (0.42, 0.94, 0.3, 0.24), (0.62, 0.76, -0.02, 0.2), (-0.66, 0.72, -0.2, 0.2), (0.05, 0.93, -0.72, 0.26)): u.add(ell((x, y, z), (r, r * 0.4, r)).disp(lambda P: 0.05 * noise(P, 6, 3) + 0.02 * noise(P, 15, 5), 0.08), 'shell', mo, k=0.06, soft=0.02)
    rk = stone('#8a8171', '#c2b8a3', '#48423a', 0.02, 0.8, 3, 9)
    def slab(c, r, R, sd):
        rs = np.random.RandomState(sd); s = ell(c, r, R)
        for _ in range(7): d = nrm(rs.normal(size=3)); s = s.cut(half(V(*c) + d * (np.abs(d) @ V(*r)) * rs.uniform(0.6, 0.74), -d), 0.015)
        return s
    for i, (c, r) in enumerate([((0.12, 1.24, -0.12), (0.15, 0.2, 0.14)), ((-0.1, 1.2, 0.08), (0.12, 0.13, 0.12)), ((-0.46, 1.05, -0.1), (0.13, 0.12, 0.15)), ((0.46, 1.04, 0.1), (0.1, 0.12, 0.1))]): u.add(slab(c, r, ry(i * 50) @ rz(12), i + 3), 'shell', rk, k=0.02)
    fern(u, 'shell', (-0.12, 1.16, -0.38), 0.42, 7, 'leaf', 0); fern(u, 'shell', (0.42, 1.06, -0.34), 0.34, 6, 'leaf', 1); fern(u, 'shell', (-0.5, 1.0, 0.32), 0.32, 6, 'leaf', 2); shroom(u, 'shell', (0.28, 1.12, 0.2), 0.16, 0.1); shroom(u, 'shell', (0.38, 1.06, 0.28), 0.1, 0.065)
    vm = mossm('#54743a', '#8fae5c', '#22361a', 24, 0.012, 7)
    for i in range(16): a = i * 0.3927 + 0.1 * np.sin(i * 3); x, z = np.sin(a) * 0.98, np.cos(a) * 1.1; L = 0.13 + 0.1 * ((i * 5) % 4) / 3; u.add(tube([(x * 0.93, 0.62, z * 0.93, 0.03), (x * 1.06, 0.55, z * 1.05, 0.034), (x * 1.09, 0.55 - L * 0.7, z * 1.07, 0.028), (x * 1.085, 0.55 - L * 1.3, z * 1.07, 0.007)], 4), 'shell', vm, k=0.01)
    u.add(ell((0, 0.47, 0), (0.76, 0.24, 0.86)), 'body', sk_, k=0.03); u.add(tube([(0, 0.46, 0.7, 0.26), (0, 0.5, 0.95, 0.225), (0, 0.6, 1.14, 0.21)]), 'neck', sk_, k=0.06)
    for i in range(5): u.add(tor((0, 0.48 + i * 0.024, 0.78 + i * 0.075), 0.225 - 0.004 * i, 0.026, (0, 0.25, 1)), 'neck', sk_, k=0.03)
    u.add(ell((0, 0.68, 1.24), (0.25, 0.215, 0.24)), 'head', fine, k=0.07); u.add(tube([(0, 0.66, 1.36, 0.17), (0, 0.635, 1.5, 0.12), (0, 0.55, 1.59, 0.045), (0, 0.49, 1.595, 0.01)], 6), 'head', blend(fine, beakm('#c2ac74', '#5c4c2a', lambda P: 0.552 + 0.0 * P[:, 0] - 0.55 * np.abs(P[:, 0]), 0.013, (0.045, 0.70, 1.50), 0.021, 0.6), lambda P, N: ss(1.38, 1.44, P[:, 2] + 0.03 * noise(P, 16, 2) - 0.10 * ss(0.68, 0.78, P[:, 1]))), k=0.05); u.add(tube([(0, 0.52, 1.18, 0.16), (0, 0.49, 1.35, 0.12), (0, 0.5, 1.48, 0.06), (0, 0.535, 1.53, 0.012)], 5, flat=((0, 1, 0), 0.6)), 'jaw', blend(fine, bony('#b8a570', '#5f5130', 0.4), lambda P, N: ss(1.34, 1.4, P[:, 2])), k=0.01)
    eye(u, (0.17, 0.725, 1.375), (0.055, 0.056, 0.05), 'head', '#f08a1e', (0.72, 0.1, 0.7), slit=True); u.both(ell((0.165, 0.785, 1.36), (0.1, 0.035, 0.085), rz(18)), 'head', fine, k=0.02)
    for i in range(5): u.add(cone((0, 0.86 - i * 0.022, 1.2 - i * 0.09), (0, 0.95 - i * 0.026, 1.12 - i * 0.095), 0.045, 0.006), 'head' if i < 3 else 'neck', bony('#8d7f55', '#453c24', 0.5), k=0.02)
    for b, z in (('f', 0.52), ('b', -0.54)):
        u.both(cone((0.52, 0.44, z), (0.66, 0.15, z * 1.14), 0.21, 0.175), b + 'L', sk_, k=0.08); u.both(ell((0.67, 0.08, z * 1.14 + 0.03), (0.2, 0.08, 0.2)).cut(half((0, 0.004, 0), (0, 1, 0)), 0.02), b + 'L', sk_, k=0.05)
        for i in range(4): u.both(cone((0.545 + i * 0.082, 0.06, z * 1.14 + 0.18 - 0.02 * abs(i - 1.5)), (0.535 + i * 0.09, 0.025, z * 1.14 + 0.28 - 0.025 * abs(i - 1.5)), 0.04, 0.012), b + 'L', bony('#d9c794', '#7a693f', 0.35), k=0.012)
    u.add(tube([(0, 0.4, -0.86, 0.15), (0, 0.32, -1.1, 0.1), (0, 0.27, -1.32, 0.05), (0, 0.29, -1.46, 0.01)], 5), ['tail1', 'tail2'], sk_, k=0.06)
    for i in range(5): u.add(cone((0, 0.5 - i * 0.05, -0.96 - i * 0.09), (0, 0.6 - i * 0.055, -1.03 - i * 0.095), 0.045 - 0.005 * i, 0.004), 'tail1' if i < 3 else 'tail2', bony('#8d7f55', '#453c24', 0.5), k=0.015)
    # The iron ring it once broke, with chain, and the side's war cloth over its neck.
    u.group('gear', vox=0.0145); u.add(tor((0, 0.53, 0.985), 0.255, 0.034, (0, 0.35, 1)), 'neck', iron(0.42, 0.7), g='gear', k=0)
    for i in range(4): u.add(tor((0.13 + 0.012 * i, 0.3 - i * 0.055, 1.06 - 0.01 * i), 0.044, 0.0145, (1, 0, 0.2) if i % 2 else (0.1, 0.2, 1)), 'neck', iron(0.4, 0.6), g='gear', k=0)
    u.both(Shape(lambda P: np.maximum(np.maximum(np.abs(dome(P) - 0.045 - 0.12 * np.clip(1 - pl(P)[0] / 0.24, 0, 1) ** 1.2 - 0.012 * np.sin(P[:, 2] * 18)) - 0.028, np.abs(P[:, 2] - 0.02) - 0.21 * (1 + 0.25 * ss(0.9, 0.5, P[:, 1]))), np.maximum(P[:, 1] - 0.97, 0.52 + 0.05 * np.abs(np.sin(P[:, 2] * 15)) - P[:, 1])), V(0.3, 0.48, -0.32), V(1.06, 1.0, 0.36)), 'shell', blend(teamcloth(1, weave=0, fold=0.012), gold(0.35), lambda P, N: ss(0.022, 0.012, np.abs(P[:, 1] - 0.66))), g='gear', k=0); return u

def shark():
    u = Unit('shark', tris=2800, vox=0.016); sk_ = lambda P, N, s: (lambda M: (setattr(M, 'col', mix(M.col, hexc('#e9e4d6') * (0.95 + 0.1 * m1(noise(P, 20, 2))), m1(ss(0.05, 0.5, -N[:, 1] + 0.12 * noise(P, 7, 3))))), M)[1])(plain('#3e4c5c', 0.32, var=0.4)(P, N, s))
    for i, z in enumerate((0.35, 0.0, -0.4, -0.75, -1.05)): u.bone(['chest', 'body', 'tail1', 'tail2', 'tail3'][i], None if not i else ['chest', 'body', 'tail1', 'tail2'][i - 1], 0, 0.4, z)
    u.bone('head', 'chest', 0, 0.42, 0.5); u.bone('jaw', 'head', 0, 0.36, 0.6)
    for s, m in (('L', 1), ('R', -1)): u.bone('fin' + s, 'chest', m * 0.2, 0.33, 0.25)
    u.add(tube([(0, 0.44, 1.12, 0.05), (0, 0.44, 0.95, 0.14), (0, 0.43, 0.65, 0.225), (0, 0.41, 0.25, 0.265), (0, 0.41, -0.15, 0.24), (0, 0.42, -0.55, 0.15), (0, 0.43, -0.9, 0.075), (0, 0.44, -1.08, 0.05)], 7), ['head', 'chest', 'body', 'tail1', 'tail2', 'tail3'], sk_, k=0.03)
    mouth = ell((0, 0.29, 0.72), (0.17, 0.085, 0.2), rx(-8)); u.add(mouth, 'head', plain('#6b1a18', 0.4), op='s', k=0.02); u.add(ell((0, 0.3, 0.7), (0.15, 0.06, 0.18), rx(-8)), 'head', plain('#7a1d1a', 0.4), k=0.0); u.add(tube([(0, 0.24, 0.5, 0.16), (0, 0.225, 0.68, 0.13), (0, 0.24, 0.85, 0.06)], 5, flat=((0, 1, 0), 0.45)), 'jaw', sk_, k=0.02)
    for i in range(9): a = -1.3 + i * 0.325; x, z = np.sin(a) * 0.14, 0.7 + np.cos(a) * 0.185; u.add(cone((x, 0.345, z), (x * 0.96, 0.285, z - 0.01), 0.022, 0.002), 'head', bony('#fbf6ea', '#cfc4a8', 0.2), k=0.003); u.add(cone((x * 0.86, 0.25, z - 0.03), (x * 0.86, 0.305, z - 0.035), 0.019, 0.002), 'jaw', bony('#fbf6ea', '#cfc4a8', 0.2), k=0.003)
    teeth = [p['s'] for g in u.groups.values() for p in g['parts'] if p['k'] == 0.003]
    def hide(P, N, o):  # broken bars down the flanks like a tiger shark, a dark spine, old scars, and war paint on the fin that shows from above
        x, y, z = P[:, 0], P[:, 1], P[:, 2]; body = ss(0.30, 0.44, y); up = ss(-0.25, 0.35, N[:, 1] + 0.10 * noise(P, 7, 3)); o.col = mix(o.col, hexc('#5f7484') * (0.86 + 0.28 * m1(noise(P, 5, 8)) + 0.12 * m1(noise(P, 34, 9))), m1(0.85 * up * (1 - o.team)))
        w = np.sin(z * 25 + 3.2 * noise(P, 3.2, 21) + np.sign(x) * 1.1); br = ss(-0.25, 0.35, noise(P, 6, 5) + 0.25); bars = ss(0.25, 0.72, w) * br * ss(0.36, 0.47, y) * ss(0.72, 0.60, z) * ss(-1.0, -0.8, z); o.col = mix(o.col, hexc('#25313d'), m1(0.72 * bars * (y < 0.72)))
        o.col = mix(o.col, hexc('#2c3a47'), m1(0.6 * ss(0.05, 0.015, np.abs(x)) * ss(0.5, 0.6, y) * (y < 0.72)))
        for k, (a, c, d) in enumerate(((0.02, 0.62, 0.17), (0.05, 0.57, 0.20), (0.085, 0.53, 0.15))): t = (z - (0.42 - k * 0.012)) ; l = np.abs(x - (a + 0.42 * (t + 0.1) + 0.012 * np.sin(z * 30))); q = ss(0.0085, 0.003, l) * ss(d, d * 0.55, np.abs(t + 0.05)) * (y > 0.45); o.col = mix(o.col, hexc('#c9b9ae'), m1(0.85 * q)); o.rough = o.rough + 0.2 * q
        f = ss(0.735, 0.765, y + 0.03 * noise(P, 9, 3)) * (z > -0.3) * (z < 0.4) * (np.abs(x) < 0.05); f = np.maximum(f, ss(0.62, 0.66, y + 0.02 * noise(P, 9, 4)) * (z < -0.95)); f = f * (0.55 + 0.45 * ss(-0.45, -0.1, noise(P, 30, 6))); o.team[:] = np.maximum(o.team, f); o.col = mix(o.col, np.full(3, 0.62, np.float32), m1(f))
    u.paint(hide, 'body')
    def red(P, N, o):  # wet red inside the mouth, dark red in the gills
        q = (P - np.array([0, 0.29, 0.72], np.float32)) / np.array([0.178, 0.094, 0.208], np.float32); m = ss(1.02, 0.9, np.linalg.norm(q, axis=1)) * ss(0.196, 0.214, P[:, 1])
        for t in teeth: m = m * ss(0.0, 0.006, t(P))
        n = noise(P, 26, 3); c = mix(np.broadcast_to(hexc('#a8322e'), (len(P), 3)), hexc('#e0736a'), m1(ss(-0.2, 0.7, n))); c = c * (0.35 + 0.65 * ss(0.50, 0.74, P[:, 2]))[:, None]; o.col = mix(o.col, c, m1(m)); o.rough = o.rough * (1 - m) + 0.16 * m
        g = np.min([np.abs(P[:, 2] - 0.5 + i * 0.045 + 0.12 * (P[:, 1] - 0.4)) for i in range(4)], 0); k = ss(0.0125, 0.007, g) * ss(0.115, 0.13, np.abs(P[:, 0])) * ss(0.325, 0.34, P[:, 1]) * ss(0.505, 0.49, P[:, 1]); o.col = mix(o.col, hexc('#3a1214'), m1(k))
    u.paint(red, 'body')
    eye(u, (0.165, 0.49, 0.8), (0.026, 0.028, 0.03), 'head', '#0a0a0c', (0.9, 0.1, 0.4)); 
    for i in range(4): u.both(Shape(lambda P, i=i: np.hypot((P[:, 2] - 0.5 + i * 0.045 + 0.12 * (P[:, 1] - 0.4)) * 1, 0) - 0.007, V(0.12, 0.33, 0.3), V(0.3, 0.5, 0.56)), 'chest', plain('#10151b'), op='s', k=0.008)
    fin = [(-0.2, 0), (0.2, 0), (0.13, 0.12), (0.02, 0.28), (-0.12, 0.36), (-0.15, 0.33), (-0.1, 0.18), (-0.13, 0.06)]; u.add(ext((0, 0.62, 0.06), fin, 0.026, ry(-90), 0.02), 'chest', sk_, k=0.05); u.group('gear', vox=0.0095); u.add(tor((0, 0.84, 0.02), 0.052, 0.014, (0.35, 1, 0.1)), 'chest', gold(0.14, 0.1), g='gear', k=0); u.add(cone((0.03, 0.8, 0.0), (0.05, 0.68, -0.1), 0.014, 0.024), 'chest', teamcloth(1.1, weave=0), g='gear', k=0)
    u.both(tube([(0.18, 0.33, 0.27, 0.1), (0.36, 0.25, 0.16, 0.085), (0.52, 0.19, 0.0, 0.05), (0.58, 0.17, -0.1, 0.008)], 5, flat=((0.35, 1, 0), 0.26)), 'finL', sk_, k=0.03); u.add(ext((0, 0.44, -1.06), [(0.1, -0.04), (0.02, 0.06), (-0.12, 0.26), (-0.28, 0.42), (-0.3, 0.38), (-0.17, 0.1), (-0.16, 0.0), (-0.24, -0.2), (-0.21, -0.22), (-0.06, -0.1)], 0.022, ry(-90), 0.016), 'tail3', sk_, k=0.03); u.add(ext((0, 0.53, -0.62), [(-0.07, 0), (0.07, 0), (0.0, 0.1), (-0.09, 0.13)], 0.017, ry(-90), 0.012), 'tail1', sk_, k=0.02); return u
ALL = dict(fox=fox, moss=moss, monkeys=monkeys, hounds=hounds, goat=goat, parrot=parrot, swifts=swifts, croc=croc, tortoise=tortoise, snapper=snapper, shark=shark)
if __name__ == '__main__':
    for n in sys.argv[1].split(','): make(ALL[n](), quick='quick' in sys.argv)
