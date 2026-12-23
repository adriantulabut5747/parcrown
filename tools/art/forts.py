# The towers, as fine meshes for the big stills: python3 forts.py king|left|right state(0 whole, 1 broken, 2 fallen) -> work/forts/*.npz
import sys, os; sys.path.insert(0, __file__.rsplit('/', 1)[0])
from sdf import *; from mats import *; from mats import moss as mossm
DARK, MID, LIT = '#3a352e', '#756b5e', '#a89d8a'

def blocks(kind='box', c=(0, 0), bh=0.27, bw=0.46, sd=0, pal=(DARK, MID, LIT), rel=0.03, fine=1.0, R=1.2, crack=0.0, mos=1.0):
    # Courses of hand cut stone: each block its own shade, tilt and chipped edge.
    dk, md, lt = map(hexc, pal)
    def h1(a, b, k): x = np.sin(a * 127.1 + b * 311.7 + k * 74.7 + sd) * 43758.5453; return (x - np.floor(x)).astype(np.float32)
    def g(P, N, s):
        x, z = P[:, 0] - c[0], P[:, 2] - c[1]; w = 0.012 * noise(P, 3, sd)
        if kind == 'round': a = np.arctan2(x, z); k = np.maximum(6, np.round(6.2832 * R / bw)); u = a / 6.2832 * k * bw
        else: u = np.where(np.abs(N[:, 0]) > np.abs(N[:, 2]), z + 0.13, x)
        y = P[:, 1] + w; row = np.floor(y / bh); ju = 0.22 * (h1(row, 3, 1) - 0.5); u2 = u / bw + 0.5 * (row % 2) + ju; col_ = np.floor(u2)
        fu, fy = u2 - col_, y / bh - row; e = np.minimum(np.minimum(fu, 1 - fu) * bw, np.minimum(fy, 1 - fy) * bh) + 0.010 * noise(P, 12, sd + 1); top = np.abs(N[:, 1]) > 0.8
        if top.any():  # flags on level ground
            q = np.stack([x, z], 1)[top]; r2 = np.floor(q[:, 1] / (bw * 0.9)); c2 = np.floor(q[:, 0] / (bw * 1.15) + 0.5 * (r2 % 2)); f1, f2 = q[:, 0] / (bw * 1.15) + 0.5 * (r2 % 2) - c2, q[:, 1] / (bw * 0.9) - r2; row = row.copy(); col_ = col_.copy(); row[top] = r2 + 50; col_[top] = c2; e[top] = np.minimum(np.minimum(f1, 1 - f1) * bw * 1.15, np.minimum(f2, 1 - f2) * bw * 0.9) + 0.01 * noise(P[top], 12, sd + 1)
        i1, i2, i3 = h1(col_, row, 1), h1(col_, row, 2), h1(col_, row, 3); j = ss(0.0, 0.028, e); rn = ridge(P, 6 * fine, 4, sd + 3); gr = noise(P, 40, sd + 4); lo = fbm(P, 2.2, 3, sd + 5); ch = ss(0.35, 0.75, fbm(P, 11, 3, sd + 6)) * ss(0.07, 0.02, e)
        col = mix(md * 0.82, md * 1.18, m1(i1)); col = mix(col, lt, m1(np.clip(i2 * 1.6 - 0.95, 0, 1) * 0.7 + 0.22 * np.clip(rn, 0, 1))); col = mix(col, dk * 1.25, m1(np.clip(i3 * 1.7 - 1.15, 0, 1))); col = col * (1 + 0.16 * m1(lo)) * (1 + 0.10 * m1(gr)); col = mix(col, lt * 1.05, m1(ch * 0.5))
        col = mix(dk * 0.42, col, m1(0.12 + 0.88 * j)); streak = np.clip(fbm(P * V(3.2, 0.35, 3.2), 2.2, 3, sd + 9), 0, 1) * (np.abs(N[:, 1]) < 0.5); col = col * (1 - 0.45 * m1(streak))
        gmo = ss(0.55, 0.0, P[:, 1] + 0.35 * fbm(P, 3, 3, sd + 2)) * 0.8 + ss(0.75, 0.95, N[:, 1] + 0.25 * fbm(P, 4, 3, sd + 7)) * 0.5 * ss(0.0, 0.35, fbm(P, 1.6, 2, sd + 11)); gmo = gmo * mos; mo = mossm('#5f7c42', '#93a96c', '#2a3d1e', f=16, seed=sd)(P, N, s); col = mix(col, mo.col * 0.85, m1(np.clip(gmo, 0, 1)))
        h = rel * (j - 1) + rel * 0.55 * (i1 - 0.5) * j + 0.010 * rn * j + 0.0025 * gr - 0.02 * ch + 0.02 * np.clip(gmo, 0, 1) * np.clip(mo.h / 0.016, 0, 1)
        if crack: a_, b_, _ = cells(P + 0.08 * np.stack([noise(P, 4, 1), noise(P, 4, 2), noise(P, 4, 3)], 1), 1.25, sd + 20); ck = ss(0.075, 0.0, b_ - a_) * ss(-0.15, 0.15, noise(P, 1.1, sd + 21) + crack - 0.5); col = mix(col, V(0.012, 0.010, 0.009), m1(ck * 0.95)); h = h - 0.06 * ck; col = col * (1 - 0.5 * m1(ss(0.2, 0.6, fbm(P, 1.3, 3, sd + 23)) * crack))
        return Mat(len(P), col, h, 0.86 + 0.08 * gr)
    return g
au = lambda sd=0: gold(0.26, 0.55, sd)
def slate(sd=0):
    f, g = scales('#2c313c', '#525a6c', '#14161c', (8, 5, 8), 0.02, sd, 0.5, None, 0.3), scales('#c4c4c4', '#ffffff', '#5a5a5a', (8, 5, 8), 0.02, sd, 0.45, None, 0.3)
    def h(P, N, s): M = g(P, N, s); M.team = np.full(len(P), 1.0, np.float32); M.col = M.col * 0.9; return M
    return h
def tm(k=1.0):
    def f(P, N, s): M = plain('#ffffff', 0.72)(P, N, s); v = 0.92 + 0.10 * noise(P, 5, 3) + 0.05 * noise(P, 26, 4) - 0.25 * ss(0.55, 0.95, noise(P, 2.4, 9)); M.col = M.col * m1(v * k); M.team = np.full(len(P), 1.0, np.float32); return M
    return f
def bites(u, g, pts, sd=0):  # chunks gone from the stone
    rs = np.random.RandomState(sd)
    for c, r in pts:
        s = ell(c, (r * 1.3,) * 3)
        for _ in range(9): d = nrm(rs.normal(size=3)); s = s.cut(half(V(*c) + d * r * rs.uniform(0.75, 1.05), -d), 0.01)
        u.add(s.disp(lambda P: 0.03 * noise(P, 9, sd), 0.04), 'b', blocks('box', sd=sd + 5, pal=(DARK, '#8b7f6e', '#c0b49e')), g=g, op='s', k=0.01)
def stones(u, g, n, R, r, sd, mat=None, y=0.0, ring=0.0, spread=1.0):  # rubble
    rs = np.random.RandomState(sd); m = mat or stone('#81766a', '#b3a793', '#3a342c', 0.02, 0.4, 3.0, sd)
    for i in range(n):
        a = rs.uniform(0, 6.283); q = ring + (R - ring) * rs.uniform(0, 1) ** 0.6; s0 = r * rs.uniform(0.5, 1.35); c = V(np.sin(a) * q, y + s0 * rs.uniform(0.2, 0.55) + max(0, (R * 0.7 - q)) * 0.35 * spread * rs.uniform(0, 1), np.cos(a) * q)
        e = rs.uniform(0.6, 1.2, 3) * s0; Rm = ry(rs.uniform(0, 360)) @ rx(rs.uniform(-35, 35)) @ rz(rs.uniform(-35, 35)); s = box(c, e * V(1, 0.7, 0.8), 0.02, Rm)
        for _ in range(3): d = nrm(rs.normal(size=3)); s = s.cut(half(c + d * e.mean() * rs.uniform(0.7, 1.0), -d), 0.01)
        u.add(s, 'b', m, g=g, k=0.004)
def jag(y0, amp, sd):  # what is left standing: under a torn edge that steps like broken courses
    def f(P):
        a = np.arctan2(P[:, 0], P[:, 2]); q = np.floor(a / 0.21 + 0.3 * np.sin(np.floor(P[:, 1] / 0.29) * 2.1 + sd)); r = np.sin(q * 91.7 + sd * 13.1) * 43758.5; r = r - np.floor(r)
        top = y0 + amp * (0.9 * np.sin(q * 0.21 * 1.6 + sd) + 0.5 * np.sin(q * 0.21 * 3.7 + sd * 2) + 0.7 * (r - 0.5)); top = np.round(top / 0.29) * 0.29
        return (P[:, 1] - top + 0.03 * noise(P, 7, sd)) * 0.55
    return Shape(f, V(-9, -1, -9), V(9, 9, 9))
def merlon(c, h, R=None, sd=0): return box(c, h, 0.03, R).disp(lambda P: 0.012 * noise(P, 7, sd), 0.015)
def torch(u, c, g='gold', on=True):
    x, y, z = c; u.add(cone((x, y - 0.2, z), (x, y, z), 0.03, 0.05), 'b', iron(0.5), g=g, k=0.004); u.add(lathe((x, y, z), [(0, 0), (0.07, 0), (0.1, 0.09), (0, 0.09)], r=0.008), 'b', au(), g=g, k=0.004)
    if on: u.add(ell((x, y + 0.1, z), (0.065, 0.05, 0.065)), 'b', glow('#ff9a30', 1.0), g=g, k=0)

def left(st):
    u = Unit('left', vox=0.024); u.bone('b', None, 0, 0, 0); wl = blocks('round', bh=0.27, bw=0.44, sd=2, R=1.05, crack=0.75 if st else 0); H = 2.72
    prof = lambda P: 1.02 + 0.30 * np.clip(1 - P[:, 1] / 1.1, 0, 1) ** 2.2 + 0.17 * ss(2.1, 2.5, P[:, 1])
    wall = Shape(lambda P: np.maximum((np.hypot(P[:, 0], P[:, 2]) - prof(P)) * 0.92, np.maximum(P[:, 1] - H, -P[:, 1])), V(-1.4, 0, -1.4), V(1.4, H, 1.4)); u.add(wall, 'b', wl, k=0)
    for i in range(12): a = i * 0.5236; u.add(box((np.sin(a) * 1.16, 2.33, np.cos(a) * 1.16), (0.07, 0.15, 0.11), 0.03, ry(np.degrees(a))), 'b', blocks('box', sd=4, bh=9, bw=9, pal=(DARK, '#8a7d6c', '#bdb09b')), k=0.02)
    for i in range(11):
        a = i * 0.5712 + 0.1; u.add(merlon((np.sin(a) * 1.16, H + 0.16, np.cos(a) * 1.16), (0.19, 0.2, 0.1), ry(np.degrees(a)), i), 'b', blocks('round', bh=0.21, bw=0.4, sd=9, R=1.16, crack=0.6 if st else 0), k=0.01)
    u.add(Shape(lambda P: np.maximum(np.abs(np.hypot(P[:, 0], P[:, 2]) - 1.15) - 0.115, np.abs(P[:, 1] - H - 0.02) - 0.05), V(-1.3, H - 0.1, -1.3), V(1.3, H + 0.1, 1.3)), 'b', wl, k=0.01)
    # A deck of planks, gold band, door, slits with light in them, banners, ivy.
    u.add(cyl((0, H - 0.06, 0), (0, H + 0.02, 0), 1.06, 0.01), 'b', lambda P, N, s: (lambda M, e: (setattr(M, 'col', M.col * (0.35 + 0.65 * m1(ss(0.0, 0.03, e)))), M)[1])(wood('#8a6440', '#46301c', (0, 0, 1), 14)(P + V(0, 7.7, 0) * np.floor(P[:, 0:1] / 0.24), N, s), np.minimum(P[:, 0] / 0.24 % 1, 1 - P[:, 0] / 0.24 % 1) * 0.24), k=0)
    for y, r in ((2.13, 1.045), (0.52, 1.15)): u.add(tor((0, y, 0), r, 0.034), 'b', au(1) if y > 1 else blocks('round', sd=4, bh=9, pal=(DARK, '#8a7d6c', '#bdb09b')), g='gold' if y > 1 else 'body', k=0.0)
    u.group('gold', vox=0.017); u.group('cloth', vox=0.018)
    for a in (0, 180): R = ry(a); arch = box((0, 0.4, 1.2), (0.27, 0.4, 0.25), 0.02).join(cyl((0, 0.8, 0.95), (0, 0.8, 1.5), 0.27, 0.01), 0); u.add(arch.turn(R), 'b', wood('#5a3a22', '#26170c', (0, 1, 0), 18), op='s', k=0.01); u.add(box((0, 0.5, 1.04), (0.27, 0.55, 0.035), 0.01).turn(R), 'b', wood('#6a4628', '#2c1a0c', (0, 1, 0), 18), g='gold', k=0); [u.add(box((0, y, 1.085), (0.25, 0.03, 0.014), 0.006).turn(R), 'b', iron(0.45), g='gold', k=0) for y in (0.3, 0.75)]; u.add(arch.grow(0.075).cut(arch.grow(0.0), 0.01).keep(box((0, 0.5, 1.2), (0.6, 0.75, 0.085), 0.02), 0.01).turn(R), 'b', blocks('round', bh=0.24, bw=0.3, sd=6, R=1.1, pal=(DARK, '#978a76', '#c8bca5')), k=0.0); u.add(ell((0, 1.12, 1.2), (0.09, 0.11, 0.06)).turn(R), 'b', au(), g='gold', k=0)
    for a in (62, 118, 242, 298): R = ry(a); u.add(box((0, 1.5, 1.1), (0.055, 0.24, 0.2), 0.02).turn(R), 'b', glow('#ffb860', 0.9), op='s', k=0.012); u.add(box((0, 1.5, 0.96), (0.07, 0.24, 0.03), 0.01).turn(R), 'b', glow('#ffb04a', 0.9), g='gold', k=0)
    def ban(P): r = np.hypot(P[:, 0], P[:, 2]); a = np.arctan2(P[:, 0], P[:, 2]); return np.maximum(np.maximum(np.abs(r - 1.11 - 0.010 * np.sin(a * 17) - 0.05 * ss(2.0, 1.1, P[:, 1])) - 0.024, np.abs(a) * 1.08 - 0.26), np.maximum(P[:, 1] - 2.06, 1.1 + 0.5 * np.abs(a) - P[:, 1]))
    sig = lambda P: np.hypot(np.arctan2(P[:, 0], P[:, 2]) * 1.08, P[:, 1] - 1.66); bm = blend(tm(1.0), au(), lambda P, N: np.clip(ss(0.12, 0.112, sig(P)) * ss(0.075, 0.083, sig(P)) + ss(0.05, 0.042, sig(P)) + ss(0.215, 0.222, np.abs(np.arctan2(P[:, 0], P[:, 2])) * 1.08) * ss(0.245, 0.238, np.abs(np.arctan2(P[:, 0], P[:, 2])) * 1.08), 0, 1))
    if st < 2:
        for a in (0, 180): u.add(Shape(ban, V(-0.4, 1.05, 0.9), V(0.4, 2.1, 1.25)).turn(ry(a)), 'b', bm, g='cloth', k=0); u.add(cyl((-0.33, 2.07, 1.13), (0.33, 2.07, 1.13), 0.026).turn(ry(a)), 'b', au(), g='gold', k=0)
        for a in (45, 135, 225, 315): torch(u, (np.sin(np.radians(a)) * 1.24, 2.0, np.cos(np.radians(a)) * 1.24), on=st == 0 or a in (45, 225))
    ivy(u, lambda a, y: 1.05 + 0.3 * max(0, 1 - y / 1.1) ** 2.2, [(150, 1.7), (250, 1.2), (30, 0.8)], 3)
    if st == 1: bites(u, 'body', [((0.75, 2.85, 0.85), 0.42), ((-1.1, 2.75, -0.4), 0.36), ((0.4, 1.9, 1.05), 0.2), ((-0.75, 0.9, 0.85), 0.24), ((1.05, 1.3, -0.5), 0.26), ((-0.2, 2.8, -1.15), 0.3)], 3); u.groups['gold']['parts'] = u.groups['gold']['parts']; stones(u, 'rub', 16, 1.75, 0.13, 5, ring=1.25, spread=0)
    if st == 2: fall(u, 1.05, 0.45, 7, 1.7, wl)
    return u
def fall(u, y, amp, sd, R, wl):  # keep the stump, spill the rest
    j = jag(y, amp, sd)
    for g in list(u.groups):
        for p in u.groups[g]['parts']:
            if p['op'] == 'u' and p['s'].lo[1] < y + amp: p['s'] = p['s'].keep(j, 0.01)
        u.groups[g]['parts'] = [p for p in u.groups[g]['parts'] if p['s'].lo[1] < y + amp * 0.6]
    u.add(ell((0, y + 0.55, 0), (R * 0.52, 0.85, R * 0.52)), 'b', blocks('box', sd=3, pal=('#201c18', '#5a5148', '#857a6a')), op='s', k=0.03)
    stones(u, 'rub', 60, R * 1.08, 0.2, sd, y=0.0); stones(u, 'rub', 26, R * 0.55, 0.22, sd + 1, y=0.35, spread=0.6); rs = np.random.RandomState(sd)
    for i in range(6): a = rs.uniform(0, 6.28); c = V(np.sin(a) * R * 0.6, 0.55, np.cos(a) * R * 0.6); d = nrm(V(rs.normal(), rs.uniform(0.1, 0.8), rs.normal())); u.add(cyl(c - d * 0.5, c + d * 0.55, 0.05), 'b', wood('#5a3e26', '#1e130a', d, 14), g='rub', k=0)
    u.add(ell((R * 0.3, 0.62, R * 0.45), (0.42, 0.05, 0.3), rx(18)).disp(lambda P: 0.05 * noise(P, 4, 2), 0.06), 'b', tm(0.85), g='rub', k=0)
def ivy(u, rad, runs, sd=0):  # leaves climbing the wall
    rs = np.random.RandomState(sd); u.group('leaf', vox=0.014); lm = lambda i: feather(('#4f7a35', '#6b9443', '#3b6230')[i % 3], '#1d3516', '#a9c76b', (0, 1, 0), 22, 0.003, i, 0.6)
    for a0, hgt in runs:
        for i in range(int(46 * hgt)):
            y = rs.uniform(0.05, hgt) ; a = np.radians(a0 + rs.normal() * 15 * (1.25 - y / hgt * 0.8)); r = rad(a, y) + 0.035; c = V(np.sin(a) * r, y, np.cos(a) * r); n = V(np.sin(a), 0.35, np.cos(a)); s = rs.uniform(0.05, 0.085); u.add(ell(c, (s, 0.017, s * 1.2), aim(n + rs.normal(size=3) * 0.35)), 'b', lm(i), g='leaf', k=0)

def right(st):
    u = Unit('right', vox=0.024); u.bone('b', None, 0, 0, 0); H = 2.72; ck = 0.75 if st else 0; wl = blocks('box', bh=0.29, bw=0.5, sd=12, crack=ck, pal=(DARK, '#7a6f60', '#ada18d')); lt = blocks('box', bh=0.29, bw=0.4, sd=14, pal=(DARK, '#9a8d79', '#cabda6'), crack=ck)
    oct_ = lambda P, r: np.maximum(np.maximum(np.abs(P[:, 0]), np.abs(P[:, 2])), (np.abs(P[:, 0]) + np.abs(P[:, 2])) * 0.7071) - r
    wall = Shape(lambda P: np.maximum(oct_(P, 0.98 + 0.05 * np.clip(1 - P[:, 1] / 2, 0, 1)) * 0.95, np.maximum(P[:, 1] - H, -P[:, 1])), V(-1.2, 0, -1.2), V(1.2, H, 1.2)); u.add(wall, 'b', wl, k=0)
    for sx in (1, -1):  # raking buttresses with capped tops
        for sz in (1, -1): u.add(Shape(lambda P, sx=sx, sz=sz: (lambda q, w: np.maximum(np.maximum(np.abs(w) - 0.16, q - (1.52 - 0.3 * np.clip(P[:, 1] / 1.9, 0, 1) ** 1.3)), np.maximum(P[:, 1] - 1.9 + 0.8 * (q - 1.1), np.maximum(-P[:, 1], 0.7 - q))) * 0.8)((P[:, 0] * sx + P[:, 2] * sz) * 0.7071, (P[:, 0] * sx - P[:, 2] * sz) * 0.7071), V(-1.3, 0, -1.3), V(1.3, 2.1, 1.3)), 'b', lt, k=0.01)
    u.add(Shape(lambda P: np.maximum(oct_(P, 1.1 + 0.1 * ss(2.25, 2.55, P[:, 1])), np.abs(P[:, 1] - 2.52) - 0.24), V(-1.3, 2.2, -1.3), V(1.3, 2.8, 1.3)), 'b', wl, k=0.01)
    for i in range(8):
        a = i * 0.7854; R = ry(45 * i)
        for x in (-0.3, 0.3): u.add(merlon(R @ V(x, H + 0.2, 1.1), (0.14, 0.24, 0.1), R, i), 'b', lt, k=0.01); u.add(box(R @ V(x, H + 0.44, 1.1), (0.16, 0.03, 0.12), 0.015, R), 'b', blocks('box', bh=9, bw=9, sd=3, pal=(DARK, '#8a7d6c', '#bdb09b')), k=0.004)
        u.add(box(R @ V(0, 2.2, 1.12), (0.06, 0.13, 0.1), 0.02, R), 'b', lt, k=0.02)
    u.add(cyl((0, H - 0.05, 0), (0, H + 0.025, 0), 1.0, 0.01), 'b', blocks('box', bh=0.3, bw=0.36, sd=17, pal=(DARK, '#8f836f', '#bcae96')), k=0)
    u.group('gold', vox=0.017); u.group('cloth', vox=0.018); u.add(Shape(lambda P: np.maximum(oct_(P, 1.06), np.abs(P[:, 1] - 2.0) - 0.035), V(-1.2, 1.9, -1.2), V(1.2, 2.1, 1.2)).cut(cyl((0, 1.8, 0), (0, 2.2, 0), 0.9), 0.01), 'b', au(2), g='gold', k=0)
    for a in (0, 180): R = ry(a); arch = box((0, 0.38, 1.15), (0.25, 0.38, 0.3), 0.02).join(cone((0, 0.7, 0.85), (0, 0.7, 1.45), 0.25), 0).join(box((0, 0.86, 1.15), (0.13, 0.13, 0.3), 0.01, rz(45)), 0.05); u.add(arch.turn(R), 'b', wood('#5a3a22', '#26170c'), op='s', k=0.01); u.add(box((0, 0.5, 0.96), (0.26, 0.55, 0.03), 0.01).turn(R), 'b', wood('#6a4628', '#2c1a0c', (0, 1, 0), 18), g='gold', k=0); u.add(arch.grow(0.07).cut(arch, 0.01).keep(box((0, 0.5, 1.03), (0.6, 0.8, 0.075), 0.02), 0.01).turn(R), 'b', lt, k=0.0); [u.add(box((0, y, 1.0), (0.24, 0.028, 0.014), 0.006).turn(R), 'b', iron(0.45), g='gold', k=0) for y in (0.28, 0.7)]
    for a in (90, 270): R = ry(a); u.add(box((0, 1.35, 1.0), (0.06, 0.28, 0.2), 0.02).turn(R), 'b', glow('#ffb860', 0.9), op='s', k=0.012); u.add(box((0, 1.35, 0.86), (0.08, 0.28, 0.03), 0.01).turn(R), 'b', glow('#ffb04a', 0.9), g='gold', k=0)
    rr = lambda P: np.maximum(np.abs(P[:, 0]) - 0.24, np.maximum(P[:, 1] - 1.95, 1.0 + 0.5 * (0.24 - np.abs(P[:, 0])) - P[:, 1])); bm = blend(tm(1.0), au(), lambda P, N: np.clip(ss(0.185, 0.192, np.abs(P[:, 0])) * ss(0.215, 0.208, np.abs(P[:, 0])) + ss(0.02, 0.012, np.abs(np.abs(P[:, 0]) + np.abs(P[:, 1] - 1.55) * 0.75 - 0.12)) + ss(0.05, 0.04, np.abs(P[:, 0]) + np.abs(P[:, 1] - 1.55) * 0.75), 0, 1))
    if st < 2:
        for a in (0, 180): u.add(Shape(lambda P: np.maximum(np.abs(P[:, 2] - 1.07 - 0.010 * np.sin(P[:, 0] * 17) - 0.05 * ss(1.9, 1.0, P[:, 1])) - 0.024, rr(P)), V(-0.26, 0.98, 1.0), V(0.26, 1.98, 1.18)).turn(ry(a)), 'b', bm, g='cloth', k=0); u.add(cyl((-0.31, 1.96, 1.09), (0.31, 1.96, 1.09), 0.026).turn(ry(a)), 'b', au(), g='gold', k=0)
        for a in (45, 135, 225, 315): torch(u, (np.sin(np.radians(a)) * 1.3, 2.05, np.cos(np.radians(a)) * 1.3), on=st == 0 or a in (135, 315))
    ivy(u, lambda a, y: 1.02 + 0.05 * abs(np.sin(2 * a)), [(200, 1.5), (100, 1.0), (330, 0.7)], 8)
    if st == 1: bites(u, 'body', [((-0.8, 2.9, 0.8), 0.45), ((1.1, 2.8, -0.3), 0.38), ((-0.45, 1.6, 1.0), 0.22), ((0.8, 0.8, 0.95), 0.26), ((-1.0, 1.2, -0.6), 0.28), ((0.3, 2.85, -1.1), 0.32)], 6); stones(u, 'rub', 16, 1.75, 0.13, 9, ring=1.25, spread=0)
    if st == 2: fall(u, 1.0, 0.45, 15, 1.7, wl)
    return u

def king(st):
    u = Unit('king', vox=0.03); u.bone('b', None, 0, 0, 0); H = 3.2; ck = 0.7 if st else 0; wl = blocks('box', bh=0.31, bw=0.54, sd=22, crack=ck); lt = blocks('box', bh=0.31, bw=0.44, sd=24, crack=ck, pal=(DARK, '#988b77', '#c9bca4'))
    B = 1.42; wall = Shape(lambda P: np.maximum(np.maximum(np.abs(P[:, 0]), np.abs(P[:, 2])) - B - 0.22 * np.clip(1 - P[:, 1] / 0.9, 0, 1) ** 1.6, np.maximum(P[:, 1] - H, -P[:, 1])) * 0.95, V(-1.75, 0, -1.75), V(1.75, H, 1.75)); u.add(wall, 'b', wl, k=0)
    u.add(Shape(lambda P: np.maximum(np.maximum(np.abs(P[:, 0]), np.abs(P[:, 2])) - B - 0.12 - 0.05 * ss(2.8, 3.1, P[:, 1]), np.abs(P[:, 1] - H + 0.14) - 0.2), V(-1.7, H - 0.4, -1.7), V(1.7, H + 0.1, 1.7)), 'b', lt, k=0.01)
    u.group('tur', vox=0.024); u.group('gold', vox=0.018); u.group('cloth', vox=0.02); u.group('roof', vox=0.022)
    # Corner turrets with slate hats: the two at the back stand taller.
    for i, (sx, sz) in enumerate(((1, 1), (-1, 1), (1, -1), (-1, -1))):
        c = (sx * 1.42, sz * 1.42); top = H + (0.5 if sz > 0 else 0.95) + (0.12 if sx > 0 else 0); tw = blocks('round', c, 0.29, 0.36, 30 + i, R=0.5, crack=ck)
        u.add(Shape(lambda P, c=c, top=top: np.maximum((np.hypot(P[:, 0] - c[0], P[:, 2] - c[1]) - 0.45 - 0.16 * np.clip(1 - P[:, 1] / 0.8, 0, 1) ** 2 - 0.08 * ss(top - 0.35, top - 0.1, P[:, 1])) * 0.92, np.maximum(P[:, 1] - top, -P[:, 1])), V(c[0] - 0.7, 0, c[1] - 0.7), V(c[0] + 0.7, top, c[1] + 0.7)), 'b', tw, g='tur', k=0)
        for a in (45, 135, 225, 315): d = V(np.sin(np.radians(a)), 0, np.cos(np.radians(a))); u.add(box(V(c[0], top - 0.62, c[1]) + d * 0.44, (0.05, 0.14, 0.1), 0.015, ry(a)), 'b', glow('#ffb860', 0.8), g='tur', op='s', k=0.01); u.add(box(V(c[0], top - 0.62, c[1]) + d * 0.36, (0.06, 0.14, 0.02), 0.01, ry(a)), 'b', glow('#ffb04a', 0.9), g='gold', k=0)
        if st < 2:
            hh = 0.78 if sz > 0 else 1.0
            u.add(Shape(lambda P, c=c, top=top, hh=hh: (np.hypot(P[:, 0] - c[0], P[:, 2] - c[1]) - 0.62 * np.clip(1 - (P[:, 1] - top) / hh, 0, 1) ** 1.25 - 0.01) * 0.6, V(c[0] - 0.7, top - 0.02, c[1] - 0.7), V(c[0] + 0.7, top + hh + 0.05, c[1] + 0.7)).keep(half((0, top - 0.01, 0), (0, -1, 0)), 0.01), 'b', slate(i), g='roof', k=0); u.add(tor((c[0], top + 0.005, c[1]), 0.6, 0.028), 'b', au(), g='gold', k=0); u.add(ell((c[0], top + hh, c[1]), 0.06), 'b', au(), g='gold', k=0); u.add(cone((c[0], top + hh + 0.03, c[1]), (c[0], top + hh + 0.26, c[1]), 0.026, 0.006), 'b', au(), g='gold', k=0.01)
        u.add(tor((c[0], 0.62, c[1]), 0.5, 0.035), 'b', lt, g='tur', k=0.01)
    for a in (0, 90, 180, 270):
        R = ry(a)
        for x in (-0.62, 0, 0.62): 
            if a == 0 and x == 0: continue
            u.add(merlon(R @ V(x, H + 0.24, 1.5), (0.19, 0.23, 0.11), R, a), 'b', lt, k=0.01); u.add(box(R @ V(x, H + 0.48, 1.5), (0.215, 0.032, 0.135), 0.015, R), 'b', blocks('box', bh=9, bw=9, sd=3, pal=(DARK, '#a19380', '#d2c5ad')), k=0.003)
    # The deck: dark flags round a gold sun, a step, and his seat at the back.
    def deck(P, N, s): M = blocks('box', bh=0.3, bw=0.4, sd=41, pal=(DARK, '#8b7f6c', '#b9ac94'))(P, N, s); G = au()(P, N, s); r = np.hypot(P[:, 0], P[:, 2]); a = np.arctan2(P[:, 0], P[:, 2]); w = np.clip(ss(0.03, 0.02, np.abs(r - 0.95)) + ss(0.62, 0.6, r) * ss(0.42, 0.44, r + 0.1 * np.cos(a * 12)) * 1.0, 0, 1); M.col = mix(M.col, G.col, m1(w)); M.metal = w * 0.9; M.rough = mix(M.rough, 0.35, w); M.h = M.h * (1 - w); return M
    u.add(box((0, H - 0.02, 0), (1.36, 0.05, 1.36), 0.01), 'b', deck, k=0); u.add(cyl((0, H, 0), (0, H + 0.12, 0), 0.78, 0.025), 'b', deck, k=0)
    # Great gate, gold ribs and a rose window, on the face to the river; a plain door at the back.
    for a in (0, 180):
        R = ry(a); w_ = 0.44; arch = box((0, 0.5, 1.6), (w_, 0.5, 0.4), 0.02).join(cone((0, 1.0, 1.2), (0, 1.0, 2.0), w_), 0); u.add(arch.turn(R), 'b', wood('#5a3a22', '#26170c'), op='s', k=0.012); u.add(arch.grow(0.1).cut(arch, 0.012).keep(box((0, 0.7, 1.46), (0.8, 1.0, 0.12), 0.02), 0.01).turn(R), 'b', lt, k=0.0); u.add(arch.grow(0.028).cut(arch.grow(-0.012), 0.005).keep(box((0, 0.7, 1.46), (0.8, 1.0, 0.15), 0.02), 0.01).turn(R), 'b', au(), g='gold', k=0)
        dm = wood('#6a4628', '#2c1a0c', (0, 1, 0), 18); u.add(arch.grow(0.01).keep(Shape(lambda P: np.abs(P[:, 2] - 1.34) - 0.035 - 0.012 * ss(0.01, 0.03, np.abs((P[:, 0] / 0.146 % 1) - 0.5) * 0.146), V(-1, 0, 1.25), V(1, 2, 1.45)), 0.004).turn(R), 'b', dm, g='gold', k=0)
        for y in (0.32, 0.74, 1.14): u.add(box((0, y, 1.395), (0.4, 0.03, 0.015), 0.006).turn(R), 'b', au(3) if a == 0 else iron(), g='gold', k=0)
        for s in (1, -1): u.add(tor(R @ V(s * 0.09, 0.55, 1.41), 0.055, 0.014, R @ V(0, 0, 1)), 'b', au(), g='gold', k=0)
        u.add(cyl(R @ V(0, 1.86, 1.36), R @ V(0, 1.86, 1.49), 0.25, 0.01), 'b', lt, k=0); u.add(cyl(R @ V(0, 1.86, 1.4), R @ V(0, 1.86, 1.6), 0.19, 0.01), 'b', glow('#ffb860'), op='s', k=0.01); u.add(cyl(R @ V(0, 1.86, 1.36), R @ V(0, 1.86, 1.43), 0.19, 0.01), 'b', glow('#ffb04a', 0.95), g='gold', k=0); u.add(tor(R @ V(0, 1.86, 1.5), 0.205, 0.026, R @ V(0, 0, 1)), 'b', au(), g='gold', k=0)
        for i in range(3): t = np.radians(60 * i); d = R @ V(np.sin(t), np.cos(t), 0); u.add(cyl(R @ V(0, 1.86, 1.47) - d * 0.2, R @ V(0, 1.86, 1.47) + d * 0.2, 0.017), 'b', au(), g='gold', k=0)
        u.add(box((0, 0.045, 1.82), (0.62, 0.05, 0.26), 0.02).turn(R), 'b', lt, k=0); u.add(box((0, 0.1, 1.72), (0.54, 0.05, 0.18), 0.02).turn(R), 'b', lt, k=0)
    for y in (2.42,): u.add(Shape(lambda P: np.maximum(np.abs(np.maximum(np.abs(P[:, 0]), np.abs(P[:, 2])) - B - 0.03) - 0.035, np.abs(P[:, 1] - 2.55) - 0.05), V(-1.6, 2.4, -1.6), V(1.6, 2.7, 1.6)), 'b', au(4), g='gold', k=0)
    if st < 2:
        sg = lambda P: np.hypot(P[:, 0], P[:, 1] - 1.78); cr = lambda P: np.maximum(np.maximum(np.abs(P[:, 0]) - 0.13, 1.7 - P[:, 1]), P[:, 1] - 1.78 - 0.09 * np.abs((np.abs(P[:, 0]) / 0.087 % 1) - 0.5) * 2)
        def bn(hw, y0, y1): return Shape(lambda P: np.maximum(np.abs(P[:, 2] - 1.5 - 0.012 * np.sin(P[:, 0] * 14) - 0.06 * ss(y1, y0, P[:, 1])) - 0.026, np.maximum(np.abs(P[:, 0]) - hw, np.maximum(P[:, 1] - y1, y0 + 0.55 * np.abs(P[:, 0]) - P[:, 1]))), V(-hw - 0.02, y0 - 0.02, 1.4), V(hw + 0.02, y1 + 0.02, 1.64))
        bm = blend(tm(1.0), au(), lambda P, N: np.clip(ss(0.01, 0.0, cr(P)) + ss(0.205, 0.212, np.abs(P[:, 0])) * ss(0.235, 0.228, np.abs(P[:, 0])), 0, 1)); 
        for a in (0, 90, 180, 270):
            for x in ((-0.75, 0.75) if a in (0, 180) else (0,)):
                R = ry(a); s = bn(0.26, 0.95, 2.45); 
                if a in (0, 180): f = s; s = Shape(lambda P, f=f, x=x: f(P - V(x, 0, 0)), f.lo + V(x, 0, 0), f.hi + V(x, 0, 0)); m = (lambda P, N, s_, x=x, R=R: bm((P @ R) - V(x, 0, 0), N, s_))
                else: m = (lambda P, N, s_, R=R: bm(P @ R, N, s_))
                u.add(s.turn(R), 'b', m, g='cloth', k=0); u.add(cyl(R @ V(x - 0.32, 2.46, 1.52), R @ V(x + 0.32, 2.46, 1.52), 0.028), 'b', au(), g='gold', k=0)
        # The seat: black wood, gold crown on the high back.
        dk = leather('#241a16', 0.3); u.add(box((0, H + 0.55, -0.92), (0.4, 0.55, 0.07), 0.04), 'b', dk, g='gold', k=0); u.add(ext((0, H + 1.12, -0.92), [(-0.42, 0), (0.42, 0), (0.46, 0.3), (0.24, 0.13), (0, 0.38), (-0.24, 0.13), (-0.46, 0.3)], 0.06, None, 0.02), 'b', au(), g='gold', k=0); u.add(box((0, H + 0.6, -0.845), (0.3, 0.42, 0.025), 0.02), 'b', tm(1.0), g='cloth', k=0); [u.add(cone((s * 0.4, H, -0.92), (s * 0.4, H + 1.14, -0.92), 0.06), 'b', au(), g='gold', k=0) for s in (1, -1)]
        for sx in (1, -1): torch(u, (sx * 0.72, 1.55, 1.62), on=True); torch(u, (sx * 0.72, 1.55, -1.62), on=True)
    ivy(u, lambda a, y: 1.46 / max(abs(np.sin(a)), abs(np.cos(a))) + 0.02, [(155, 1.9), (262, 1.5), (100, 1.2), (20, 0.6)], 5)
    if st == 1: bites(u, 'body', [((1.3, 3.3, 0.7), 0.5), ((-0.5, 3.4, 1.55), 0.42), ((-1.55, 2.2, 0.3), 0.32), ((0.8, 1.2, 1.5), 0.3), ((-0.9, 0.9, -1.5), 0.34), ((0.2, 3.3, -1.55), 0.4)], 8); bites(u, 'tur', [((1.6, 3.4, 1.7), 0.42), ((-1.8, 2.4, 1.4), 0.32), ((-1.6, 3.6, -1.75), 0.4)], 9); stones(u, 'rub', 26, 2.4, 0.16, 5, ring=1.85, spread=0)
    if st == 2: fall(u, 1.35, 0.6, 27, 2.25, wl)
    return u
def solid(u, vox=1.0):  # colour, relief and all as one fine mesh
    V_, F_, A_ = [], [], []; off = 0
    for g in u.groups:
        if not u.groups[g]['parts']: continue
        v, f = u.mesh(g, u.groups[g]['vox'] * vox); a, b, c = v[f[:, 0]], v[f[:, 1]], v[f[:, 2]]
        if np.einsum('ij,ij->i', a, np.cross(b, c)).sum() < 0: f = f[:, ::-1]
        n = u.grad(g, v, 0.01); M = u.shade(g, v, n); v = v + n * M.h[:, None]; V_.append(v); F_.append(f + off); off += len(v); A_.append(np.concatenate([M.col, np.stack([M.rough, M.metal, M.team, M.glow], 1)], 1))
    return dict(v=np.concatenate(V_).astype(np.float32), f=np.concatenate(F_).astype(np.int32), a=np.concatenate(A_).astype(np.float32))
if __name__ == '__main__':
    os.makedirs('work/forts', exist_ok=True); n, s = sys.argv[1], int(sys.argv[2]); t = time.time(); d = solid(globals()[n](s), float(sys.argv[3]) if len(sys.argv) > 3 else 1.0); np.savez(f'work/forts/{n}{s}.npz', **d); print(n, s, d['v'].shape, round(time.time() - t, 1), 's')
