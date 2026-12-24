# The four chests. The lid turns about its back edge; what is inside glows.
import sys; sys.path.insert(0, __file__.rsplit('/', 1)[0])
from sdf import *; from mats import *; from build import make
KINDS = dict(oak=0, bronze=1, gold=2, crown=3)

# Scrollwork drawn once as a picture and laid over the panels: two vines that grow out from the middle, each a little different.
def scrolls(seed=3, W=768, H=480):
    from PIL import Image, ImageDraw
    im = Image.new('L', (W * 2, H * 2), 0); d = ImageDraw.Draw(im); rs = np.random.RandomState(seed); k = 2.0
    def line(pts, w0, w1):
        n = len(pts)
        for i, (x, y) in enumerate(pts): w = (w0 + (w1 - w0) * i / n) * k; d.ellipse([x * k - w, y * k - w, x * k + w, y * k + w], fill=255)
    def leaf(x, y, a, L, B):
        t = np.linspace(0, 1, 15); up = np.stack([t * L, np.sin(t * np.pi) ** 0.8 * B * (1 - 0.35 * t)], 1); q = np.concatenate([up, up[::-1] * [1, -0.45]]); c_, s_ = np.cos(a), np.sin(a); q = np.stack([x + q[:, 0] * c_ - q[:, 1] * s_, y + q[:, 0] * s_ + q[:, 1] * c_], 1) * k; d.polygon([tuple(v) for v in q], fill=255)
    def curl(x, y, a, L, turn, w, depth):
        pts = []; px, py, an = x, y, a; n = 150
        for i in range(n): t = i / n; an += turn * (0.006 + 0.075 * t ** 1.7) ; st = L / n * (1 - 0.35 * t); px += np.cos(an) * st; py += np.sin(an) * st; pts.append((px, py, an))
        line([q[:2] for q in pts], w, w * 0.45); ex, ey, _ = pts[-1]; r = w * 1.7 * k; d.ellipse([ex * k - r, ey * k - r, ex * k + r, ey * k + r], fill=255)
        for t in (0.22, 0.42, 0.6): i = int(t * n + rs.randint(-6, 7)); lx, ly, la = pts[i]; leaf(lx, ly, la - np.sign(turn) * rs.uniform(0.75, 1.1), L * rs.uniform(0.13, 0.18), L * 0.045)
        if depth: i = int(rs.uniform(0.3, 0.38) * n); lx, ly, la = pts[i]; curl(lx, ly, la - np.sign(turn) * 0.5, L * rs.uniform(0.58, 0.68), -turn, w * 0.78, depth - 1)
    for sx in (0, 1):
        for sy in (0, 1): a = np.arctan2((1 if sy else -1) * 0.62, 1 if sx else -1); curl(W / 2 + (10 if sx else -10), H / 2 + (12 if sy else -12), a + rs.uniform(-0.08, 0.08), W * rs.uniform(0.44, 0.49), (1 if sx else -1) * (-1 if sy else 1) * 1.05, 5.2, 2)
    leaf(W / 2, H / 2 - 6, -np.pi / 2, 92, 26); leaf(W / 2, H / 2 + 6, np.pi / 2, 84, 24); leaf(W / 2, H / 2 - 6, -np.pi / 2 + 0.5, 60, 16); leaf(W / 2, H / 2 - 6, -np.pi / 2 - 0.5, 60, -16); leaf(W / 2, H / 2 + 6, np.pi / 2 - 0.5, 56, 15); leaf(W / 2, H / 2 + 6, np.pi / 2 + 0.5, 56, -15)
    for m, w in ((14, 3.2), (25, 1.3)): d.rounded_rectangle([m * k, m * k, (W - m) * k, (H - m) * k], 30 * k, outline=255, width=int(w * 2 * k))
    return np.asarray(im.resize((W, H), Image.LANCZOS), np.float32) / 255
SCR = {}
def filigree(u, v, seed=3):  # u, v from 0 to 1 over one panel, and on into its neighbours
    A = SCR.setdefault(seed, None); A = scrolls(seed) if A is None else A; SCR[seed] = A; H, W = A.shape; x = (u % 1) * (W - 1); y = (1 - v % 1) * (H - 1); i, j = x.astype(int), y.astype(int); i1, j1 = np.minimum(i + 1, W - 1), np.minimum(j + 1, H - 1); a, b = x - i, y - j
    return (A[j, i] * (1 - a) + A[j, i1] * a) * (1 - b) + (A[j1, i] * (1 - a) + A[j1, i1] * a) * b
def panel(P, N, Hb, D):  # where on a panel a point lies
    end = np.abs(N[:, 0]) > 0.7; up = P[:, 1] > Hb; an = np.arctan2(np.maximum(P[:, 1] - Hb, 0) / 0.43, P[:, 2] / D)
    return np.where(end, P[:, 2] / 0.72, P[:, 0] / 0.72) + 0.5, np.where(up & ~end, (an - 0.32) / 0.95, (P[:, 1] - 0.09) / 0.47)
def inlaid(under, Hb, D, amt=1.0):  # gold laid into a panel, standing a hair proud of it
    G = gold(0.2, 0.3)
    def g(P, N, s): M, B = under(P, N, s), G(P, N, s); u, v = panel(P, N, Hb, D); w = ss(0.35, 0.65, filigree(u, v)) * amt * (1 - 0.55 * ss(0.3, 0.7, fbm(P, 9, 3, 13))); M.col = mix(M.col, B.col, m1(w)); M.metal = M.metal * (1 - w) + B.metal * w; M.rough = M.rough * (1 - w) + B.rough * w; M.h = M.h + 0.004 * w; return M
    return g
def cutgem(c, lit, at):  # a cut stone: each face catches a different light
    c, lit = hexc(c), hexc(lit)
    def g(P, N, s):
        q = P - at; r = np.hypot(q[:, 0] / 0.095, (q[:, 1] - q[:, 2]) * 0.707 / 0.075); a = np.arctan2(q[:, 1] - q[:, 2], q[:, 0]); k = np.where(r < 0.42, 9, np.floor((a / 6.2832 + (0.0625 if 1 else 0)) * 8) + 10 * (r > 0.74)); f = np.abs(np.sin(k * 12.9898) * 43758.5) % 1; ed = np.minimum(np.abs(r - 0.42), np.abs(r - 0.74)); an = np.abs(((a / 6.2832 + 0.0625) * 8) % 1); ed = np.minimum(ed, np.where(r < 0.42, 9, np.minimum(an, 1 - an) * 0.7 * r)); e = ss(0.05, 0.0, ed)
        return Mat(len(P), mix(c * (0.35 + 1.0 * m1(f)), lit, m1(np.clip(e * 0.75 + 0.35 * ss(0.8, 1.0, f), 0, 1))), 0.003 * e, 0.07, 0.0, 0, 0.10 + 0.35 * f)
    return g
def quilt(c, Hb, D):  # buttoned velvet
    C = cloth(c, 0, 0.0, 0.002, 9, 0.82, 0, (0, 1, 0), 0.1); G = gold(0.18, 0.2)
    def g(P, N, s):
        M = C(P, N, s); u, v = panel(P, N, Hb, D); u = u * 5.0 + 0.04 * noise(P, 5, 3); v = v * 3.4 + 0.04 * noise(P, 5, 8); a, b = u + v, u - v; fa, fb = np.abs(a % 1 - 0.5) * 2, np.abs(b % 1 - 0.5) * 2; seam = np.maximum(fa, fb); puff = (1 - fa ** 2.6) * (1 - fb ** 2.6); r = np.hypot((a % 1 + 0.5) % 1 - 0.5, (b % 1 + 0.5) % 1 - 0.5); pin = ss(0.17, 0.13, r); sheen = np.clip(1 - np.abs(noise(P, 7, 5)) * 1.6, 0, 1)
        B = G(P, N, s); M.col = M.col * (0.5 + 0.75 * m1(puff)) * (1 + 0.28 * m1(sheen * puff)); M.h = M.h + 0.016 * puff; M.col = mix(M.col, B.col, m1(pin)); M.metal = B.metal * pin; M.rough = M.rough * (1 - pin) + 0.2 * pin; M.h = M.h + pin * 0.006; return M
    return g
def chased(under, X, Hb, D, deep=0.007):  # a worked strap: raised edges, a running row of leaves between them, dark in the hollows
    def g(P, N, s):
        M = under(P, N, s); up = P[:, 1] > Hb; al = np.where(up, Hb + np.arctan2(np.maximum(P[:, 1] - Hb, 0) / 0.43, P[:, 2] / D) * 0.46, P[:, 1]); al = np.where((~up) & (np.abs(N[:, 1]) > 0.7), P[:, 2], al)
        sd = np.abs(P[:, 0]) > 0.60; x = np.where(sd, (np.abs(P[:, 0]) - 0.74) / 0.05, (np.abs(P[:, 0]) - 0.44) / 0.068); x = np.where(np.abs(N[:, 0]) > 0.7, (np.abs(P[:, 2]) - 0.27) / 0.07, x)
        q = (al / 0.105) % 1; e = ss(0.70, 0.76, np.abs(x)) * ss(1.0, 0.93, np.abs(x)); rib = np.abs(np.abs(x) - 0.62 * np.sin(np.pi * np.clip(q, 0, 1)) ** 0.7 * (1 - 0.5 * q)); lf = ss(0.13, 0.05, rib) + ss(0.09, 0.03, np.abs(x)) * ss(0.95, 0.7, q) + ss(0.16, 0.10, np.hypot(x, (q - 0.97) * 1.6)); lf = np.clip(lf, 0, 1) * (np.abs(x) < 0.68); r = np.clip(e + lf, 0, 1); keep = (np.abs(x) < 1.02) * 1.0
        end = (np.abs(N[:, 0]) > 0.7) & up; f = ss(0.35, 0.65, filigree(P[:, 2] / 1.02 + 0.5, (P[:, 1] - Hb - 0.10) / 0.40, 5)) * ss(0.93, 0.88, np.hypot(P[:, 2] / D, (P[:, 1] - Hb) / 0.43)); ed = np.hypot(P[:, 2] / D, (P[:, 1] - Hb) / 0.43); f = np.clip(f + ss(0.90, 0.92, ed) * ss(0.99, 0.97, ed), 0, 1); r = np.where(end, f, r); keep = np.where(end, 1.0, keep)
        M.h = M.h + deep * r * keep; low = (1 - r) * keep; M.col = M.col * (1 - 0.55 * m1(low)); M.rough = np.clip(M.rough + 0.22 * low - 0.05 * r, 0.1, 1); return M
    return g
def lacquer(c, r=0.2): return blend(plain(c, r, 0.0, var=0.25), plain('#0a0807', 0.35), lambda P, N: ss(0.1, 0.6, fbm(P, 5, 3, 4)) * 0.4)
def chiselled(under):  # the marks of the tool that shaped the planks
    def g(P, N, s): M = under(P, N, s); a, b, i = cells(P * V(0.8, 2.2, 2.2), 9, 4); M.h = M.h + 0.004 * np.clip(0.5 - a, 0, 1); M.col = M.col * (0.93 + 0.14 * m1(i)); return M
    return g
def chest(name):
    k = KINDS[name]; u = Unit('chest_' + name, tris=5600 + 1200 * (k == 3), tex=1024, vox=0.0135); u.bone('base', None, 0, 0, 0); u.bone('lid', 'base', 0, 0.66, -0.5); X, D, Hb = 0.78, 0.5, 0.64
    body = [wood('#8a6038', '#3a2412', (1, 0, 0), 15, 0.72, 2, 0.009), wood('#5d3a22', '#24140a', (1, 0, 0), 16, 0.55, 5, 0.007), quilt('#1b4798', Hb, D), inlaid(lacquer('#17100e', 0.16), Hb, D)][k]; body = chiselled(body) if k < 2 else body
    met = [iron(0.42, 0.7), bronze(0.3, 0.6), gold(0.22, 0.35), gold(0.18, 0.25)][k]; flat = met; met = chased(met, X, Hb, D) if k else met; hi = [metal('#8b8f96', 0.35, 0.5), metal('#e2b06a', 0.26, 0.4), metal('#ffe2a0', 0.16, 0.2), metal('#ffe2a0', 0.14, 0.2)][k]
    pl = lambda P: 0.010 * ss(0.80, 1.0, np.abs(((P[:, 1] / 0.155 + 0.02 * noise(P, 4, 2)) % 1) - 0.5) * 2) if k < 2 else 0 * P[:, 0]
    # A body wider at the top than at the foot, hollow, never quite square.
    lean = lambda P: np.stack([P[:, 0] / (1 - 0.07 * (1 - P[:, 1] / Hb)), P[:, 1], P[:, 2] / (1 - 0.07 * (1 - P[:, 1] / Hb))], 1)
    raw = box((0, Hb / 2 + 0.03, 0), (X, Hb / 2 - 0.03, D), 0.05); base = Shape(lambda P: raw(lean(P)) * 0.95 + pl(P), raw.lo, raw.hi).warp(0.012 if k == 0 else 0.004, 3, 4); hole = box((0, 0.62, 0), (X - 0.085, 0.46, D - 0.085), 0.03)
    u.add(base, 'base', body, k=0); u.add(hole, 'base', body, op='c', k=0.01)
    # What is in it: a bed of gold with a few stones on it; the coins themselves are laid over it by src/gfx/coins.js.
    rs = np.random.RandomState(11 + k); hp = lambda x, z: 0.47 + 0.085 * (1 - (x / 0.7) ** 2) * (1 - (z / 0.42) ** 2) + 0.03 * np.sin(x * 9 + k) * np.cos(z * 11)
    u.add(ell((0, 0.36, 0), (X - 0.04, 0.17, D - 0.04)).disp(lambda P: 0.02 * noise(P, 11, 3), 0.05).keep(box((0, 0.4, 0), (X - 0.08, 0.3, D - 0.08), 0.02), 0.01), 'base', gold(0.3, 0.8), g='heap', k=0)
    for i in range((0, 2, 4, 6)[k]): x, z = rs.uniform(-0.5, 0.5), rs.uniform(-0.18, 0.26); c = V(x, hp(x, z) + 0.062, z); u.add(ell(c, (0.056, 0.046, 0.052)), 'base', cutgem(*(('#1450c8', '#9fd0ff'), ('#b0142a', '#ffb0a0'), ('#0f7a4c', '#a8ffd0'))[i % 3], c), g='heap', k=0.0)
    def barrel(P): y = P[:, 1] - Hb - 0.02; r = np.hypot(P[:, 2] / D, np.maximum(y, 0) / 0.43); return np.maximum(np.maximum((r - 1) * 0.40, np.abs(P[:, 0]) - X), -y)
    lid = Shape(barrel, V(-X, Hb, -D), V(X, Hb + 0.47, D)); a_ = lambda P: np.arctan2((P[:, 1] - Hb) / 0.43, P[:, 2] / D); lp = lambda P: 0.009 * ss(0.84, 1.0, np.abs(((a_(P) / 0.449) % 1) - 0.5) * 2) if k < 2 else 0 * P[:, 0]
    top = Shape(lambda P: lid(P) + lp(P), lid.lo, lid.hi).warp(0.01 if k == 0 else 0.003, 3, 7); inn = Shape(lambda P: np.maximum(np.maximum((np.hypot(P[:, 2] / (D - 0.08), np.maximum(P[:, 1] - Hb - 0.02, 0) / 0.35) - 1) * 0.33, np.abs(P[:, 0]) - X + 0.08), 0 * P[:, 0] - 9), V(-X, Hb - 0.05, -D), V(X, Hb + 0.4, D))
    u.add(top, 'lid', body, g='lid', k=0); u.add(inn, 'lid', body, g='lid', op='c', k=0.01)
    # Straps over everything, corner guards, studs, a rim, handles, feet, the lock.
    for x in (-0.44, 0.44):
        s = Shape(lambda P, x=x: np.abs(P[:, 0] - x - 0.012 * np.sin(P[:, 1] * 5 + x)) - 0.068, V(x - 0.09, -1, -1), V(x + 0.09, 2, 1)); u.add(base.grow(0.026).keep(s, 0.012).cut(hole, 0.005), 'base', met, k=0.0); u.add(top.grow(0.026).keep(s, 0.012).cut(inn, 0.005), 'lid', met, g='lid', k=0.0)
        for y in (0.17, 0.42): u.add(ell((x, y, D * (0.955 + 0.06 * y) + 0.022), (0.034, 0.034, 0.022)), 'base', hi, k=0.0)
        for t in (25, 62, 100, 140): a = np.radians(t); u.add(ell((x, Hb + 0.02 + np.sin(a) * 0.455, np.cos(a) * (D + 0.03)), 0.03), 'lid', hi, g='lid', k=0.0)
    for x in (-1, 1):
        s = Shape(lambda P, x=x: 0.70 - P[:, 0] * x, V(0.69 if x > 0 else -0.9, -1, -1), V(0.9 if x > 0 else -0.69, 2, 1)); u.add(base.grow(0.024).keep(s, 0.012).keep(Shape(lambda P: np.minimum(0.30 - np.abs(P[:, 2]), 9) * 1.0 if k < 2 else np.minimum(0.34 - np.abs(P[:, 2]), 9), V(-2, -1, -2), V(2, 2, 2)), 0.02).cut(hole, 0.005), 'base', met, k=0.0); u.add(top.grow(0.024).keep(s, 0.012).cut(inn, 0.005), 'lid', met, g='lid', k=0.0)
        u.add(tube([(x * 0.76, 0.46, 0.17, 0.026), (x * 0.86, 0.40, 0.13, 0.03), (x * 0.88, 0.37, 0, 0.034), (x * 0.86, 0.40, -0.13, 0.03), (x * 0.76, 0.46, -0.17, 0.026)], 5), 'base', flat, k=0.01)
    rim = Shape(lambda P: np.maximum(np.abs(P[:, 1] - Hb + 0.045) - 0.04, base.grow(0.03)(P)), V(-0.85, Hb - 0.1, -0.6), V(0.85, Hb + 0.01, 0.6)); u.add(rim.cut(hole, 0.005), 'base', flat, k=0.0); rl = Shape(lambda P: np.maximum(np.abs(P[:, 1] - Hb - 0.055) - 0.035, top.grow(0.03)(P)), V(-0.85, Hb, -0.6), V(0.85, Hb + 0.1, 0.6)); u.add(rl.cut(inn, 0.005), 'lid', flat, g='lid', k=0.0)
    for x in (-0.62, 0.62):
        for z in (-0.36, 0.38): u.add(ell((x, 0.05, z), (0.12, 0.085, 0.11)).cut(half((0, 0.004, 0), (0, 1, 0)), 0.01), 'base', flat, k=0.02)
    R = [0.0, 0.0, 0.0, 0.0][k]; pts = [(-0.13, 0.13), (0.13, 0.13), (0.14, -0.04), (0, -0.19), (-0.14, -0.04)] if k != 0 else [(-0.12, 0.12), (0.13, 0.11), (0.12, -0.13), (-0.12, -0.12)]
    u.add(ext((0, 0.45, 0.515), pts, 0.035, None, 0.012), 'base', hi, k=0.0); u.add(cyl((0, 0.47, 0.5), (0, 0.47, 0.6), 0.032, 0.004).join(box((0, 0.42, 0.55), (0.014, 0.05, 0.05), 0.003), 0.004), 'base', plain('#0c0907', 0.8), op='u', k=0.0); u.add(ext((0, 0.70, 0.535), [(-0.075, 0.12), (0.075, 0.12), (0.06, -0.10), (-0.06, -0.10)], 0.03, None, 0.012), 'lid', hi, g='lid', k=0.0)
    if k >= 1:  # a jewel or a boss on the lid's front
        gem = glow('#ffb84a', 0.25) if k == 1 else cutgem('#1450c8', '#9fd0ff', V(0, Hb + 0.33, 0.41))
        c = V(0, Hb + 0.30, 0.375); u.add(ell(c, (0.15, 0.12, 0.05), rx(-42)), 'lid', flat, g='lid', k=0.01); u.add(ell(c + V(0, 0.03, 0.035), (0.095, 0.075, 0.06), rx(-42)), 'lid', gem if k > 1 else hi, g='lid', k=0.0)
    if k == 3:  # a real crown sits on the lid
        cy = Hb + 0.44; ring_ = Shape(lambda P: np.maximum(np.abs(np.hypot(P[:, 0], P[:, 2]) - 0.25 - 0.10 * (P[:, 1] - cy)) - 0.024, np.abs(P[:, 1] - cy - 0.055) - 0.07), V(-0.33, cy - 0.03, -0.33), V(0.33, cy + 0.14, 0.33)); u.add(ring_, 'lid', gold(0.16, 0.2), g='crown', k=0.0); u.add(tor((0, cy, 0), 0.256, 0.034), 'lid', hi, g='crown', k=0.01); u.add(ell((0, cy + 0.02, 0), (0.235, 0.17, 0.235)).cut(half((0, cy - 0.03, 0), (0, 1, 0)), 0.005), 'lid', cloth('#1c4fb4', 30), g='crown', k=0.0)
        for i in range(8): a = i * np.pi / 4 + np.pi / 8 * 0; p = V(np.sin(a) * 0.27, 0, np.cos(a) * 0.27); t = 0.30 if i % 2 == 0 else 0.21; u.add(cone(p + V(0, cy + 0.10, 0), p * 1.14 + V(0, cy + t - 0.03, 0), 0.05, 0.014), 'lid', gold(0.16, 0.2), g='crown', k=0.03); u.add(ell(p * 1.16 + V(0, cy + t, 0), 0.036 if i % 2 == 0 else 0.026), 'lid', hi, g='crown', k=0.0); u.add(ell(p * 1.02 + V(0, cy + 0.04, 0), (0.032, 0.026, 0.032)), 'lid', glow('#3f8cff' if i % 2 else '#ff4a3a', 0.35), g='crown', k=0.0)
    return u
if __name__ == '__main__':
    for n in sys.argv[1].split(','): make(chest(n), quick='quick' in sys.argv)
