# Buildings, traps, thrown things. Same workshop as the units.
import sys; sys.path.insert(0, __file__.rsplit('/', 1)[0])
from sdf import *; from mats import *; from mats import moss as mossm; from build import make
from people import SK, crossbow, face, ears, hband, CAMO
from beasts import scarf, fern
PL = lambda c='#8a6540', d='#3f2817', ax=(0, 1, 0), sd=0: wood(c, d, ax, 22, 0.75, sd, 0.004)
def rope(c='#c9ad78'): return blend(cloth(c, 0, fold=0.001), plain('#5a4526'), lambda P, N: ss(0.1, 0.5, np.sin((P[:, 0] + P[:, 1] * 1.3 + P[:, 2]) * 150)) * 0.6)
def lash(u, bone, c, ax, R, n=3, g='body'):
    ax = nrm(ax)
    for i in range(n): u.add(tor(V(*c) + ax * (i - (n - 1) / 2) * 0.03, R, 0.017, ax), bone, rope(), g=g, k=0.004)
def watch():
    u = Unit('watch', tris=5600, tex=1024, vox=0.019); u.bone('base', None, 0, 0, 0); u.bone('top', 'base', 0, 1.62, 0); u.bone('turn', 'top', 0, 1.72, 0); u.bone('bow', 'turn', 0, 2.06, 0.18); u.bone('head', 'turn', 0, 2.2, -0.1); u.bone('flag', 'top', -0.5, 2.55, -0.5); u.bone('flag2', 'flag', -0.72, 2.5, -0.5); u.bone('flag3', 'flag2', -0.95, 2.46, -0.5)
    st = stone('#857c6d', '#b7ad99', '#433d34', 0.018, 0.9, 3.4, 4)
    # A footing of split stones, four raked logs, braces, a rough deck and a parapet.
    for i in range(9):
        a = i * 0.698; rs = np.random.RandomState(i); s = ell((np.sin(a) * 0.58, 0.07, np.cos(a) * 0.58), (0.22, 0.15 + 0.03 * (i % 3), 0.18), ry(np.degrees(a)))
        for _ in range(6): d = nrm(rs.normal(size=3)); d[1] = abs(d[1]); s = s.cut(half(V(np.sin(a) * 0.58, 0.07, np.cos(a) * 0.58) + d * 0.135, -nrm(d)), 0.012)
        u.add(s, 'base', st, k=0.012)
    u.add(ell((0.1, 0.13, 0.62), (0.2, 0.05, 0.13)).disp(lambda P: 0.02 * noise(P, 14, 3), 0.03), 'base', mossm(seed=2), k=0.02, soft=0.01); u.add(ell((-0.6, 0.15, 0.1), (0.12, 0.05, 0.17)).disp(lambda P: 0.02 * noise(P, 14, 4), 0.03), 'base', mossm(seed=3), k=0.02, soft=0.01)
    for i, (sx, sz) in enumerate(((1, 1), (-1, 1), (1, -1), (-1, -1))):
        u.add(tube([(sx * 0.56, 0.02, sz * 0.56, 0.085), (sx * 0.49 + 0.012, 0.8, sz * 0.49, 0.078), (sx * 0.43, 1.66, sz * 0.43, 0.07)], 6), 'base', PL('#7b5835', '#38230f', (0, 1, 0), i), k=0.01); lash(u, 'base', (sx * 0.46, 1.32, sz * 0.46), (sx * -0.08, 1, sz * -0.08), 0.088)
    for i, (a, b) in enumerate((((-0.52, 0.42, 0.52), (0.47, 1.28, 0.47)), ((0.5, 0.4, -0.52), (-0.47, 1.3, -0.47)), ((0.52, 0.38, 0.5), (0.47, 1.3, -0.47)), ((-0.52, 0.45, -0.5), (-0.47, 1.26, 0.47)), ((0.52, 0.42, 0.54), (-0.47, 1.28, 0.49)))): u.add(cone(a, b, 0.047, 0.043), 'base', PL('#8f6a40', '#45290f', nrm(V(*b) - V(*a)), i + 5), k=0.006)
    lash(u, 'base', (0, 0.85, 0.52), (0, 0, 1), 0.09, 3)
    for i in range(8): x = -0.58 + i * 0.166; u.add(box((x, 1.665 + 0.006 * (i % 3), 0.02 * (i % 2)), (0.078, 0.03, 0.62 + 0.03 * ((i * 5) % 3)), 0.012, rz(1.2 * ((i * 7) % 3 - 1))), 'top', PL('#9a7248', '#4a2d16', (0, 0, 1), i), k=0.0)
    for s in (1, -1): u.add(cone((s * 0.62, 1.6, -0.6), (s * 0.62, 1.6, 0.6), 0.055), 'top', PL('#7b5835', '#38230f', (0, 0, 1), 3), k=0.004)
    for i in range(22):  # palisade of sharpened stakes, a gap at the front for the bow
        a = i * 0.2856 + 0.14; x, z = np.sin(a) * 0.62, np.cos(a) * 0.62; m = max(abs(x), abs(z)); x, z = x / m * 0.58, z / m * 0.58; h = 0.3 + 0.05 * np.sin(i * 2.7)
        if z > 0.5 and abs(x) < 0.2: h = 0.13
        u.add(cone((x, 1.68, z), (x * 1.04, 1.68 + h, z * 1.04), 0.06, 0.055).join(cone((x * 1.04, 1.68 + h, z * 1.04), (x * 1.05, 1.76 + h, z * 1.05), 0.05, 0.006), 0.01), 'top', PL('#87613a', '#3f2614', (0, 1, 0), i), k=0.006)
    for y in (1.78, 1.9): u.add(Shape(lambda P, y=y: np.hypot(np.maximum(np.abs(P[:, 0]), np.abs(P[:, 2])) - 0.655, P[:, 1] - y) - 0.018, V(-0.7, y - 0.03, -0.7), V(0.7, y + 0.03, 0.7)), 'top', rope(), k=0.003)
    u.group('cloth', vox=0.013); tc = blend(teamcloth(1, weave=0, fold=0.01), gold(0.35), lambda P, N: np.maximum(ss(0.02, 0.012, np.abs(P[:, 1] - 1.36 + 0.0)), ss(0.075, 0.068, np.hypot(P[:, 0], (P[:, 1] - 1.56) * 0.9)) * ss(0.045, 0.052, np.hypot(P[:, 0], (P[:, 1] - 1.56) * 0.9))))
    for s in (1, -1): u.add(Shape(lambda P, s=s: np.maximum(np.maximum(np.abs(P[:, 2] - s * (0.7 + 0.014 * np.sin(P[:, 0] * 22) - 0.02 * (1.8 - P[:, 1]))) - 0.011, np.abs(P[:, 0]) - 0.24), np.maximum(P[:, 1] - 1.8, 1.27 + 0.32 * np.abs(P[:, 0]) - P[:, 1])), V(-0.26, 1.24, s * 0.7 - 0.08), V(0.26, 1.82, s * 0.7 + 0.08)), 'top', tc, g='cloth', k=0)
    u.add(cyl((-0.5, 1.6, -0.5), (-0.5, 2.68, -0.5), 0.03, 0.01), 'top', PL('#6a4726'), k=0.004); u.add(cone((-0.5, 2.66, -0.5), (-0.5, 2.78, -0.5), 0.035, 0.004), 'top', gold(0.2), k=0.004)
    u.add(Shape(lambda P: np.maximum(np.abs(P[:, 2] + 0.5 - 0.03 * np.sin((P[:, 0] + 0.5) * 11)) - 0.011, np.maximum(np.abs(P[:, 0] + 0.8) - 0.29, np.abs(P[:, 1] - 2.5) - 0.13 * (1 - 0.75 * np.clip((-0.5 - P[:, 0]) / 0.58, 0, 1)))), V(-1.1, 2.3, -0.56), V(-0.48, 2.65, -0.44), lambda P: np.clip((-0.5 - P[:, 0]) / 0.58, 0, 1)), ['flag', 'flag2', 'flag3'], teamcloth(1.05, weave=0, fold=0.004), g='cloth', k=0)
    # The lookout: hood up, behind a bow as wide as the deck.
    hood = teamcloth(0.95, weave=0, fold=0.012); u.add(cone((0, 1.72, -0.12), (0, 2.02, -0.08), 0.19, 0.15), 'turn', leather('#5b3c22'), k=0.03); u.group('man', vox=0.0145)
    u.add(ell((0, 2.26, -0.06), (0.235, 0.22, 0.225)), 'head', skin(SK['warm']), g='man', k=0.01); u.add(ell((0, 2.29, -0.1), (0.285, 0.265, 0.27)).cut(ell((0, 2.22, 0.18), (0.2, 0.175, 0.24)), 0.03), 'head', hood, g='man', k=0.0); u.add(cone((0, 2.42, -0.22), (0, 2.38, -0.43), 0.12, 0.03), 'head', hood, g='man', k=0.06); u.add(tor((0, 2.07, -0.09), 0.17, 0.06, (0, 1, 0.1)), 'turn', hood, g='man', k=0.03)
    def eyes(P, N, M):
        for s in (1, -1): d = np.hypot((P[:, 0] - s * 0.075) / 0.024, (P[:, 1] - 2.245) / 0.045); w = ss(1.05, 0.95, d) * (P[:, 2] > 0); M.col[:] = mix(M.col, hexc('#0d0908'), m1(w)); M.rough[:] = mix(M.rough, 0.1, w); q = np.hypot((P[:, 0] - s * 0.075 - 0.007) / 0.009, (P[:, 1] - 2.262) / 0.012); M.col[:] = mix(M.col, hexc('#ffffff'), m1(ss(1.1, 0.8, q) * (P[:, 2] > 0)))
        b = np.abs(P[:, 1] - 2.315 - 0.25 * np.abs(P[:, 0]) + 0.02) ; M.col[:] = mix(M.col, hexc('#3a2213'), m1(ss(0.014, 0.008, b) * ss(0.115, 0.1, np.abs(P[:, 0])) * ss(0.03, 0.04, np.abs(P[:, 0])) * (P[:, 2] > 0.05)))
    u.paint(eyes, 'man'); u.add(cone((0.17, 2.0, -0.05), (0.15, 1.98, 0.2), 0.062, 0.05), 'turn', leather('#5b3c22'), k=0.02); u.add(cone((-0.17, 2.0, -0.05), (-0.1, 1.98, 0.12), 0.062, 0.05), 'turn', leather('#5b3c22'), k=0.02); u.add(ell((0.13, 1.99, 0.25), 0.058), 'turn', leather('#2a1c12'), k=0.01); u.add(ell((-0.08, 1.99, 0.17), 0.058), 'turn', leather('#2a1c12'), k=0.01)
    u.add(cyl((0, 1.7, 0.28), (0, 1.98, 0.28), 0.04, 0.01), 'turn', iron(0.4), k=0.004)
    u.group('bow', vox=0.0125); wd = wood('#7a3d22', '#36180c', (0, 0, 1)); mt = iron(0.36, 0.4)
    u.add(box((0, 2.06, 0.25), (0.045, 0.042, 0.44), 0.015), 'bow', wd, g='bow', k=0); u.add(tube([(-0.6, 2.07, 0.33, 0.02), (-0.42, 2.07, 0.5, 0.036), (0, 2.07, 0.6, 0.05), (0.42, 2.07, 0.5, 0.036), (0.6, 2.07, 0.33, 0.02)], 6), 'bow', blend(wd, bronze(), lambda P, N: ss(0.44, 0.46, np.abs(P[:, 0]))), g='bow', k=0.004)
    for s in (1, -1): u.add(cone((s * 0.6, 2.07, 0.33), (0, 2.085, 0.05), 0.012), 'bow', rope('#efe2c0'), g='bow', k=0); u.add(ell((s * 0.6, 2.07, 0.33), 0.036), 'bow', gold(), g='bow', k=0.002)
    u.add(cyl((0, 2.115, 0.05), (0, 2.115, 0.72), 0.019, 0.004), 'bow', wood('#d9b77f'), g='bow', k=0); u.add(cone((0, 2.115, 0.7), (0, 2.115, 0.86), 0.042, 0.004), 'bow', metal('#dfe6ec', 0.2), g='bow', k=0.002); [u.add(box((0, 2.115, 0.46 + 0.0 * i), (0.052, 0.05, 0.035), 0.008), 'bow', mt, g='bow', k=0) for i in (0,)]
    # A lantern on a hook.
    u.group('lamp', vox=0.0115); u.add(tube([(0.55, 1.98, 0.55, 0.014), (0.66, 2.06, 0.66, 0.014), (0.74, 1.98, 0.74, 0.012)], 5), 'top', iron(0.4), g='lamp', k=0); u.add(lathe((0.74, 1.8, 0.74), [(0, 0), (0.07, 0), (0.055, 0.03), (0.055, 0.13), (0.075, 0.14), (0.02, 0.18), (0, 0.19)], r=0.005), 'top', blend(iron(0.4), glow('#ffb84a', 1), lambda P, N: ss(0.03, 0.036, P[:, 1] - 1.8) * ss(0.13, 0.124, P[:, 1] - 1.8) * (np.abs(np.sin(np.arctan2(P[:, 0] - 0.74, P[:, 2] - 0.74) * 2)) > 0.3)), g='lamp', k=0); return u

def cog():
    u = Unit('cog', tris=4600, tex=512, vox=0.016); u.bone('base', None, 0, 0, 0); u.bone('turn', 'base', 0, 0.62, 0); u.bone('drum', 'turn', 0, 0.92, 0.02); u.bone('arm', 'turn', 0, 0.86, 0.5); u.bone('key', 'turn', -0.42, 0.88, -0.1)
    ir = iron(0.42, 0.7); dk = metal('#4a4e56', 0.38, 0.6, ham=0.0012); br = bronze(0.25, 0.4)
    # Three cast legs with lion feet, a ring gear, riveted case, brass corners.
    for i in range(3):
        a = np.radians(60 + i * 120); d = V(np.sin(a), 0, np.cos(a)); u.add(tube([(*(d * 0.14 + V(0, 0.56, 0)), 0.09), (*(d * 0.42 + V(0, 0.48, 0)), 0.07), (*(d * 0.62 + V(0, 0.2, 0)), 0.058), (*(d * 0.74 + V(0, 0.06, 0)), 0.075)], 6), 'base', dk, k=0.03); u.add(ell(d * 0.77 + V(0, 0.045, 0), (0.12, 0.06, 0.12)).cut(half((0, 0.004, 0), (0, 1, 0)), 0.01), 'base', br, k=0.02); u.add(tor(d * 0.52 + V(0, 0.37, 0), 0.066, 0.016, nrm(d + V(0, -1.3, 0))), 'base', br, k=0.004)
        for j in (-1, 0, 1): e = nrm(np.cross(d, V(0, 1, 0))); u.add(ell(d * 0.87 + e * 0.05 * j + V(0, 0.03, 0), (0.03, 0.032, 0.035)), 'base', br, k=0.01)
    gear = lambda R, n, dep: Shape(lambda P: (lambda r, a: np.maximum(r - R - dep * np.clip(np.cos(a * n) * 2.2, -1, 1), 0))(np.hypot(P[:, 0], P[:, 2]), np.arctan2(P[:, 0], P[:, 2])), V(-R - 0.1, -1, -R - 0.1), V(R + 0.1, 1, R + 0.1))
    def gr(P): r = np.hypot(P[:, 0], P[:, 2]); a = np.arctan2(P[:, 0], P[:, 2]); return np.maximum((r - 0.33 - 0.022 * np.clip(np.cos(a * 18) * 2.5, -1, 1)) * 0.75, np.abs(P[:, 1] - 0.585) - 0.045)
    u.add(Shape(gr, V(-0.4, 0.5, -0.4), V(0.4, 0.66, 0.4)), 'base', br, k=0.002)
    # An arched clockwork case: dark iron staves held by brass hoops, its works open at the back.
    def arch(w, z0, z1, lo=0.665, hi=0.92, sq=1.22, r=0.02):
        def f(P): y = np.maximum(P[:, 1] - hi, 0) * sq; q = np.maximum(hi - P[:, 1], 0) * 0.16; a = np.hypot(P[:, 0], y) - w + q * 0.35; return smax(smax(a * 0.85, np.abs(P[:, 2] - (z0 + z1) / 2) - (z1 - z0) / 2, r), lo - P[:, 1], r)
        return Shape(f, V(-w - 0.02, lo - 0.02, z0 - 0.02), V(w + 0.02, hi + w / sq + 0.02, z1 + 0.02))
    def staves(P, N, s):
        M = dk(P, N, s); a = np.arctan2(P[:, 0], np.maximum(P[:, 1] - 0.92, 0.0) + 0.02) / 0.235; v = np.where(P[:, 1] > 0.92, a, 9 + (P[:, 1] - 0.665) / 0.085); g = np.abs(v - np.round(v)); on = np.abs(N[:, 2]) < 0.6; e = ss(0.07, 0.025, g) * on; rv = ss(0.012, 0.008, np.hypot((np.abs(g - 0.5) - 0.0) * 0.08, np.abs(np.abs(P[:, 2]) - 0.27))) * on; k = np.round(v - 0.5)
        M.col[:] = mix(M.col * (1 + 0.22 * m1(np.sin(k * 5.1))), M.col * 0.25, m1(e)); M.col[:] = mix(M.col, hexc('#d9a74a'), m1(rv)); M.h[:] = M.h - 0.006 * e + 0.004 * rv; return M
    u.add(arch(0.325, -0.36, 0.36), 'turn', staves, k=0.0)
    for z in (-0.345, 0.345): u.add(arch(0.352, z - 0.032, z + 0.032, 0.66), 'turn', br, k=0.003)
    u.add(arch(0.342, -0.028, 0.028, 0.66), 'turn', br, k=0.003); u.add(box((0, 0.675, 0), (0.365, 0.026, 0.395), 0.02), 'turn', br, k=0.006)
    for z in (-0.38, 0.38):
        for a in (-68, -42, 42, 68): u.add(ell((0.335 * np.sin(np.radians(a)), 0.92 + 0.335 / 1.22 * np.cos(np.radians(a)), z), 0.0155), 'turn', gold(), k=0.001)
        for sx in (1, -1): [u.add(ell((sx * 0.336, y, z), 0.0155), 'turn', gold(), k=0.001) for y in (0.74, 0.86)]
    for sx in (1, -1):  # a round boss in the side's colour, a gold cog on it
        c = V(sx * 0.335, 0.885, 0.165 * 0 + 0.17); 
        for zz in ((0.17,) if sx < 0 else (0.17, -0.18)): u.add(cyl((sx * 0.31, 0.875, zz), (sx * 0.357, 0.875, zz), 0.125, 0.012), 'turn', teamcloth(0.95, weave=0, fold=0.002, wear=0.8), k=0.002); u.add(tor((sx * 0.352, 0.875, zz), 0.125, 0.015, (1, 0, 0)), 'turn', gold(), k=0.002)
    wheel = lambda c, R, n, th, dep, ho: Shape(lambda P, c=V(*c): (lambda r, a: np.maximum(np.maximum((r - R - dep * np.clip(np.cos(a * n) * 2.4, -1, 1)) * 0.75, np.abs(P[:, 2] - c[2]) - th), np.where((r > R * 0.36) & (r < R * 0.74), 0.013 - np.abs(((a / 6.283 * ho) % 1) - 0.5) * 6.283 * r / ho + 0.006, -1)))(np.hypot(P[:, 0] - c[0], P[:, 1] - c[1]), np.arctan2(P[:, 0] - c[0], P[:, 1] - c[1])), V(c[0] - R - 0.05, c[1] - R - 0.05, c[2] - th - 0.01), V(c[0] + R + 0.05, c[1] + R + 0.05, c[2] + th + 0.01))
    u.bone('gb', 'turn', 0.085, 0.865, -0.42); u.bone('gs', 'turn', -0.155, 1.005, -0.42)
    u.add(wheel((0.085, 0.865, -0.415), 0.155, 14, 0.02, 0.016, 5), 'gb', gold(0.24, 0.35), k=0); u.add(wheel((-0.155, 1.005, -0.415), 0.088, 8, 0.02, 0.016, 4), 'gs', br, k=0)
    for c, r, b in (((0.085, 0.865), 0.034, 'gb'), ((-0.155, 1.005), 0.026, 'gs')): u.add(cyl((*c, -0.35), (*c, -0.455), r, 0.008), b, ir, k=0.001)
    u.add(cyl((-0.17, 0.78, -0.35), (-0.17, 0.78, -0.4), 0.07, 0.01), 'turn', plain('#efe4c8', 0.35), k=0); u.add(tor((-0.17, 0.78, -0.4), 0.07, 0.014, (0, 0, 1)), 'turn', gold(), k=0.001); u.add(cone((-0.17, 0.78, -0.408), (-0.135, 0.825, -0.408), 0.009, 0.004), 'turn', plain('#a8231c', 0.4), k=0)
    # Throwing arm: a slotted mouth with a cog waiting in it.
    u.add(box((0, 0.87, 0.47), (0.205, 0.095, 0.16), 0.06).cut(box((0, 0.88, 0.58), (0.165, 0.045, 0.14), 0.02), 0.006), 'arm', br, k=0.0); u.add(tor((0, 0.88, 0.5), 0.16, 0.012, (0, 1, 0)), 'arm', ir, k=0)
    def cg(P): q = P - V(0, 0.88, 0.5); r = np.hypot(q[:, 0], q[:, 2]); a = np.arctan2(q[:, 0], q[:, 2]); return np.maximum(np.maximum((r - 0.135 - 0.018 * np.clip(np.cos(a * 10) * 2.5, -1, 1)) * 0.75, np.abs(q[:, 1]) - 0.022), 0.045 - r)
    u.add(Shape(cg, V(-0.17, 0.85, 0.33), V(0.17, 0.91, 0.67)), 'arm', gold(0.22, 0.4), k=0)
    # Spring drum on top, wound with brass, and the wind-up key.
    u.add(cyl((0, 1.17, -0.02), (0, 1.4, -0.02), 0.2, 0.02), 'drum', ir, k=0.002)
    for i in range(5): u.add(tor((0, 1.2 + i * 0.041, -0.02), 0.2, 0.0205, (0, 1, 0)), 'drum', br, k=0.002)
    u.add(ell((0, 1.4, -0.02), (0.17, 0.085, 0.17)), 'drum', gold(0.2, 0.25), k=0.01); u.add(cone((0, 1.45, -0.02), (0, 1.54, -0.02), 0.028, 0.02), 'drum', ir, k=0.01)
    for i, c in enumerate(('#ff5a3a', '#ffd14a', '#5affa0')): u.add(ell((-0.13 + i * 0.13, 1.045 + 0.03 * (i == 1), 0.375), (0.04, 0.04, 0.03)), 'turn', glow(c, 0.9), k=0.0); u.add(tor((-0.13 + i * 0.13, 1.045 + 0.03 * (i == 1), 0.378), 0.043, 0.012, (0, 0, 1)), 'turn', gold(), k=0.002)
    u.add(cyl((-0.33, 0.88, -0.1), (-0.5, 0.88, -0.1), 0.024, 0.006), 'key', br, k=0.002)
    for s in (1, -1): u.add(tor((-0.53, 0.88 + s * 0.085, -0.1), 0.07, 0.022, (1, 0, 0)), 'key', br, k=0.01)
    return u

def furnace():
    u = Unit('furnace', tris=4200, tex=512, vox=0.018); u.bone('base', None, 0, 0, 0); u.bone('body', 'base', 0, 0.2, 0); u.bone('lid', 'body', 0, 1.55, -0.12)
    br_ = np.array([[0.13, 0.066]]); 
    def brick(P, N, s):  # soot dark bricks in rings, some glowing from inside
        a = np.arctan2(P[:, 0], P[:, 2]); r = np.hypot(P[:, 0], P[:, 2]); row = np.floor(P[:, 1] / 0.115); k = np.round(6.283 * 0.55 / 0.24); t = a / 6.283 * k + (row % 2) * 0.5; c = np.floor(t); fx = np.abs((t % 1) - 0.5) * 2; fy = np.abs((P[:, 1] / 0.115 % 1) - 0.5) * 2; j = np.maximum(ss(0.86, 0.97, fx), ss(0.76, 0.92, fy)); h = np.sin(c * 127.1 + row * 311.7) * 43758.5453; h = h - np.floor(h)
        col = mix(hexc('#6a3425'), hexc('#b0644a'), m1(h)) * (1 + 0.25 * m1(fbm(P, 7, 3, 2))); soot = ss(1.0, 1.5, P[:, 1] + 0.12 * noise(P, 4, 3)) * 0.65; col = mix(col, hexc('#1c1614'), m1(np.maximum(soot, j * 0.75))); g = ss(0.0, 0.1, fbm(P, 3.2, 2, 8) - 0.12) * j * ss(1.1, 0.4, P[:, 1]); col = mix(col, hexc('#ff7a1e'), m1(g)); return Mat(len(P), col, 0.016 * (1 - j) + 0.003 * noise(P, 26, 4), 0.85, 0, 0, g * 0.9)
    ir = iron(0.45, 0.8); dk = metal('#3d4047', 0.42, 0.7, ham=0.0015); em = blend(plain('#2a0d04', 0.9), glow('#ff8a2a', 1), lambda P, N: np.clip(0.55 + 0.7 * fbm(P, 9, 3, 5), 0, 1))
    def pot(P): h = np.clip(P[:, 1], 0, 2); R = 0.56 + 0.1 * np.sin(np.clip((h - 0.15) / 1.1, 0, 1) * 3.1416) - 0.24 * ss(0.95, 1.5, h); return np.maximum((np.hypot(P[:, 0], P[:, 2]) - R) * 0.9, np.maximum(P[:, 1] - 1.42, 0.12 - P[:, 1]))
    body = Shape(pot, V(-0.72, 0.1, -0.72), V(0.72, 1.44, 0.72)); mouth = box((0, 0.52, 0.55), (0.24, 0.2, 0.3), 0.06).join(ell((0, 0.68, 0.55), (0.24, 0.17, 0.3)), 0.02)
    u.add(body.cut(mouth, 0.02), 'body', brick, k=0.0); u.add(ell((0, 0.52, 0.32), (0.3, 0.32, 0.14)), 'body', em, k=0.0)
    for i in range(7): u.add(ell((-0.19 + i * 0.063, 0.37 + 0.03 * (i % 2), 0.52 + 0.03 * np.sin(i * 2)), (0.055, 0.05, 0.05), ry(i * 37)).disp(lambda P: 0.012 * noise(P, 18, 3), 0.015), 'body', em, k=0.004)
    # Iron: hoops, a toothed door frame, grate bars, feet.
    for y in (0.2, 1.02): R = 0.565 + (0.09 if y > 0.5 else 0.02); u.add(Shape(lambda P, y=y, R=R: np.maximum(np.abs(np.hypot(P[:, 0], P[:, 2]) - R - 0.004) - 0.03, np.abs(P[:, 1] - y) - 0.042).astype(np.float32), V(-0.75, y - 0.05, -0.75), V(0.75, y + 0.05, 0.75)).cut(mouth.grow(0.01), 0.01), 'body', dk, k=0.004); [u.add(ell((np.sin(a) * (R + 0.034), y, np.cos(a) * (R + 0.034)), 0.02), 'body', bronze(), k=0.002) for a in np.arange(14) * 0.4488 + 0.2]
    u.add(mouth.grow(0.055).cut(mouth, 0.008).keep(box((0, 0.55, 0.62), (0.35, 0.36, 0.075), 0.02), 0.01), 'body', dk, k=0.004)
    for i in range(5): u.add(cyl((-0.17 + i * 0.085, 0.3, 0.635), (-0.17 + i * 0.085, 0.8 - 0.04 * abs(i - 2), 0.635), 0.0155, 0.004), 'body', ir, k=0.002)
    for i in range(5): u.add(cone((-0.17 + i * 0.085, 0.82 - 0.035 * abs(i - 2), 0.68), (-0.17 + i * 0.085, 0.73 - 0.035 * abs(i - 2), 0.71), 0.028, 0.004), 'body', bony('#c9c2b2'), k=0.004)
    u.both(ell((0.2, 0.98, 0.56), (0.07, 0.045, 0.05), rz(-14)), 'body', glow('#ffb03a', 1), k=0.0); u.both(tube([(0.11, 1.0, 0.6, 0.02), (0.2, 1.045, 0.595, 0.032), (0.31, 1.04, 0.52, 0.02)], 4), 'body', dk, k=0.006)
    for i in range(4): a = np.radians(45 + 90 * i); u.add(cone((np.sin(a) * 0.46, 0.2, np.cos(a) * 0.46), (np.sin(a) * 0.6, 0.03, np.cos(a) * 0.6), 0.1, 0.075).cut(half((0, 0.003, 0), (0, 1, 0)), 0.01), 'base', dk, k=0.02)
    # Chimney pot, leaning, with a lid that jumps; a side pipe; the side's plate.
    u.add(tube([(0, 1.3, -0.06, 0.27), (0.01, 1.5, -0.08, 0.2), (0.02, 1.74, -0.12, 0.17)], 5).cut(cyl((0.02, 1.6, -0.12), (0.02, 1.95, -0.12), 0.13), 0.01), 'body', brick, k=0.03); u.add(tor((0.02, 1.76, -0.12), 0.165, 0.038, (0, 1, 0.1)), 'body', dk, k=0.004); u.add(ell((0.02, 1.66, -0.12), (0.13, 0.05, 0.13)), 'body', em, k=0.0)
    u.add(tube([(0.55, 0.55, -0.12, 0.06), (0.78, 0.6, -0.14, 0.06), (0.8, 0.95, -0.14, 0.06), (0.74, 1.12, -0.12, 0.07)], 6), 'body', bronze(0.3, 0.7), k=0.006); u.add(tor((0.74, 1.13, -0.12), 0.066, 0.02, (-0.3, 1, 0)), 'body', dk, k=0.004)
    pl = ext((0, 0, 0), [(-0.14, 0.13), (0.14, 0.13), (0.14, -0.03), (0, -0.17), (-0.14, -0.03)], 0.02, None, 0.01); 
    for a in (118, -118, 180): R = ry(a); u.add(pl.turn(R).move(*(R @ V(0, 0.68, 0.655))), 'body', teamcloth(1.0, weave=0, fold=0.002, wear=0.7), k=0.0); [u.add(ell(R @ V(x, 0.68 + y, 0.68), 0.02), 'body', gold(), k=0.002) for x, y in ((-0.11, 0.1), (0.11, 0.1), (0, -0.13))]
    return u

def trap():
    u = Unit('trap', tris=1700, tex=256, vox=0.013); u.bone('base', None, 0, 0, 0); u.bone('jawL', 'base', 0, 0.06, 0); u.bone('jawR', 'base', 0, 0.06, 0); u.bone('pan', 'base', 0, 0.07, 0); st = iron(0.36, 0.55); R = 0.5
    # Open flat: two half rings of teeth either side of a rusty pan (the jaws turn about z).
    for s, b in ((1, 'jawL'), (-1, 'jawR')):
        u.add(tor((0, 0.075, 0), R, 0.034, (0, 1, 0)).cut(half((s * 0.02, 0, 0), (s, 0, 0)), 0.004), b, st, g='j' + b, k=0.002)
        for i in range(9): a = np.radians(-72 + i * 18) ; x, z = s * np.cos(a) * R, np.sin(a) * R; u.add(cone((x, 0.09, z), (x * 0.985, 0.235 + 0.02 * (i % 2), z * 0.985), 0.042, 0.004), b, metal('#d3dae0', 0.2, 0.3), g='j' + b, k=0.004)
    u.add(box((0, 0.045, 0), (0.05, 0.022, 0.62), 0.01), 'base', st, k=0.004); u.both(cyl((0, 0.04, 0.0), (0.0, 0.05, 0.0), 0.05), 'base', st, k=0)
    for s in (1, -1): u.add(tube([(0.12, 0.05, s * 0.6, 0.03), (0, 0.11, s * 0.66, 0.034), (-0.12, 0.05, s * 0.6, 0.03)], 5, flat=((0, 1, 0), 0.6)), 'base', metal('#8a6a4a', 0.4, 0.6), k=0.006)
    u.add(cyl((0, 0.05, 0), (0, 0.09, 0), 0.17, 0.012), 'pan', metal('#9a5a34', 0.7, 0.9, ham=0.002), g='pan', k=0); u.add(cyl((0, 0.085, 0), (0, 0.098, 0), 0.125, 0.006), 'pan', teamcloth(0.9, weave=0, wear=0.9), g='pan', k=0)
    for i in range(5): u.add(tor((0.05 + 0.075 * i + 0.4, 0.028, 0.64 + 0.03 * np.sin(i * 1.4)), 0.042, 0.014, (0, 1, 0) if i % 2 else (0.2, 0.25, 1)), 'base', st, g='chain', k=0)
    return u

def boulder(hi=0):  # hi: the same rock with finer skin, only for its card
    u = Unit('boulder' + '_hi' * hi, tris=16000 if hi else 2500, tex=2048 if hi else 512, vox=0.018 if hi else 0.027); u.bone('base', None, 0, 0, 0); st = stone('#776b5a', '#c0b49c', '#352e25', 0.04, 0.85, 1.35, 6); rs = np.random.RandomState(5); s = ell((0, 0, 0), (1.0, 0.98, 1.02) if hi else (0.90, 0.885, 0.91))
    for i in range(26): d = nrm(rs.normal(size=3)); s = s.cut(half(d * rs.uniform(0.79, 0.91), -d), 0.018)
    for i in range(5): d = nrm(rs.normal(size=3)); e = nrm(np.cross(d, rs.normal(size=3))); s = s.cut(half(d * 0.8 + e * 0.35, -nrm(d + e * 0.9)).keep(half(d * 0.72, d), 0.01), 0.012)  # pieces knocked off its corners, with a step left behind
    s = s.disp(lambda P: 0.02 * np.abs(noise(P * V(1, 2.6, 1) + 0.12 * m1(noise(P, 3, 4)), 5, 8)) + 0.012 * noise(P, 12, 9), 0.03)
    def rock(P, N, q): M = st(P, N, q); f = ss(0.12, 0.42, fbm(P, 3.2, 3, 21)); M.col = mix(M.col, V(0.62, 0.55, 0.42), m1(f * 0.5)); l = ss(0.34, 0.5, fbm(P, 6, 4, 31)) * ss(-0.2, 0.3, noise(P, 34, 32)); M.col = mix(M.col, V(0.66, 0.68, 0.52), m1(l * 0.6)); b = ss(0.5, 0.62, noise(P * V(1, 7, 1) + 0.3 * m1(noise(P, 4, 2)), 2.4, 12)); M.col = M.col * (1 - 0.22 * m1(b)); return M
    u.add(s, 'base', rock, k=0.03, soft=0.004)
    for i in range(6): d = nrm(rs.normal(size=3)); u.add(ell(d * 0.84, (0.34, 0.11, 0.24), aim(d)).disp(lambda P: 0.055 * noise(P, 6, 3) + 0.02 * noise(P, 18, 4), 0.07), 'base', mossm(f=9, rel=0.03, seed=i), k=0.05, soft=0.02)
    # An iron band and the side's mark on the two flanks, slapped on with a wide brush.
    def f(P, N):
        y, z = P[:, 1], P[:, 2]; r = np.hypot(y, z) + 0.035 * noise(P, 3.2, 41); a = np.arctan2(y, z) + 0.6 * np.sign(P[:, 0]); t = (a % (2 * np.pi)) / (2 * np.pi); wd = 0.115 * (0.72 + 0.4 * np.sin(np.pi * np.clip(t * 1.05, 0, 1)) + 0.12 * noise(P, 5, 42))
        rr = (r - 0.42 - 0.07 * (t - 0.5)) / wd; hair = noise(np.stack([rr * 1.7, a * 0.55, P[:, 0] * 0 + np.sign(P[:, 0])], 1), 5, 43); dry = ss(0.55, 1.0, t)
        w = ss(1.0 + 0.12 * hair, 0.8, np.abs(rr)) * ss(0.0, 0.025 + 0.02 * np.abs(hair), t) * ss(0.95, 0.88 + 0.06 * hair, t); return w * (1 - 0.95 * dry * ss(-0.15, 0.2, hair)) * (1 - 0.8 * ss(0.25, 0.5, noise(P, 26, 44)) * ss(0.2, 0.8, t)) * ss(0.4, 0.5, np.abs(P[:, 0]))
    def mark(P, N, M): w = np.clip(f(P, N), 0, 1); M.team[:] = np.maximum(M.team, w); M.col[:] = mix(M.col, V(0.6, 0.6, 0.6) * (0.75 + 0.5 * m1(M.col.mean(1))), m1(w))
    def seat(d):  # out from the middle to where the band's face is
        t = np.linspace(1.4, 0.6, 400, dtype=np.float32); v = b0(m1(t) * d.astype(np.float32)); k = int(np.argmax(v < 0)); return d * float(t[k])
    b0 = s.grow(0.035); u.paint(mark); u.group('band', vox=0.012 if hi else 0.018); u.add(b0.keep(Shape(lambda P: np.abs(P[:, 0]) - 0.1, V(-0.11, -1.1, -1.1), V(0.11, 1.1, 1.1)), 0.012), 'base', iron(0.42, 0.8), g='band', k=0)
    for a in np.arange(10) * 0.6283: u.add(ell(seat(V(0, np.sin(a), np.cos(a))), 0.055), 'base', bronze(), g='band', k=0.01)
    return u

def bits():  # everything that flies, each on its own bone, one picture
    u = Unit('bits', tris=2600, tex=512, vox=0.0095); X = 0
    names = ('bolt', 'spear', 'nut', 'hatchet', 'cog', 'fan', 'log', 'leash'); [u.bone(n, None, i * 2.0, 0, 0) for i, n in enumerate(names)]
    o = lambda i, x, y, z: (i * 2.0 + x, y, z)
    u.add(cyl(o(0, 0, 0, -0.34), o(0, 0, 0, 0.24), 0.02, 0.004), 'bolt', wood('#d9b77f', '#8a6236', (0, 0, 1)), g='g0', k=0); u.add(cone(o(0, 0, 0, 0.23), o(0, 0, 0, 0.42), 0.05, 0.004), 'bolt', metal('#dfe6ec', 0.18, 0.2), g='g0', k=0.002)
    for i in range(3): a = i * 2.094; d = V(np.cos(a), np.sin(a), 0); u.add(box(V(*o(0, 0, 0, -0.27)) + d * 0.05, (0.05, 0.007, 0.08), 0.004, rz(np.degrees(a))), 'bolt', teamcloth(1.1, weave=0), g='g0', k=0)
    u.add(cyl(o(1, 0, 0, -0.6), o(1, 0, 0, 0.42), 0.021, 0.006), 'spear', wood('#8a6238', '#4a2e16', (0, 0, 1)), g='g1', k=0); u.add(ext(o(1, 0, 0, 0.42), [(-0.024, -0.02), (0.024, -0.02), (0.07, 0.06), (0.045, 0.16), (0, 0.28), (-0.045, 0.16), (-0.07, 0.06)], 0.016, rx(90), 0.006), 'spear', metal('#dfe6ec', 0.16, 0.1), g='g1', k=0.002); u.add(cyl(o(1, 0, 0, 0.35), o(1, 0, 0, 0.43), 0.032), 'spear', gold(), g='g1', k=0); [u.add(tor(o(1, 0, 0, -0.05 - i * 0.035), 0.022, 0.013, (0, 0, 1)), 'spear', teamcloth(1, weave=0), g='g1', k=0.003) for i in range(3)]
    u.add(ell(o(2, 0, 0, 0), (0.1, 0.095, 0.115)).disp(lambda P: 0.006 * noise(P, 26, 3), 0.01), 'nut', wood('#8a5a2e', '#3f2210', (0, 0, 1), 60), g='g2', k=0); u.add(ell(o(2, 0, 0, -0.05), (0.108, 0.104, 0.08)).cut(half(o(2, 0, 0, -0.03), (0, 0, -1)), 0.01), 'nut', scales('#5c3a1c', '#8a5f35', '#2a170a', (40, 40, 40), 0.004), g='g2', k=0.002)
    u.add(cyl(o(3, 0, -0.3, 0), o(3, 0, 0.16, 0), 0.02, 0.005), 'hatchet', wood('#8a5c34', '#3f2613'), g='g3', k=0); u.add(ext(o(3, 0, 0.1, 0), [(-0.06, 0.035), (0.0, 0.036), (0.07, 0.055), (0.15, 0.1), (0.17, 0.03), (0.165, -0.05), (0.13, -0.09), (0.07, -0.035), (0, -0.03), (-0.06, -0.026)], 0.02, ry(-90), 0.008), 'hatchet', blend(iron(0.4, 0.5), metal('#eef3f7', 0.16, 0.05), lambda P, N: ss(0.11, 0.13, np.abs(P[:, 2]))), g='g3', k=0.002); [u.add(tor(o(3, 0, -0.2 - i * 0.03, 0), 0.021, 0.011, (0, 1, 0)), 'hatchet', teamcloth(1, weave=0), g='g3', k=0.003) for i in range(3)]
    def cg(P): q = P - V(8, 0, 0); r = np.hypot(q[:, 0], q[:, 2]); a = np.arctan2(q[:, 0], q[:, 2]); sp = np.minimum(np.abs(np.sin(a * 2)) * r, 9) - 0.028; web = np.maximum(sp, r - 0.2); ring = np.abs(r - 0.2) - 0.045 - 0.03 * np.clip(np.cos(a * 10) * 2.2, -0.3, 1); hub = r - 0.075; return np.maximum(np.maximum(np.minimum(np.minimum(web, ring * 0.75), hub), np.abs(q[:, 1]) - 0.032), 0.032 - r)
    u.add(Shape(cg, V(7.7, -0.04, -0.3), V(8.3, 0.04, 0.3)), 'cog', gold(0.2, 0.45), g='g4', k=0)
    def fn(P): q = P - V(10, 0, 0); r = np.hypot(q[:, 0], q[:, 2]); a = np.arctan2(q[:, 0], q[:, 2]); pl = 0.011 * (np.abs(((a * 7) % 2) - 1) * 2 - 1) * ss(0.05, 0.2, r); return np.maximum(np.maximum(np.abs(q[:, 1] - pl) - 0.008, np.maximum(r - 0.4 - 0.012 * np.cos(a * 22), 0.03 - r)), (np.abs(a) - 1.3) * r)
    def fm(P, N, s): q = P - V(10, 0, 0); r = np.hypot(q[:, 0], q[:, 2]); A, B = teamcloth(1.15, weave=0)(P, N, s), gold(0.22)(P, N, s); w = np.clip(ss(0.02, 0.008, np.abs(r - 0.375)) + ss(0.015, 0.006, np.abs(r - 0.25)) + ss(0.15, 0.13, r), 0, 1); A.col = mix(A.col, B.col, m1(w)); A.team = A.team * (1 - w); A.metal = B.metal * w; A.rough = mix(A.rough, B.rough, w); return A
    u.add(Shape(fn, V(9.55, -0.03, -0.2), V(10.45, 0.03, 0.43)), 'fan', fm, g='g5', k=0)
    u.add(cyl(o(6, 0, -0.42, 0), o(6, 0, 0.42, 0), 0.17, 0.02).disp(lambda P: 0.012 * noise(P * V(1, 0.3, 1), 14, 3), 0.02), 'log', blend(wood('#7a5a3c', '#33220f', (0, 1, 0), 16, 0.9, 0, 0.012), blend(plain('#d9b783', 0.8), plain('#a37a45', 0.8), lambda P, N: ss(0, 0.5, np.sin(np.hypot(P[:, 0] - 12, P[:, 2]) * 210))), lambda P, N: ss(0.6, 0.8, np.abs(N[:, 1]))), g='g6', k=0); u.add(tor(o(6, 0, 0.12, 0), 0.175, 0.03, (0, 1, 0.1)), 'log', teamcloth(1, weave=0), g='g6', k=0.004); u.add(cone(o(6, 0.1, 0.1, 0.05), o(6, 0.28, 0.24, 0.1), 0.05, 0.035), 'log', wood('#7a5a3c', '#33220f'), g='g6', k=0.02)
    u.add(tor(o(7, 0, 0, 0), 0.1, 0.03, (0, 0, 1)), 'leash', leather('#5a3b20'), g='g7', k=0); return u
ALL = dict(watch=watch, cog=cog, furnace=furnace, trap=trap, boulder=boulder, boulder_hi=lambda: boulder(1), bits=bits)
if __name__ == '__main__':
    for n in sys.argv[1].split(','): make(ALL[n](), quick='quick' in sys.argv)
