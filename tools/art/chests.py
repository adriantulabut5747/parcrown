# The four chests. The lid turns about its back edge; what is inside glows.
import sys; sys.path.insert(0, __file__.rsplit('/', 1)[0])
from sdf import *; from mats import *; from build import make
KINDS = dict(oak=0, bronze=1, gold=2, crown=3)
def lacquer(c, r=0.2): return blend(plain(c, r, 0.0, var=0.25), plain('#0a0807', 0.35), lambda P, N: ss(0.1, 0.6, fbm(P, 5, 3, 4)) * 0.4)
def chest(name):
    k = KINDS[name]; u = Unit('chest_' + name, tris=3600, tex=512, vox=0.015); u.bone('base', None, 0, 0, 0); u.bone('lid', 'base', 0, 0.66, -0.5); X, D, Hb = 0.78, 0.5, 0.64
    body = [wood('#8a6038', '#3a2412', (1, 0, 0), 15, 0.72, 2, 0.009), wood('#5d3a22', '#24140a', (1, 0, 0), 16, 0.55, 5, 0.007), lacquer('#143a7c', 0.18), lacquer('#1a1210', 0.16)][k]
    met = [iron(0.42, 0.7), bronze(0.3, 0.6), gold(0.22, 0.35), gold(0.18, 0.25)][k]; hi = [metal('#8b8f96', 0.35, 0.5), metal('#e2b06a', 0.26, 0.4), metal('#ffe2a0', 0.16, 0.2), metal('#ffe2a0', 0.14, 0.2)][k]
    pl = lambda P: 0.010 * ss(0.80, 1.0, np.abs(((P[:, 1] / 0.155 + 0.02 * noise(P, 4, 2)) % 1) - 0.5) * 2) if k < 2 else 0 * P[:, 0]
    # A body wider at the top than at the foot, hollow, never quite square.
    lean = lambda P: np.stack([P[:, 0] / (1 - 0.07 * (1 - P[:, 1] / Hb)), P[:, 1], P[:, 2] / (1 - 0.07 * (1 - P[:, 1] / Hb))], 1)
    raw = box((0, Hb / 2 + 0.03, 0), (X, Hb / 2 - 0.03, D), 0.05); base = Shape(lambda P: raw(lean(P)) * 0.95 + pl(P), raw.lo, raw.hi).warp(0.012 if k == 0 else 0.004, 3, 4); hole = box((0, 0.62, 0), (X - 0.085, 0.46, D - 0.085), 0.03)
    u.add(base, 'base', body, k=0); u.add(hole, 'base', body, op='c', k=0.01)
    heap = ell((0, 0.40, 0), (X - 0.06, 0.2, D - 0.06)).disp(lambda P: 0.03 * noise(P, 9, 3) + 0.02 * noise(P, 19, 4), 0.05).keep(box((0, 0.4, 0), (X - 0.08, 0.3, D - 0.08), 0.02), 0.01)
    u.add(heap, 'base', blend(gold(0.2, 0.1), glow('#ffcf6a', 1.0), lambda P, N: 0.35 + 0.5 * ss(-0.2, 0.4, noise(P, 12, 6))), g='heap', k=0)
    def barrel(P): y = P[:, 1] - Hb - 0.02; r = np.hypot(P[:, 2] / D, np.maximum(y, 0) / 0.43); return np.maximum(np.maximum((r - 1) * 0.40, np.abs(P[:, 0]) - X), -y)
    lid = Shape(barrel, V(-X, Hb, -D), V(X, Hb + 0.47, D)); a_ = lambda P: np.arctan2((P[:, 1] - Hb) / 0.43, P[:, 2] / D); lp = lambda P: 0.009 * ss(0.84, 1.0, np.abs(((a_(P) / 0.449) % 1) - 0.5) * 2) if k < 2 else 0 * P[:, 0]
    top = Shape(lambda P: lid(P) + lp(P), lid.lo, lid.hi).warp(0.01 if k == 0 else 0.003, 3, 7); inn = Shape(lambda P: np.maximum(np.maximum((np.hypot(P[:, 2] / (D - 0.08), np.maximum(P[:, 1] - Hb - 0.02, 0) / 0.35) - 1) * 0.33, np.abs(P[:, 0]) - X + 0.08), 0 * P[:, 0] - 9), V(-X, Hb - 0.05, -D), V(X, Hb + 0.4, D))
    u.add(top, 'lid', body, g='lid', k=0); u.add(inn, 'lid', body, g='lid', op='c', k=0.01)
    # Straps over everything, corner guards, studs, a rim, handles, feet, the lock.
    for x in (-0.44, 0.44):
        s = Shape(lambda P, x=x: np.abs(P[:, 0] - x - 0.012 * np.sin(P[:, 1] * 5 + x)) - 0.068, V(x - 0.09, -1, -1), V(x + 0.09, 2, 1)); u.add(base.grow(0.026).keep(s, 0.012), 'base', met, k=0.0); u.add(top.grow(0.026).keep(s, 0.012), 'lid', met, g='lid', k=0.0)
        for y in (0.17, 0.42): u.add(ell((x, y, D * (0.955 + 0.06 * y) + 0.022), (0.034, 0.034, 0.022)), 'base', hi, k=0.0)
        for t in (25, 62, 100, 140): a = np.radians(t); u.add(ell((x, Hb + 0.02 + np.sin(a) * 0.455, np.cos(a) * (D + 0.03)), 0.03), 'lid', hi, g='lid', k=0.0)
    for x in (-1, 1):
        s = Shape(lambda P, x=x: 0.70 - P[:, 0] * x, V(0.69 if x > 0 else -0.9, -1, -1), V(0.9 if x > 0 else -0.69, 2, 1)); u.add(base.grow(0.024).keep(s, 0.012).keep(Shape(lambda P: np.minimum(0.30 - np.abs(P[:, 2]), 9) * 1.0 if k < 2 else np.minimum(0.34 - np.abs(P[:, 2]), 9), V(-2, -1, -2), V(2, 2, 2)), 0.02), 'base', met, k=0.0); u.add(top.grow(0.024).keep(s, 0.012), 'lid', met, g='lid', k=0.0)
        u.add(tube([(x * 0.76, 0.46, 0.17, 0.026), (x * 0.86, 0.40, 0.13, 0.03), (x * 0.88, 0.37, 0, 0.034), (x * 0.86, 0.40, -0.13, 0.03), (x * 0.76, 0.46, -0.17, 0.026)], 5), 'base', met, k=0.01)
    rim = Shape(lambda P: np.maximum(np.abs(P[:, 1] - Hb + 0.045) - 0.04, base.grow(0.03)(P)), V(-0.85, Hb - 0.1, -0.6), V(0.85, Hb + 0.01, 0.6)); u.add(rim.cut(hole, 0.005), 'base', met, k=0.0); rl = Shape(lambda P: np.maximum(np.abs(P[:, 1] - Hb - 0.055) - 0.035, top.grow(0.03)(P)), V(-0.85, Hb, -0.6), V(0.85, Hb + 0.1, 0.6)); u.add(rl.cut(inn, 0.005), 'lid', met, g='lid', k=0.0)
    for x in (-0.62, 0.62):
        for z in (-0.36, 0.38): u.add(ell((x, 0.05, z), (0.12, 0.085, 0.11)).cut(half((0, 0.004, 0), (0, 1, 0)), 0.01), 'base', met, k=0.02)
    R = [0.0, 0.0, 0.0, 0.0][k]; pts = [(-0.13, 0.13), (0.13, 0.13), (0.14, -0.04), (0, -0.19), (-0.14, -0.04)] if k != 0 else [(-0.12, 0.12), (0.13, 0.11), (0.12, -0.13), (-0.12, -0.12)]
    u.add(ext((0, 0.45, 0.515), pts, 0.035, None, 0.012), 'base', hi, k=0.0); u.add(cyl((0, 0.47, 0.5), (0, 0.47, 0.6), 0.032, 0.004).join(box((0, 0.42, 0.55), (0.014, 0.05, 0.05), 0.003), 0.004), 'base', plain('#0c0907', 0.8), op='u', k=0.0); u.add(ext((0, 0.70, 0.535), [(-0.075, 0.12), (0.075, 0.12), (0.06, -0.10), (-0.06, -0.10)], 0.03, None, 0.012), 'lid', hi, g='lid', k=0.0)
    if k >= 1:  # a jewel or a boss on the lid's front
        gem = glow('#ffb84a', 0.25) if k == 1 else blend(glass('#1f6cf0', 0.05), glow('#4b9bff', 0.6), lambda P, N: 0.45 + 0 * P[:, 0])
        c = V(0, Hb + 0.30, 0.375); u.add(ell(c, (0.15, 0.12, 0.05), rx(-42)), 'lid', met, g='lid', k=0.01); u.add(ell(c + V(0, 0.03, 0.035), (0.095, 0.075, 0.06), rx(-42)), 'lid', gem if k > 1 else hi, g='lid', k=0.0)
    if k == 3:  # a real crown sits on the lid
        cy = Hb + 0.44; ring_ = Shape(lambda P: np.maximum(np.abs(np.hypot(P[:, 0], P[:, 2]) - 0.25 - 0.10 * (P[:, 1] - cy)) - 0.024, np.abs(P[:, 1] - cy - 0.055) - 0.07), V(-0.33, cy - 0.03, -0.33), V(0.33, cy + 0.14, 0.33)); u.add(ring_, 'lid', gold(0.16, 0.2), g='crown', k=0.0); u.add(tor((0, cy, 0), 0.256, 0.034), 'lid', hi, g='crown', k=0.01); u.add(ell((0, cy + 0.02, 0), (0.235, 0.17, 0.235)), 'lid', cloth('#1c4fb4', 30), g='crown', k=0.0)
        for i in range(8): a = i * np.pi / 4 + np.pi / 8 * 0; p = V(np.sin(a) * 0.27, 0, np.cos(a) * 0.27); t = 0.30 if i % 2 == 0 else 0.21; u.add(cone(p + V(0, cy + 0.10, 0), p * 1.14 + V(0, cy + t - 0.03, 0), 0.05, 0.014), 'lid', gold(0.16, 0.2), g='crown', k=0.03); u.add(ell(p * 1.16 + V(0, cy + t, 0), 0.036 if i % 2 == 0 else 0.026), 'lid', hi, g='crown', k=0.0); u.add(ell(p * 1.02 + V(0, cy + 0.04, 0), (0.032, 0.026, 0.032)), 'lid', glow('#3f8cff' if i % 2 else '#ff4a3a', 0.35), g='crown', k=0.0)
    return u
if __name__ == '__main__':
    for n in sys.argv[1].split(','): make(chest(n), quick='quick' in sys.argv)
