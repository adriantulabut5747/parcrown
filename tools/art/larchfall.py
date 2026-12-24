# Arena 2: Larchfall. Terraced high pasture in October, larches gone gold, late sun from the left.
TEAM = ('#2c74e8', '#dd3a2c')
def LIGHT(p):
    if p != 'sun': sky('#86a6da', '#f0dcc0', '#4a3a26', 0.95)
    else: w = bpy.data.worlds.new('w'); bpy.context.scene.world = w; nodes(w)[0]['Background'].inputs[1].default_value = 0
    if p != 'sky': sun((-0.55, 0.62, 0.36), 5.2, (1.0, 0.76, 0.48), 1.8)
def seg(x, z, pts):
    d = np.full(len(x), 1e3, np.float32)
    for (a, b), (c, e) in zip(pts[:-1], pts[1:]): vx, vz = c - a, e - b; k = np.clip(((x - a) * vx + (z - b) * vz) / (vx * vx + vz * vz), 0, 1); d = np.minimum(d, np.hypot(x - a - k * vx, z - b - k * vz))
    return d
H3 = hexc
def river(x, z):  # a cold beck between boulders, fed by a thin fall on the right
    P = np.stack([x, 0 * x, z], 1); w = 0.96 + 0.26 * noise(P, 0.5, 102) * ss(1.7, 2.6, np.abs(np.abs(x) - 5.5)) + 0.16 * noise(P, 1.7, 103) + 0.05 * noise(P, 5, 104); out = ss(9.0, 12.0, np.abs(x)); d = np.abs(z + out * 0.4 * np.sin(x * 0.8)) - w - 0.25 * out
    d2 = seg(x, z, [(7.3, -20.4), (8.2, -19.2), (10.2, -17.8), (11.5, -14.5), (11.1, -10), (11.9, -5), (11.5, 0)]) - 0.52 - 0.22 * noise(P, 0.9, 105) - 0.7 * ss(1.8, 0.5, np.hypot(x - 7.3, z + 19.5)); return smin(d, d2, 0.7)
def paths(x, z):
    P = np.stack([x, 0 * x, z], 1); wx, wz = x + (0.8 * noise(P, 0.25, 111) + 0.22 * noise(P, 1.2, 112)) * ss(1.6, 4.0, np.abs(z)), z + 0.4 * noise(P, 0.35, 113); d = 1e3 * np.ones(len(x), np.float32)
    for s in (1, -1):
        d = np.minimum(d, seg(wx, wz, [(s * 5.5, -9.5), (s * 5.7, -5), (s * 5.45, 0), (s * 5.65, 4.5), (s * 5.5, 9.5)]) - 0.80)
        for t in (1, -1): d = np.minimum(d, seg(wx, wz, [(s * 5.5, t * 9.5), (s * 5.2, t * 12.0), (s * 3.4, t * 13.2), (0, t * 13.6)]) - 0.55)
    for t in (1, -1): d = np.minimum(d, seg(wx, wz, [(0, t * 11), (-0.35, t * 8.6), (0.25, t * 6.4)]) - 0.36)
    return d + 0.40 * noise(P, 0.6, 116) + 0.18 * noise(P, 2.3, 114) + 0.09 * noise(P, 6.5, 115)
def flags(x, z):  # rough slabs at the towers; a threshing floor in each half
    P = np.stack([x, 0 * x, z], 1); d = np.full(len(x), 1e3, np.float32)
    for t in (1, -1):
        d = np.minimum(d, np.maximum(np.abs(x), np.abs(z - t * 13)) - 2.3)
        for s in (1, -1): d = np.minimum(d, np.hypot(x - s * 5.5, z - t * 9.5) - 1.9)
        d = np.minimum(d, np.hypot((x + 0.1 * t) * 0.9, z - t * 5.4) - 1.35)
    d = np.minimum(d, np.maximum(np.abs(x) - 1.45, np.abs(z + 17.6) - 2.0)); return d + 0.30 * noise(P, 0.9, 121) + 0.18 * noise(P, 2.9, 122)
def edge(x, z): return np.maximum(np.abs(x) - 9.35, np.maximum(z - 16.7, -z - 16.7))
def ground(x, z):
    n = len(x); P = np.stack([x, 0 * x, z], 1).astype(np.float32); rv, pt, fl = river(x, z), paths(x, z), flags(x, z); e = edge(x, z) + 0.25 * noise(P, 0.7, 131)
    f1, f2, f3 = fbm(P, 0.32, 4, 141), fbm(P, 1.4, 4, 142), noise(P, 9, 143); gr = noise(P, 26, 144)
    # pasture at the end of the year: olive under straw
    col = mix(H3('#6d6b36'), H3('#837a40'), m1(ss(-0.45, 0.45, f1))); col = mix(col, H3('#5a6034'), m1(ss(0.05, 0.6, fbm(P, 0.55, 3, 145)) * 0.8)); col = mix(col, H3('#9c8648'), m1(ss(0.15, 0.6, f2) * 0.45)); col = col * (1 + 0.11 * m1(f3) + 0.09 * m1(gr)); h = 0.04 * f1 + 0.025 * f2 + 0.007 * f3; ro = np.full(n, 0.95, np.float32)
    # stony track
    ea = mix(H3('#7f6a50'), H3('#9a866a'), m1(ss(-0.4, 0.5, f2))); ea = mix(ea, H3('#5f4c38'), m1(ss(0.1, 0.6, fbm(P, 0.9, 4, 146)) * 0.6)); ea = ea * (1 + 0.12 * m1(gr) + 0.08 * m1(f3)); a_, b_, cc = cells(P + 0.05 * f2[:, None], 6.2, 147); peb = ss(0.22, 0.42, b_ - a_) * (cc > 0.74); ea = mix(ea, mix(H3('#8d8b84'), H3('#b5ada0'), m1(np.modf(cc * 9)[0])), m1(peb * 0.9)); w = ss(0.10, -0.16, pt); col = mix(col, ea, m1(w)); h = h * (1 - 0.5 * w) - 0.04 * w + 0.026 * peb * w + 0.014 * w * ridge(P, 3, 3, 148); rim = ss(0.22, 0.02, np.abs(pt - 0.03)); col = mix(col, H3('#6a5530'), m1(rim * 0.45))
    # grey slabs, no two alike, dry grass between
    a_, b_, cc = cells(P * V(1.15, 1, 0.92) + 0.12 * np.stack([noise(P, 1.5, 151), 0 * x, noise(P, 1.5, 152)], 1), 1.5, 153); ed = b_ - a_; keep = (cc > 0.12) & (fl < -0.02 + 0.28 * (cc - 0.5)); j = ss(0.03, 0.10, ed + 0.02 * f3) * keep; sc = mix(H3('#62676c'), H3('#969a99'), m1(np.modf(cc * 5.3)[0])); sc = mix(sc, H3('#8b8069'), m1((np.modf(cc * 13.1)[0] > 0.7) * 0.6)); sc = sc * (1 + 0.16 * m1(ridge(P, 3.5, 4, 154)) + 0.10 * m1(gr)); a2, b2, _ = cells(P, 0.62, 155); crk = ss(0.035, 0.0, b2 - a2) * (cc > 0.5); sc = mix(sc, H3('#26282b'), m1(crk * 0.8)); mo = ss(0.18, 0.5, fbm(P, 1.7, 3, 156)) * 0.55; sc = mix(sc, H3('#a5934f'), m1(mo)); base = mix(H3('#5a4a2c'), col, m1(0.45)); fw = ss(0.08, -0.05, fl); col = mix(col, base, m1(fw * (1 - j) * 0.85)); col = mix(col, sc, m1(j)); h = h * (1 - j) + j * (0.04 + 0.055 * (np.modf(cc * 7.3)[0] - 0.4) + 0.014 * ridge(P, 3.5, 4, 154) - 0.03 * crk); ro = mix(ro, 0.85, j)
    # terraces: the land steps up behind each wall
    o = ss(0.05, 0.5, e); back = ss(-17.5, -20.5, z); lv = ss(0.0, 0.35, e) * 0.28 + ss(1.35, 1.75, e + 0.25 * f1) * 0.42 + ss(2.7, 3.1, e + 0.25 * f1) * 0.45; front = ss(17.0, 18.0, z); far = ss(1.2, 2.2, rv); h = h + lv * far * (1 - 0.6 * front) + o * 0.14 * f1 * far + back * ss(1.5, 2.6, np.abs(x)) * 0.25 * far
    stub = mix(H3('#94793e'), H3('#b39350'), m1(ss(-0.3, 0.4, f2))); rowx = 0.5 + 0.5 * np.sin(x * 9.5 + 1.2 * noise(P, 0.4, 158)); stub = mix(stub, H3('#6a5330'), m1(rowx ** 3 * 0.55)); col = mix(col, stub, m1(ss(17.1, 17.8, z + 0.3 * f1) * 0.85)); h = h + 0.03 * (1 - rowx) * front; col = mix(col, mix(H3('#6b5a30'), H3('#8a5d2d'), m1(ss(-0.2, 0.4, f2))), m1(o * (1 - front) * 0.65))
    st = np.floor(np.clip((-z - 18.2) / 0.42, 0, 5)); s_ = (np.abs(x) < 1.5 + 0.12 * np.sin(st * 5)) & (z < -18.2); h = np.where(s_, 0.2 * (st + 1) + 0.03 * f2, h); stc = mix(H3('#62676b'), H3('#92928c'), m1(np.modf(np.abs(np.sin(st * 9.7 + np.floor((x + 0.2 * st) / 0.62) * 4.1)) * 7)[0])); fz = np.modf(np.clip((-z - 18.2) / 0.42, 0, 9))[0]; stc = stc * m1(np.where(fz < 0.12, 0.55, 1.0)); col = np.where(m1(s_), stc * (1 + 0.14 * m1(f3)), col)
    # the beck
    b = ss(0.12, -0.5, rv); depth = 0.88 + 0.18 * f1 + 0.12 * noise(P, 1.6, 161); a_, b_, cc = cells(P + 0.08 * f2[:, None], 2.7, 162); sto = ss(0.05, 0.3, b_ - a_); bed = mix(H3('#4e5250'), H3('#8c8a7c'), m1(ss(-0.4, 0.5, f2))); bed = mix(bed, mix(H3('#4a5055'), H3('#a2a097'), m1(cc)), m1(sto * (cc > 0.35) * 0.9)); bank = ss(0.32, 0.02, rv) * ss(-0.5, -0.1, rv); col = mix(col, mix(H3('#5d4c36'), H3('#77746c'), m1(ss(0.0, 0.3, f2))), m1(bank * 0.85)); col = mix(col, bed, m1(b)); h = mix(h, -depth + 0.20 * sto * (cc > 0.35), b) + 0.05 * bank * sto; ro = mix(ro, 0.7, np.maximum(b, bank))
    return h.astype(np.float32), np.clip(col, 0.003, 1).astype(np.float32), ro.astype(np.float32)
def spray(n=150, r=0.34):  # larch needles: soft hanging bunches along a twig
    P = []; lf = leaf(0.115, 0.013, 0.1, 0.5, 2)
    for i in range(n): t = rs.uniform(-1, 1); a = rs.uniform(0, 6.283); q = r * 0.30 * rs.uniform(0.2, 1); p = V(np.sin(a) * q, -abs(rs.normal()) * 0.10 * r + np.cos(t * 1.3) * 0.05, t * r + np.cos(a) * q * 0.4); d = nrm(V(np.sin(a), -0.55 + rs.uniform(-0.3, 0.7), np.cos(a) * 0.7 + t * 0.5)); k = 0.72 + 0.34 * (p[1] / r + 0.4) + rs.uniform(-0.12, 0.12); P.append(put((lf[0], lf[1], lf[2] * k), aim(d) @ ry(rs.uniform(0, 360)), p, rs.uniform(0.8, 1.4)))
    return many(P)
def plant():
    S = fortmat('props'); q_ = 1.0 if SC > 0.6 else 0.5; GR = leafmat('grass', ('#5f6234', '#7f7a40', '#9c8a4a', '#83783f'), 0.5, 0.25); ST = leafmat('straw', ('#8b7238', '#b3954e', '#d2b56a'), 0.7, 0.35); LG = leafmat('larch', ('#ad6a22', '#d5952c', '#efbf48', '#dca238'), 0.45, 0.5, 0.5); LY = leafmat('birch', ('#c08c2c', '#e3b63f', '#f0cf62'), 0.6, 0.5, 0.45); RU = leafmat('rust', ('#7a3b1c', '#a85a26', '#c98238', '#8a7a34'), 0.7, 0.4); LT = leafmat('litter', ('#8a4a1e', '#c57a2a', '#e0ab42', '#a85526', '#d08a30'), 3.5, 0.25)
    # turf, thin on the track, long and pale along the walls
    n = int(64000 * q_); x = rs.uniform(-13, 13, n); z = rs.uniform(-23, 21, n); P = np.stack([x, 0 * x, z], 1).astype(np.float32); den = ss(-0.02, 0.35, paths(x, z)) * ss(0.02, 0.3, flags(x, z)) * ss(0.12, 0.4, river(x, z)); den = den * (0.60 + 0.5 * ss(-0.3, 0.4, fbm(P, 0.7, 3, 171))) + 0.10 * ss(-0.5, 0.2, paths(x, z)) * ss(0.12, 0.4, river(x, z)) * ss(0.0, 0.2, flags(x, z)); k = rs.uniform(size=n) < den; x, z = x[k], z[k]; h = at(x, z); e = edge(x, z); s = rs.uniform(0.6, 1.1, len(x)) * (1 + 1.2 * ss(0, 1, e)) * (0.8 + 0.6 * ss(-0.2, 0.5, fbm(np.stack([x, 0 * x, z], 1), 0.5, 3, 172)))
    scatter(coll_of('tufts', [tuft(i, 18, 0.105, 0.15) for i in range(9)], GR), np.stack([x, h - 0.01, z], 1), yaw(len(x)), s, rs.randint(0, 9, len(x)), 'grass')
    n = int(5200 * q_); x = rs.uniform(-13, 13, n); z = rs.uniform(-21, 24, n); e = edge(x, z); k = (river(x, z) > 0.18) & (paths(x, z) > 0.25) & (flags(x, z) > 0.2) & (rs.uniform(size=n) < np.where(e > -0.5, 0.75, 0.035 + 0.10 * ss(0.15, 0.4, fbm(np.stack([x, 0 * x, z], 1), 0.8, 2, 173)))); x, z = x[k], z[k]; e = e[k]; scatter(coll_of('straw', [tuft(i, 22, 0.30, 0.09, 0.009) for i in range(6)], ST), np.stack([x, at(x, z) - 0.02, z], 1), yaw(len(x)), rs.uniform(0.55, 1.1, len(x)) * np.where(e > -0.3, 1.0, 0.62), rs.randint(0, 6, len(x)), 'straw', 1)
    # leaves blown into drifts against the walls and down the banks
    n = int(62000 * q_); x = rs.uniform(-13, 13, n); z = rs.uniform(-23, 23, n); P = np.stack([x, 0 * x, z], 1).astype(np.float32); e = edge(x, z); dr = ss(0.05, 0.55, fbm(P, 0.6, 3, 175)); pr = 0.035 + 0.30 * dr * ss(-5.5, -0.4, e) + 0.70 * ss(-1.1, -0.1, e) * ss(1.5, 0.4, e) + 0.26 * ss(0.4, 1.5, e); k = (rs.uniform(size=n) < pr) & (river(x, z) > 0.04); x, z = x[k], z[k]; R = yaw(len(x)); R[:, 0] = rs.normal(size=len(x)) * 0.35; R[:, 1] = rs.normal(size=len(x)) * 0.35
    scatter(coll_of('litter', [(lambda q: (q[0] - V(0, 0, 0.04), q[1], np.repeat(q[2][:, None], 3, 1)))(leaf(0.085, 0.032 + 0.006 * i, 0.35, 0.3 - 0.2 * i, 3)) for i in range(4)], LT), np.stack([x, at(x, z) + 0.03 + 0.05 * ss(-0.6, 0, edge(x, z)) * rs.uniform(size=len(x)), z], 1), R, rs.uniform(0.7, 1.35, len(x)), rs.randint(0, 4, len(x)), 'litter')
    # walls laid dry, a fence where the wall gave out
    kb = props(['dry0', 'dry1', 'dry2', 'dry3', 'rail0', 'rail1'], S); P, R, I = [], [], []
    for sx in (-1, 1):
        for zz in np.arange(-15.6, 16.2, 2.0):
            if abs(zz) < 2.2: continue
            f = (sx > 0 and 4 < zz < 9) or (sx < 0 and -9.5 < zz < -5.5); P.append((sx * (9.44 + rs.uniform(-0.08, 0.08)), 0, zz + rs.uniform(-0.06, 0.06))); R.append((0, 0, math.pi / 2 * (1 if rs.uniform() < 0.5 else -1) + rs.uniform(-0.06, 0.06))); I.append(rs.randint(4, 6) if f else rs.choice([0, 0, 1, 1, 2, 2, 3]))
    for zz in (-16.8, 17.0):
        for xx in np.arange(-8.5, 8.6, 2.0):
            if (zz < 0 and abs(xx) < 1.9) or (zz > 0 and rs.uniform() < 0.12): continue
            P.append((xx, 0, zz + rs.uniform(-0.08, 0.08))); R.append((0, 0, rs.uniform(-0.05, 0.05))); I.append(rs.choice([0, 0, 1, 2, 3]))
    for xs, z0, z1 in ((-10.95, -13, -3.4), (10.9, 3.4, 13), (-10.9, 6.5, 15)):  # the next terrace up
        for zz in np.arange(z0, z1, 2.0): P.append((xs + rs.uniform(-0.12, 0.12), 0.5, zz)); R.append((0, 0, math.pi / 2 + rs.uniform(-0.1, 0.1))); I.append(rs.choice([0, 1, 2]))
    P = np.array(P, np.float32); P[:, 1] = at(P[:, 0], P[:, 2]) - 0.03; scatter(kb, P, R, np.full(len(P), 1.0), I, 'walls')
    rk = props([f'rockg{i}' for i in range(4)], S); P = []
    for (x_, z_, s_, i_) in [(-10.4, -14.8, .7, 0), (-10.4, 2.4, .85, 1), (10.5, 2.3, .8, 3), (10.3, -3.0, .85, 0), (-10.4, -2.5, .7, 2), (12.1, 9.0, .9, 2), (-12.0, 4.5, .9, 0), (9.95, -9.0, .5, 1), (10.4, 15.4, .8, 3), (-10.3, 15.8, .8, 1), (5.4, -18.6, .75, 0), (9.0, -17.8, .6, 2), (-3.2, -18.5, .7, 1), (-11.6, -17.4, .9, 3), (9.6, -19.6, .9, 3), (8.8, 1.05, .30, 0), (-8.7, -1.15, .34, 1), (7.75, -1.05, .30, 2), (2.6, 1.05, .33, 3), (-2.5, -1.1, .32, 0), (0.7, 0.45, .34, 1), (-1.3, -0.25, .28, 3), (3.2, -0.45, .30, 2), (-7.9, 0.45, .32, 3), (8.4, -0.1, .30, 1), (-8.9, 1.15, .30, 3), (1.6, -1.12, .24, 0), (-3.4, 1.1, .28, 2), (-0.3, 1.02, .22, 0), (3.9, 0.95, .2, 1), (-9.9, 0.1, .3, 2), (10.2, 0.6, .3, 0)]: P.append((x_, float(at(x_, z_)[0]) - 0.10 * s_, z_, s_, i_))
    P = np.array(P, np.float32); scatter(rk, P[:, :3], yaw(len(P)), P[:, 3], P[:, 4], 'rocks')
    n = 260; x = rs.uniform(-12.5, 12.5, n); z = rs.uniform(-21, 21, n); r = river(x, z); k = ((r > -0.5) & (r < 0.22) & (np.abs(np.abs(x) - 5.5) > 1.75)) | ((edge(x, z) > 0.5) & (rs.uniform(size=n) < 0.35)); x, z = x[k], z[k]; scatter(rk, np.stack([x, at(x, z) - 0.03, z], 1), yaw(len(x)), rs.uniform(0.07, 0.19, len(x)), rs.randint(0, 4, len(x)), 'stones')
    # bracken gone to rust, low bushes, pale reeds at the water
    n = 520; x = np.concatenate([rs.uniform(-13, 13, n), rs.uniform(9.9, 12.9, n) * rs.choice([-1, 1], n)]); z = np.concatenate([np.where(rs.uniform(size=n) < 0.72, rs.uniform(-21.4, -17.3, n), rs.uniform(17.6, 27, n)), rs.uniform(-20, 20, n)]); ok = (river(x, z) > 0.25) & ((np.abs(x) > 2.0) | (z > 0)) & (rs.uniform(size=2 * n) < np.where(z > 17, 0.05 + 0.5 * ss(8.5, 10.5, np.abs(x)), 0.62)) & (np.hypot(x + 7.2, z + 19.4) > 2.1); x, z = x[ok], z[ok]; y = at(x, z); ty = rs.uniform(size=len(x)); a = ty < 0.62; scatter(coll_of('fern', [fern(0.62 + 0.12 * i, 8 + i) for i in range(4)], RU), np.stack([x, y, z], 1)[a], yaw(a.sum()), rs.uniform(0.6, 1.15, a.sum()), rs.randint(0, 4, a.sum()), 'ferns', 1); a = ~a; scatter(coll_of('bush', [crown(230, 0.42, 0.10, 0.045, 0.8) for _ in range(3)], RU), np.stack([x, y + 0.15, z], 1)[a], yaw(a.sum()), rs.uniform(0.5, 1.2, a.sum()), rs.randint(0, 3, a.sum()), 'bush', 1)
    x = rs.uniform(-12.5, 12.5, 800); z = rs.choice([-1, 1], 800) * rs.uniform(0.75, 1.5, 800); r = river(x, z); k = (r > -0.28) & (r < 0.14) & ((np.abs(np.abs(x) - 5.5) > 1.95)) & (fbm(np.stack([x, 0 * x, z], 1), 0.8, 2, 181) > 0.12); x, z = x[k], z[k]; scatter(coll_of('reed', [reed(14 + 3 * i, 0.5 + 0.1 * i) for i in range(4)], ST), np.stack([x, np.maximum(at(x, z), -0.4), z], 1), yaw(len(x)), rs.uniform(0.6, 1.0, len(x)), rs.randint(0, 4, len(x)), 'reeds', 1)
    tile('bridgeT', S, -5.5, 0, 0, 0.0); tile('bridgeC', S, 5.5, 0, 0, 0.0)
    for k_, x_, z_, r_, s_ in (('cabin', -7.2, -19.5, 14, 1.12), ('logs', -4.55, -18.9, -8, 0.8), ('stook', -10.7, 9.8, 20, 1.0), ('stook', -11.2, 11.3, 130, 0.92), ('stook', -10.5, 12.7, 250, 1.0), ('cairn', 10.45, 5.6, 0, 1.5), ('cairn', -10.35, -10.6, 40, 1.3), ('cairn', 2.55, -18.3, 90, 1.1), ('logs', 10.75, 11.6, 82, 0.9), ('stook', -6.4, 19.6, 0, 1.05), ('stook', -3.3, 20.4, 80, 1.0), ('stook', 0.2, 19.5, 200, 1.0), ('stook', 3.5, 20.6, 300, 1.08), ('stook', 6.8, 19.7, 30, 0.95), ('stook', -8.4, 22.8, 60, 1.0), ('stook', -1.6, 23.2, 150, 1.0), ('stook', 5.0, 23.4, 10, 1.0)): tile(k_, S, x_, z_, r_, s=s_)
    # the back: grey crags, the goat gate, larches climbing into the light
    tile('cliffg0', S, -7.4, -22.0, 7, 0.0); tile('cliffg1', S, 7.2, -22.2, -6, -0.6); tile('cliffg1', S, -15.2, -21.0, 24, 0.0); tile('cliffg0', S, 15.2, -20.8, -22, 0.0); tile('gateh', S, 0, -20.2, 0, 0.95, s=1.0); meshobj('top', *grid_top(), GM)
    T = [(-12.3, -12.6, 0, .92), (12.7, -11.8, 1, 1.0), (12.7, -6.4, 0, .8), (12.6, 1.8, 2, .8), (-12.9, 0.6, 1, .95), (-12.7, 8.0, 2, .8), (12.6, 13.4, 0, .9), (-12.4, 16.6, 1, .9), (12.0, 19.8, 1, .8), (-10.9, -23.6, 2, .8), (-8.2, -25.0, 0, .85), (-4.1, -23.9, 1, .9), (-5.4, -27.6, 2, .85), (4.0, -24.2, 0, .8), (9.4, -24.6, 2, .8), (11.8, -23.6, 1, .9), (6.7, -27.9, 1, 1.0), (1.9, -28.8, 0, .9), (-1.7, -29.4, 2, .85), (-9.8, -29.0, 1, 1.0), (10.9, -28.8, 0, 1.0), (-12.9, -27.0, 0, .9), (13.0, -27.2, 2, .9)]
    P = np.array([(x_, float(at(x_, z_)[0]) - 0.15 if z_ > -21 else 3.7 + 0.12 * (-21.6 - z_), z_) for x_, z_, _, _ in T], np.float32); Rz = yaw(len(T)); Ss = np.array([q[3] for q in T], np.float32); Ii = np.array([q[2] for q in T]); scatter(props(['larch0', 'larch1', 'larch2'], S), P, Rz, Ss, Ii, 'larches'); sp = coll_of('spray', [spray(int(150 * (1 if SC > 0.6 else 0.6)), 0.36) for _ in range(5)], LG); CP, CS, CR = [], [], []
    for p, r, s, i in zip(P, Rz, Ss, Ii):
        Rm = ry(np.degrees(r[2]))
        for q in np.load(f'{R_}/props/larch{i}.npz')['tips']:
            for _ in range(2): CP.append(p + (Rm @ q[:3]) * s + rs.normal(size=3) * V(0.09, 0.05, 0.09)); CS.append(s * q[3] * rs.uniform(0.75, 1.15)); CR.append((rs.normal() * 0.25, rs.normal() * 0.25, r[2] + q[4] + rs.normal() * 0.6))
    scatter(sp, CP, CR, CS, rs.randint(0, 5, len(CP)), 'needles', 2)
    B = [(-10.9, -16.6, 0, .85), (11.6, 6.6, 1, .8), (-11.7, 13.9, 2, .8), (4.9, -20.0, 2, .55), (-11.9, -7.6, 1, .8)]; P = np.array([(x_, float(at(x_, z_)[0]) - 0.1, z_) for x_, z_, _, _ in B], np.float32); Rz = yaw(len(B)); Ss = np.array([q[3] for q in B], np.float32); Ii = np.array([q[2] for q in B]); scatter(props(['birch0', 'birch1', 'birch2'], S), P, Rz, Ss, Ii, 'birches'); CP, CS = [], []
    for p, r, s, i in zip(P, Rz, Ss, Ii):
        Rm = ry(np.degrees(r[2]))
        for q in np.load(f'{R_}/props/birch{i}.npz')['tips']:
            for _ in range(3): CP.append(p + (Rm @ q) * s + rs.normal(size=3) * V(0.2, 0.16, 0.2)); CS.append(s * rs.uniform(0.7, 1.25))
    scatter(coll_of('bleaf', [crown(170, 0.40, 0.085, 0.04, 0.85) for _ in range(4)], LY), CP, yaw(len(CP)), CS, rs.randint(0, 4, len(CP)), 'bleaf', 2)
    n = 190; x = rs.uniform(-13.5, 13.5, n); z = rs.uniform(-31, -22.0, n); k = np.abs(x) > 1.5 + 0.12 * (-21.9 - z); x, z = x[k], z[k]; b2 = coll_of('bush2', [crown(230, 0.42, 0.10, 0.045, 0.8) for _ in range(3)], RU); scatter(b2, np.stack([x, 3.8 + 0.12 * (-21.6 - z), z], 1), yaw(len(x)), rs.uniform(0.6, 1.4, len(x)), rs.randint(0, 3, len(x)), 'bushes', 1)
    n = 130; x = rs.uniform(-13.5, 13.5, n); x = x[(np.abs(x) > 2.3) & (np.abs(x - 7.3) > 0.85)]; scatter(b2, np.stack([x, 3.62 + rs.uniform(-0.25, 0.1, len(x)), -21.35 + rs.uniform(-0.45, 0.35, len(x))], 1), yaw(len(x)), rs.uniform(0.25, 0.7, len(x)), rs.randint(0, 3, len(x)), 'lipgreen', 1); fall_()
def grid_top():
    xs = np.linspace(-14, 14, 260, dtype=np.float32); t = np.linspace(0, 1, 110, dtype=np.float32) ** 1.5; X, T_ = np.meshgrid(xs, t); Q = np.stack([X.ravel(), 0 * X.ravel(), 0 * X.ravel()], 1); zf = -21.45 + 0.75 * fbm(Q, 0.55, 3, 195) + 0.22 * fbm(Q, 2.4, 2, 196)  # a lip that wanders, crumbles and rolls over
    Z_ = zf + T_.ravel() * (-33 - zf); P = np.stack([X.ravel(), 0 * X.ravel(), Z_], 1).astype(np.float32); d0 = zf - Z_; far = ss(0.6, 2.4, d0); w = np.abs(P[:, 0] - far * (0.55 * np.sin(Z_ * 0.8 + 1) + 0.6 * fbm(P, 0.5, 2, 197))) + 0.45 * fbm(P, 1.1, 3, 198); gap = ss(2.5, 1.0, w); lip = ss(0.32, 0.02, d0 + 0.2 * fbm(P, 2.2, 2, 199))
    y = 3.7 + 0.30 * fbm(P, 0.4, 3, 191) + 0.12 * (-21.6 - P[:, 2]) - 2.7 * gap - 0.85 * ss(0.36, 0.0, d0) ** 1.6; i = np.arange(X.size, dtype=np.int32).reshape(X.shape); f = np.stack([i[:-1, :-1], i[1:, :-1], i[1:, 1:], i[:-1, 1:]], -1).reshape(-1, 4); c = mix(H3('#6b5f33'), H3('#93773b'), m1(ss(-0.3, 0.4, fbm(P, 1.1, 3, 192)))); c = mix(c, H3('#a5632a'), m1(ss(0.1, 0.5, fbm(P, 1.9, 3, 193)) * 0.6)); c = mix(c, H3('#5a4630'), m1(np.maximum(lip * 0.9, gap * 0.4))); d = np.zeros((len(P), 4), np.float32); d[:, 0] = 0.95; return np.stack([P[:, 0], y, P[:, 2]], 1), f, c, d
def fall_():
    m = bpy.data.materials.new('fall'); b = nodes(m)[0]['Principled BSDF']; b.inputs['Base Color'].default_value = (0.7, 0.78, 0.82, 1); b.inputs['Roughness'].default_value = 0.35; u, v = np.meshgrid(np.linspace(-1, 1, 60), np.linspace(0, 1, 60)); w = 0.52 + 0.22 * v; x = 7.3 + u * w + 0.05 * np.sin(v * 9 + u * 3); y = 4.1 - 4.5 * v ** 1.35; z = -21.6 + 1.75 * v ** 0.5 + 0.08 * np.sin(u * 13) * (0.3 + v) - 0.22 * u * u; i = np.arange(3600, dtype=np.int32).reshape(60, 60); f = np.stack([i[:-1, :-1], i[1:, :-1], i[1:, 1:], i[:-1, 1:]], -1).reshape(-1, 4); o = meshobj('fall', np.stack([x.ravel(), y.ravel(), z.ravel()], 1), f, None, None, m); o.pass_index = 9
