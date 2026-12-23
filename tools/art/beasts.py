# The four legged ones.
from sdf import *; from mats import *; from build import make
import sys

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
    # The brush.
    tl = blend(orange, white, lambda P, N: ss(-0.86, -0.93, P[:, 2] + 0.03 * noise(P, 14, 8)))
    u.add(tube([(0, 0.46, -0.34, 0.05), (0, 0.42, -0.48, 0.085), (0, 0.4, -0.66, 0.125), (0, 0.44, -0.84, 0.115), (0, 0.52, -1.0, 0.055), (0, 0.57, -1.08, 0.008)]), ['tail1', 'tail2', 'tail3'], tl, k=0.04, bend=0.03)
    for i in range(9): a = i * 2.4; z = -0.55 - i * 0.045; r = 0.1; x, y = np.cos(a) * r, np.sin(a) * r; u.add(cone((x * 0.7, 0.41 + y * 0.7 + (i - 4) * 0.006, z), (x * 1.35, 0.42 + y * 1.3 + (i - 4) * 0.008, z - 0.12), 0.04, 0.004), 'tail2' if i < 5 else 'tail3', tl, k=0.03)
    return u
ALL = dict(fox=fox)
if __name__ == '__main__':
    for n in sys.argv[1].split(','): make(ALL[n](), quick='quick' in sys.argv)
