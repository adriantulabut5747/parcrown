# Things that stand around the arenas: python3 props.py name -> work/props/name.npz (same format as the towers)
import sys, os; sys.path.insert(0, __file__.rsplit('/', 1)[0])
from forts import *; import forts
RK = ('#4d473e', '#7d7466', '#a89d8a')
def crag(c, r, sd, sq=(1, 0.8, 0.9), n=8, layer=0.0):  # an angular block of living rock
    rs = np.random.RandomState(sd); c = V(*c); sq = V(*sq); D = nrm(rs.normal(size=(n, 3)) * V(1, 0.8, 1)); K = rs.uniform(0.45, 0.95, n) * r
    def f(P):
        q = (P - c) / sq; d = (q @ D.T - K).max(1); d = np.maximum(d, np.linalg.norm(q, axis=1) - r * 1.2); return (d + 0.03 * r * noise(P, 3.2 / r, sd) + 0.03 * r * ridge(P, 7 / r, 3, sd + 1) + (layer * np.abs((P[:, 1] / (0.3 * r) + 0.3 * noise(P, 1.2, sd)) % 1 - 0.5) if layer else 0)) * sq.min() * 0.85
    return Shape(f, c - sq * r * 1.25, c + sq * r * 1.25)
def rockm(pal=RK, mossy=0.7, sd=0, snow=None, mc=('#5f7c42', '#93a96c', '#2a3d1e')):
    dk, md, lt = map(hexc, pal); mm = mossm(*mc, f=15, seed=sd)
    def g(P, N, s):
        a = fbm(P, 1.7, 4, sd); b = ridge(P, 4.5, 4, sd + 2); f = noise(P, 34, sd + 3); a_, b_, _ = cells(P * V(1, 1.4, 1), 1.9, sd + 4); ck = ss(0.05, 0.0, b_ - a_); col = mix(dk * 1.1, md, m1(ss(-0.4, 0.3, a))); col = mix(col, lt, m1(np.clip(b, 0, 1) * 0.55 * ss(-0.2, 0.5, a + 0.3 * N[:, 1]))); col = col * (1 + 0.12 * m1(f)); col = mix(col, dk * 0.35, m1(ck * 0.8)); lich = ss(0.32, 0.5, fbm(P, 3.1, 3, sd + 8)) * 0.35; col = mix(col, hexc('#a9a888'), m1(lich))
        w = np.clip(ss(0.45, 0.85, N[:, 1] + 0.45 * fbm(P, 2.6, 3, sd + 6)) * mossy * 1.5, 0, 1); mo = mm(P, N, s); 
        if snow: mo.col = mo.col * 0 + hexc(snow)
        col = mix(col, mo.col, m1(w)); return Mat(len(P), col, mix(0.012 * f * 0.4 + 0.02 * b - 0.035 * ck, mo.h * 1.2 + 0.015, w), 0.9)
    return g
def one(name, vox): u = Unit(name, vox=vox); u.bone('b', None, 0, 0, 0); return u
def tb(pts, r, n=6, k=0.02): r = r if np.ndim(r) else [r] * len(pts); return tube([(*p, q) for p, q in zip(pts, r)], n, k)
def rock(i):
    u = one(f'rock{i}', 0.03); m = rockm(sd=i * 3); rs = np.random.RandomState(i + 40)
    k = [(1.0, 1), (0.8, 3), (0.62, 4), (0.95, 2), (0.45, 5)][i % 5]
    for j in range(k[1]): a = rs.uniform(0, 6.28); q = 0 if j == 0 else k[0] * rs.uniform(0.6, 1.1); r = k[0] * (1 if j == 0 else rs.uniform(0.35, 0.7)); u.add(crag((np.sin(a) * q, r * 0.35, np.cos(a) * q), r, i * 11 + j, (rs.uniform(0.8, 1.2), rs.uniform(0.6, 1.0), rs.uniform(0.8, 1.2)), layer=0.03), 'b', m, k=0.02)
    return u
def kerb(i):  # two tiles of old low wall, some of it gone
    u = one(f'kerb{i}', 0.024); rs = np.random.RandomState(i + 7); x = -1.0; m = [blocks('box', bh=9, bw=9, sd=30 + j, pal=(DARK, ('#7d7363', '#8f8472', '#6d6456')[j], '#b8ab95'), rel=0.02) for j in range(3)]
    while x < 1.0:
        w = rs.uniform(0.28, 0.52); h = rs.uniform(0.14, 0.24); gone = rs.uniform() < (0.12 + 0.12 * i)
        if not gone:
            s = box((x + w / 2, h * 0.7, rs.uniform(-0.05, 0.05)), (w / 2 - 0.012, h, rs.uniform(0.17, 0.23)), 0.035, ry(rs.uniform(-7, 7)) @ rz(rs.uniform(-5, 5)))
            if rs.uniform() < 0.5: d = nrm(V(rs.choice([-1, 1]), 1.1, rs.uniform(-0.6, 0.6))); s = s.cut(half(V(x + w / 2, h * 0.7, 0) + d * h * 0.95, -d), 0.02)
            u.add(s.disp(lambda P: 0.014 * noise(P, 8, i) + 0.02 * ridge(P, 5, 3, i), 0.03), 'b', m[rs.randint(3)], k=0.004)
        elif rs.uniform() < 0.7: u.add(crag((x + w / 2, 0.06, rs.uniform(-0.3, 0.3)), 0.16, i * 7 + int(x * 10) + 30, layer=0), 'b', m[0], k=0)
        x += w
    return u
def bridgeL():  # split logs over two great roots, rope rail, one plank patched
    u = one('bridgeL', 0.024); rs = np.random.RandomState(3); L = 1.62
    for s, r in ((1, 0.2), (-1, 0.23)): u.add(tb([(s * 1.30, -0.35, -2.1), (s * 1.36, -0.02, -1.3), (s * 1.30, 0.0, -0.3), (s * 1.38, 0.02, 0.6), (s * 1.27, -0.06, 1.4), (s * 1.42, -0.42, 2.2)], [r, r * 1.05, r * 0.85, r * 0.9, r, r * 0.8]).disp(lambda P: 0.03 * ridge(P * V(3, 3, 0.8), 2.2, 3, 5), 0.04), 'b', wood('#6b5238', '#2a1c10', (0, 0, 1), 9, 0.85, 3, 0.02), k=0.02)
    z = -L; j = 0
    while z < L:
        w = rs.uniform(0.2, 0.31); hx = rs.uniform(1.3, 1.48); c = ('#8d6d49', '#7b5c3b', '#9a7a55', '#6f5133')[rs.randint(4)]; off = rs.uniform(-0.06, 0.06)
        u.add(box((off, 0.02 + rs.uniform(-0.012, 0.012), z + w / 2), (hx, 0.055, w / 2 - 0.012), 0.022, ry(rs.uniform(-1.6, 1.6)) @ rz(rs.uniform(-0.6, 0.6))).disp(lambda P: 0.012 * ridge(P * V(0.7, 3, 6), 2, 3, j), 0.03), 'b', wood(c, '#33210f', (1, 0, 0), 12, 0.85, j, 0.008), k=0.0)
        for s in (1, -1): u.add(ell((s * 1.18, 0.085, z + w / 2), 0.022), 'b', iron(0.5), g='body', k=0)
        z += w; j += 1
    u.group('rope', vox=0.02)
    for s in (1, -1):
        P0 = [(s * 1.46, -1.62), (s * 1.44, -0.1), (s * 1.46, 1.62)]
        for x, zz in P0: u.add(cone((x, -0.3, zz), (x + s * 0.03, 0.52, zz), 0.085, 0.07).disp(lambda P: 0.012 * noise(P * V(1, 0.3, 1), 14, 2), 0.02), 'b', wood('#6b4c2e', '#28190c', (0, 1, 0), 12), k=0.01); u.add(tor((x, 0.38, zz), 0.085, 0.026), 'b', cloth('#c9b287', 60, rel=0.004), g='rope', k=0)
        for a, b in ((0, 1), (1, 2)): A, B = P0[a], P0[b]; u.add(tb([(A[0], 0.4, A[1]), ((A[0] + B[0]) / 2, 0.24, (A[1] + B[1]) / 2), (B[0], 0.4, B[1])], 0.026, 8), 'b', cloth('#c9b287', 60, rel=0.006), g='rope', k=0)
    ivyrun(u, [((1.4, 0.05, -1.4), 0.5), ((-1.45, 0.05, 1.2), 0.55), ((-1.4, 0.1, -0.7), 0.3)], 4); return u
def ivyrun(u, spots, sd=0, cols=('#4f7a35', '#6b9443', '#3b6230')):
    rs = np.random.RandomState(sd); u.group('leaf', vox=0.016); lm = [feather(c, '#1d3516', '#a9c76b', (0, 1, 0), 22, 0.003, i, 0.6) for i, c in enumerate(cols)]
    for c, R in spots:
        for i in range(int(44 * R)): p = V(*c) + V(rs.normal() * R * 0.4, abs(rs.normal()) * 0.09, rs.normal() * R * 0.55); s = rs.uniform(0.05, 0.09); u.add(ell(p, (s, 0.017, s * 1.25), aim(V(0, 1, 0.2) + rs.normal(size=3) * 0.4)), 'b', lm[i % len(lm)], g='leaf', k=0)
def bridgeR():  # an old stone arch with low walls, one side bitten away
    u = one('bridgeR', 0.024); m = blocks('box', bh=0.24, bw=0.42, sd=51, pal=(DARK, '#80766a', '#b3a793')); d = blocks('box', bh=0.3, bw=0.38, sd=52, pal=(DARK, '#8d826f', '#beb199'), mos=0.3); lt = blocks('box', bh=9, bw=0.5, sd=53, pal=(DARK, '#978b78', '#c9bda6'))
    top = lambda P: 0.05 + 0.05 * np.cos(np.clip(P[:, 2] / 1.7, -1, 1) * 1.57)
    body = Shape(lambda P: np.maximum(np.maximum(np.abs(P[:, 0]) - 1.42, np.abs(P[:, 2]) - 1.75), np.maximum(P[:, 1] - top(P), -0.8 - P[:, 1])), V(-1.42, -0.8, -1.75), V(1.42, 0.14, 1.75)).cut(cyl((-3, -0.95, 0), (3, -0.95, 0), 0.86, 0.01), 0.02); u.add(body, 'b', d, k=0)
    for s in (1, -1):
        w = Shape(lambda P, s=s: np.maximum(np.maximum(np.abs(P[:, 0] - s * 1.5) - 0.13, np.abs(P[:, 2]) - 1.85), np.maximum(P[:, 1] - 0.27 - 0.09 * np.cos(np.clip(P[:, 2] / 1.9, -1, 1) * 1.57) - 0.02 * noise(P, 3, 4), -0.6 - P[:, 1])), V(s * 1.5 - 0.14, -0.6, -1.86), V(s * 1.5 + 0.14, 0.42, 1.86)).cut(cyl((-3, -0.95, 0), (3, -0.95, 0), 0.9, 0.01), 0.02)
        if s == 1: w = w.cut(crag((1.5, 0.42, 0.75), 0.42, 5, n=9), 0.02)
        u.add(w, 'b', m, k=0.01)
        for z in (-1.8, 1.8): u.add(box((s * 1.5, 0.2, z), (0.19, 0.36, 0.19), 0.04), 'b', lt, k=0.01); u.add(box((s * 1.5, 0.58, z), (0.23, 0.045, 0.23), 0.03), 'b', lt, k=0.01); u.add(ell((s * 1.5, 0.7, z), (0.12, 0.13, 0.12)), 'b', au() if s * z > 0 else lt, k=0.01)
    ivyrun(u, [((1.5, 0.34, -1.0), 0.45), ((-1.5, 0.38, 0.6), 0.6), ((-1.55, 0.1, 1.7), 0.3)], 9); return u
def statue(kind, stonec=('#7c7466', '#aaa08d', '#3b362f'), sc=1.0, mossy=1.0):  # one of the creatures, cut from old stone, on a plinth
    import beasts; src = getattr(beasts, kind)(); st = rockm(('#48423a', '#857b6b', '#b4a994'), 0.36 * mossy, 5); v0, v1 = [], []
    for g in src.groups:
        if src.groups[g]['parts']: lo, hi = src.bounds(g); v0.append(lo); v1.append(hi)
    lo, hi = np.min(v0, 0), np.max(v1, 0); H = hi[1] - lo[1]; k = {'fox': 1.75, 'goat': 1.9, 'parrot': 1.7, 'snapper': 1.35}[kind] * sc / H; k0 = k * H; c = (lo + hi) / 2; u = one('statue_' + kind, 0.018); y0 = 0.62 * sc
    def f(P): q = (P - V(0, y0, 0)) / k + V(c[0], lo[1], c[2]); d = np.min([src.dist(g, q) for g in src.groups if src.groups[g]['parts']], 0); return np.minimum(d, 1) * k + 0.006 * noise(P, 16, 3) + 0.012 * ridge(P, 4, 3, 4)
    u.add(Shape(f, V(*((lo - c) * k)) * V(1, 0, 1) + V(0, y0, 0) - 0.02, (hi - c) * k * V(1, 0, 1) + V(0, y0 + k0, 0) + 0.02), 'b', st, k=0); w = np.clip((hi - lo)[0] * k * 0.4 + 0.08, 0.4, 0.95); d_ = np.clip((hi - lo)[2] * k * 0.42 + 0.08, 0.4, 1.0); m = blocks('box', bh=0.3, bw=0.5, sd=61, pal=(DARK, '#81776a', '#b0a591'))
    u.add(box((0, 0.12, 0), (w + 0.16, 0.14, d_ + 0.16), 0.03), 'b', m, k=0.0); u.add(box((0, 0.36, 0), (w, 0.2, d_), 0.02), 'b', m, k=0.0); u.add(box((0, y0 - 0.04, 0), (w + 0.09, 0.06, d_ + 0.09), 0.03).disp(lambda P: 0.012 * noise(P, 6, 1), 0.02), 'b', m, k=0.0); u.add(ell((0, 0.36, d_), (0.13, 0.13, 0.035)), 'b', au(), g='body', k=0.004)
    ivyrun(u, [((w * 0.8, 0.25, d_ * 0.6), 0.3), ((-w * 0.7, 0.6, d_ * 0.4), 0.25)], 5); return u
def tree(i):  # buttress roots, twisted trunk, a crown of limbs (leaves are laid on later)
    u = one(f'tree{i}', 0.045); rs = np.random.RandomState(60 + i); H = (4.6, 5.4, 4.0)[i]; R = (0.42, 0.5, 0.36)[i]; bark = lambda P: 0.05 * ridge(P * V(2.6, 0.5, 2.6), 1.5, 4, i) + 0.02 * noise(P * V(1, 0.4, 1), 9, i); m = wood(('#6b5a45', '#5c4a38', '#7a6850')[i], '#241a10', (0, 1, 0), 7, 0.92, i, 0.03); mm = blend(m, mossm(seed=i), lambda P, N: ss(0.1, 0.75, N[:, 1] * 0.6 + 0.6 * fbm(P, 1.4, 3, 7) + 0.35 * ss(1.8, 0.0, P[:, 1])))
    lean = V(rs.uniform(-0.5, 0.5), 0, rs.uniform(-0.4, 0.4)); pts = [(0, 0, 0), lean * 0.15 + V(0.1, H * 0.3, 0), lean * 0.5 + V(-0.08, H * 0.6, 0.06), lean + V(0, H, 0)]; u.add(tb(pts, [R * 1.25, R * 0.86, R * 0.72, R * 0.42]).disp(bark, 0.07), 'b', mm, k=0.1); tips = []
    for j in range(7): a = j * 0.9 + rs.uniform(-0.2, 0.2); L = R * rs.uniform(3.0, 4.6); d = V(np.sin(a), 0, np.cos(a)); b = nrm(np.cross(d, V(0, 1, 0))) * rs.uniform(-0.5, 0.5); u.add(tb([d * R * 0.5 + V(0, H * 0.24, 0), d * R * 1.35 + V(0, 0.42, 0), d * L * 0.6 + b * 0.4 + V(0, 0.12, 0), d * L + b + V(0, -0.12, 0)], [R * 0.42, R * 0.36, R * 0.28, R * 0.1]).disp(bark, 0.07), 'b', mm, k=0.14)
    for j in range(6): a = j * 1.05 + rs.uniform(-0.3, 0.3); d = V(np.sin(a), 0, np.cos(a)); L = rs.uniform(1.3, 2.1); y = H * rs.uniform(0.72, 0.95); p1 = lean * (y / H) + V(0, y, 0); p3 = p1 + d * L + V(0, rs.uniform(0.5, 1.1), 0); u.add(tb([p1, p1 + d * L * 0.5 + V(0, 0.15, 0), p3], [R * 0.36, R * 0.24, R * 0.1]).disp(bark, 0.07), 'b', mm, k=0.1); tips.append(p3)
    tips.append(lean + V(0, H + 0.6, 0)); u.tips = np.array(tips); return u
def cliff(i):  # layered wall of rock, 9 wide
    u = one(f'cliff{i}', 0.05); rs = np.random.RandomState(80 + i); H = (3.4, 4.2)[i]
    def f(P):
        lay = P[:, 1] + 0.35 * noise(P * V(1, 0.4, 1), 0.7, i); st = np.floor(lay / 0.62); u_ = lay / 0.62 - st; r = np.sin(st * 12.9 + i) * 43758.5; r = r - np.floor(r); dep = 0.5 * r + 0.75 * fbm(P * V(1, 0.3, 1), 0.42, 4, i + 3) - 0.14 * P[:, 1] + 0.12 * ss(0.75, 1.0, u_) - 0.1 * ss(0.2, 0, u_); a, b, _ = cells(P * V(1, 0.45, 1), 0.85, i + 5); dep = dep - 0.32 * ss(0.14, 0.0, b - a) + 0.12 * ridge(P, 1.4, 4, i + 9)
        return np.maximum(P[:, 2] - dep, P[:, 1] - H - 0.35 * fbm(P * V(1, 0, 1), 0.6, 3, i)) * 0.6
    u.add(Shape(f, V(-4.6, -0.4, -2.2), V(4.6, H + 0.5, 1.8)), 'b', rockm(sd=i + 20, mossy=0.9), k=0); return u
def arch():  # what is left of a gate: two piers, half a span, a crown stone with a small gilt crown
    u = one('arch', 0.03); m = blocks('box', bh=0.34, bw=0.5, sd=71); lt = blocks('round', bh=0.4, bw=0.36, sd=72, R=1.5, pal=(DARK, '#8f8472', '#c0b39c'))
    for s, h in ((1, 2.6), (-1, 2.6)): u.add(box((s * 1.75, h / 2, 0), (0.42, h / 2, 0.42), 0.04).disp(lambda P: 0.02 * ridge(P, 3, 3, 1), 0.03), 'b', m, k=0.01); u.add(box((s * 1.75, 0.18, 0), (0.55, 0.2, 0.55), 0.04), 'b', m, k=0.01); u.add(box((s * 1.75, h + 0.02, 0), (0.52, 0.1, 0.52), 0.03), 'b', lt, k=0.01)
    ring = Shape(lambda P: np.maximum(np.abs(np.hypot(P[:, 0], P[:, 1] - 2.7) - 1.62) - 0.3, np.maximum(np.abs(P[:, 2]) - 0.34, 2.7 - P[:, 1])), V(-2, 2.7, -0.35), V(2, 4.7, 0.35)).cut(crag((0.95, 4.2, 0), 0.75, 4, n=9), 0.02); u.add(ring, 'b', blend(lt, lt, lambda P, N: 0 * P[:, 0]), k=0.01); u.add(ext((-0.05, 4.44, 0.03), [(-0.17, -0.38), (0.17, -0.38), (0.29, 0.36), (-0.27, 0.41)], 0.41, None, 0.03).cut(crag((0.24, 4.86, 0.3), 0.17, 9), 0.02).disp(lambda P: 0.018 * noise(P, 4, 6) + 0.012 * ridge(P, 7, 3, 2), 0.03), 'b', rockm(RK, 0.35, 77), k=0.004)
    u.add(ext((-0.05, 4.43, 0.45), [(-0.13, -0.1), (0.13, -0.1), (0.16, 0.12), (0.07, 0.02), (0, 0.16), (-0.07, 0.02), (-0.16, 0.12)], 0.035, None, 0.012), 'b', au(), k=0.002)  # a small gilt crown, worn
    ivyrun(u, [((-1.6, 2.9, 0.2), 0.8), ((1.8, 2.7, 0.2), 0.6), ((-1.8, 1.0, 0.45), 0.5)], 6); return u
def stairs(pal=(RK, ('#544c40', '#8a7f6d', '#b9ad96'), ('#453f36', '#6f675a', '#978c79')), mossy=0.2, sd=90):  # six worn steps: slabs of every width, some sunk, some chipped, one slipped
    u = one('stairs', 0.02); rs = np.random.RandomState(sd); m = [rockm(p, mossy, sd + 11 * j) for j, p in enumerate(pal)]
    for k in range(6):
        x = -1.62 + rs.uniform(-0.12, 0.06); end = 1.55 + rs.uniform(-0.05, 0.16); top = 0.2 * (k + 1)
        while x < end:
            w = min(rs.uniform(0.42, 1.05), end - x + 0.1); 
            if end - x - w < 0.25: w = end - x
            c = V(x + w / 2, top - 0.14 + rs.uniform(-0.028, 0.016), -0.42 * k - 0.24 + rs.uniform(-0.035, 0.03)); b = V(w / 2 - 0.013, 0.14, 0.27)
            q = box(c, b, 0.03, ry(rs.uniform(-2.2, 2.2)) @ rz(rs.uniform(-1.6, 1.6)) @ rx(rs.uniform(-1, 2.5)))
            for _ in range(rs.randint(1, 4)): sx = rs.choice([-1, 1]); d = nrm(V(sx * rs.uniform(0.3, 1.2), rs.uniform(0.5, 1.1), rs.uniform(0.5, 1.2))); q = q.cut(half(c + b * V(sx, 1, 1) * rs.uniform(0.86, 0.97) , -d), 0.02)
            u.add(q.disp(lambda P, a=rs.randint(99): 0.016 * noise(P, 4.5, a) + 0.014 * ridge(P, 8, 3, a), 0.03), 'b', m[rs.randint(len(m))], k=0.003); x += w
    for i in range(9): u.add(crag((rs.choice([-1, 1]) * rs.uniform(1.45, 1.95), 0.03 + 0.2 * i / 1.7, -0.25 * i + rs.uniform(-0.1, 0.1)), rs.uniform(0.1, 0.2), sd + 40 + i), 'b', m[i % 3], k=0)
    return u
def stairsg(): return stairs((('#33363a', '#6f7478', '#a5a9a8'), ('#3a3833', '#7f7a70', '#b3ab9a'), ('#2f3338', '#5d646c', '#949ca3')), 0.12, 190)
def shroom():
    u = one('shroom', 0.014)
    for x, z, h, r in ((0, 0, 0.36, 0.2), (0.2, 0.1, 0.2, 0.13), (-0.12, 0.17, 0.14, 0.1)): u.add(cone((x, 0, z), (x + 0.02, h, z), 0.05, 0.035), 'b', plain('#e6dcc0', 0.7), k=0); u.add(ell((x + 0.02, h, z), (r, r * 0.62, r)).cut(half((0, h - 0.01, 0), (0, 1, 0)), 0.02), 'b', blend(plain('#96603c', 0.5), plain('#f3e6c8', 0.6), lambda P, N: ss(0.36, 0.44, noise(P, 13, 3)) * ss(0.3, 0.6, N[:, 1])), k=0)
    return u
NAMES = dict(stairs=stairs, stairsg=stairsg, bridgeL=bridgeL, bridgeR=bridgeR, arch=arch, shroom=shroom, **{f'rock{i}': (lambda i=i: rock(i)) for i in range(5)}, **{f'kerb{i}': (lambda i=i: kerb(i)) for i in range(4)}, **{f'tree{i}': (lambda i=i: tree(i)) for i in range(3)}, **{f'cliff{i}': (lambda i=i: cliff(i)) for i in range(2)}, **{'statue_' + k: (lambda k=k: statue(k)) for k in ('fox', 'goat', 'parrot', 'snapper')})
if __name__ == '__main__':
    os.makedirs('work/props', exist_ok=True); n = sys.argv[1]; t = time.time(); u = NAMES[n](); d = solid(u, float(sys.argv[2]) if len(sys.argv) > 2 else 1.0)
    if hasattr(u, 'tips'): d['tips'] = u.tips
    np.savez(f'work/props/{n}.npz', **d); print(n, d['v'].shape, round(time.time() - t, 1), 's')
