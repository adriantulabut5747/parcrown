# Arena 1: Rootwater. A jungle river, old stone, warm morning light.
TEAM = ('#2c74e8', '#dd3a2c')
def LIGHT(p):
    if p != 'sun': sky('#8fbbe6', '#dfe3d6', '#3d4028', 1.05)
    else: w = bpy.data.worlds.new('w'); bpy.context.scene.world = w; nodes(w)[0]['Background'].inputs[1].default_value = 0
    if p != 'sky': sun((-0.62, 0.72, 0.30), 4.6, (1.0, 0.86, 0.66), 1.6)
def seg(x, z, pts):  # distance to a line through points
    d = np.full(len(x), 1e3, np.float32)
    for (a, b), (c, e) in zip(pts[:-1], pts[1:]): vx, vz = c - a, e - b; k = np.clip(((x - a) * vx + (z - b) * vz) / (vx * vx + vz * vz), 0, 1); d = np.minimum(d, np.hypot(x - a - k * vx, z - b - k * vz))
    return d
H3 = lambda s: hexc(s)
def river(x, z):  # 1 in the water: the river across, and the stream that feeds it from the falls
    P = np.stack([x, 0 * x, z], 1); w = 1.02 + 0.30 * noise(P, 0.45, 2) * ss(1.7, 2.6, np.abs(np.abs(x) - 5.5)) + 0.13 * noise(P, 1.5, 3) + 0.05 * noise(P, 4, 4); out = ss(9.0, 12.0, np.abs(x)); d = np.abs(z - out * 0.35 * np.sin(x)) - w - 0.35 * out
    d2 = seg(x, z, [(-6.3, -20.4), (-7.6, -19.4), (-9.9, -18.0), (-11.0, -14), (-10.8, -9), (-11.4, -4), (-11.6, 0)]) - 0.62 - 0.25 * noise(P, 0.8, 5) - 0.9 * ss(2.0, 0.5, np.hypot(x + 6.4, z + 19.4)); return smin(d, d2, 0.8)
def paths(x, z):
    P = np.stack([x, 0 * x, z], 1); wx, wz = x + (0.95 * noise(P, 0.23, 11) + 0.2 * noise(P, 1.1, 12)) * ss(1.6, 4.0, np.abs(z)), z + 0.4 * noise(P, 0.35, 13); d = 1e3 * np.ones(len(x), np.float32)
    for s in (1, -1):
        d = np.minimum(d, seg(wx, wz, [(s * 5.5, -9.5), (s * 5.35, -4), (s * 5.6, 0), (s * 5.4, 4), (s * 5.5, 9.5)]) - 0.86)
        for t in (1, -1): d = np.minimum(d, seg(wx, wz, [(s * 5.5, t * 9.5), (s * 5.0, t * 12.2), (s * 3.2, t * 13.6), (0, t * 13.8)]) - 0.62)
    for t in (1, -1): d = np.minimum(d, seg(wx, wz, [(0, t * 11), (0.3, t * 8.3), (-0.2, t * 6.2)]) - 0.4)
    return d + 0.42 * noise(P, 0.55, 16) + 0.18 * noise(P, 2.2, 14) + 0.09 * noise(P, 6, 15)
def flags(x, z):  # stone laid round the towers and an old round floor in each half
    P = np.stack([x, 0 * x, z], 1); d = np.full(len(x), 1e3, np.float32)
    for t in (1, -1):
        d = np.minimum(d, np.maximum(np.abs(x), np.abs(z - t * 13)) - 2.35)
        for s in (1, -1): d = np.minimum(d, np.hypot(x - s * 5.5, z - t * 9.5) - 1.95)
        d = np.minimum(d, np.hypot(x - 0.15 * t, z - t * 5.6) - 1.45)
    d = np.minimum(d, np.maximum(np.abs(x) - 1.5, np.abs(z + 17.6) - 2.0)); return d + 0.28 * noise(P, 0.9, 21) + 0.16 * noise(P, 2.8, 22)
def ground(x, z):
    n = len(x); P = np.stack([x, 0 * x, z], 1).astype(np.float32); rv, pt, fl = river(x, z), paths(x, z), flags(x, z); e = np.maximum(np.abs(x) - 9.35, np.maximum(z - 16.6, -z - 16.6)) + 0.25 * noise(P, 0.7, 31)
    f1, f2, f3 = fbm(P, 0.32, 4, 41), fbm(P, 1.4, 4, 42), noise(P, 9, 43); gr = noise(P, 26, 44)
    # grass land: quiet greens that drift, not one flat colour
    col = mix(H3('#5c6e3c'), H3('#74834a'), m1(ss(-0.45, 0.45, f1))); col = mix(col, H3('#4d6338'), m1(ss(0.05, 0.6, fbm(P, 0.55, 3, 45)) * 0.75)); col = mix(col, H3('#878550'), m1(ss(0.2, 0.65, f2) * 0.35)); col = col * (1 + 0.10 * m1(f3) + 0.08 * m1(gr)); h = 0.035 * f1 + 0.02 * f2 + 0.006 * f3; ro = np.full(n, 0.95, np.float32)
    # worn earth
    ea = mix(H3('#8f7650'), H3('#a88f66'), m1(ss(-0.4, 0.5, f2))); ea = mix(ea, H3('#6f5a3d'), m1(ss(0.1, 0.6, fbm(P, 0.9, 4, 46)) * 0.6)); ea = ea * (1 + 0.12 * m1(gr) + 0.08 * m1(f3)); a_, b_, cc = cells(P + 0.05 * f2[:, None], 7.5, 47); peb = ss(0.25, 0.45, b_ - a_) * (cc > 0.86); ea = mix(ea, H3('#b3a58a') * m1(0.8 + 0.4 * cc), m1(peb * 0.85)); w = ss(0.10, -0.16, pt); col = mix(col, ea, m1(w)); h = h * (1 - 0.5 * w) - 0.035 * w + 0.022 * peb * w + 0.012 * w * ridge(P, 3, 3, 48); rim = ss(0.22, 0.02, np.abs(pt - 0.03)); col = mix(col, H3('#5f5a36'), m1(rim * 0.45))
    # flagstones with grass in the joints, a few sunk or gone
    a_, b_, cc = cells(P * V(1, 1, 1.12) + 0.10 * np.stack([noise(P, 1.5, 51), 0 * x, noise(P, 1.5, 52)], 1), 1.75, 53); ed = b_ - a_; keep = (cc > 0.13) & (fl < -0.02 + 0.25 * (cc - 0.5)); j = ss(0.03, 0.10, ed + 0.02 * f3) * keep; sc = mix(H3('#7d7362'), H3('#a69a84'), m1(cc)); sc = sc * (1 + 0.14 * m1(ridge(P, 3.5, 4, 54)) + 0.10 * m1(gr)); a2, b2, _ = cells(P, 0.62, 55); crk = ss(0.035, 0.0, b2 - a2) * (cc > 0.5); sc = mix(sc, H3('#2e2a22'), m1(crk * 0.8)); mo = ss(0.15, 0.55, fbm(P, 1.1, 3, 56)) * 0.55; sc = mix(sc, H3('#6c7f46'), m1(mo)); base = mix(H3('#4c4c2e'), col, m1(0.45)); fw = ss(0.08, -0.05, fl); col = mix(col, base, m1(fw * (1 - j) * 0.85)); col = mix(col, sc, m1(j)); h = h * (1 - j) + j * (0.035 + 0.045 * (np.modf(cc * 7.3)[0] - 0.4) + 0.012 * ridge(P, 3.5, 4, 54) - 0.03 * crk); ro = mix(ro, 0.85, j)
    # rough land past the wall, climbing at the back
    o = ss(0.0, 1.8, e); back = ss(-17.5, -20.5, z); h = h + o * (0.25 + 0.55 * np.clip(f1 + 0.4, 0, 2)) * ss(1.2, 2.2, rv) + 0.06 * o * f2; h = h + back * ss(1.5, 2.6, np.abs(x)) * 0.35; col = mix(col, mix(H3('#46552f'), H3('#5d5236'), m1(ss(-0.2, 0.4, f2))), m1(o * 0.75))
    st = np.floor(np.clip((-z - 18.2) / 0.42, 0, 5)); s_ = (np.abs(x) < 1.55) & (z < -18.2); h = np.where(s_, 0.2 * (st + 1) + 0.02 * f2, h); stc = mix(H3('#80765f'), H3('#a89c84'), m1(np.modf(np.abs(np.sin(st * 9.7 + np.floor(x / 0.55) * 4.1)) * 7)[0])); fz = np.modf(np.clip((-z - 18.2) / 0.42, 0, 9))[0]; stc = stc * m1(np.where(fz < 0.12, 0.6, 1.0)); col = np.where(m1(s_), stc * (1 + 0.12 * m1(f3)), col)
    # the river: soft banks of stones and mud down to a pale bed
    b = ss(0.12, -0.55, rv); depth = 0.95 + 0.18 * f1 + 0.10 * noise(P, 1.6, 61); a_, b_, cc = cells(P + 0.08 * f2[:, None], 3.1, 62); sto = ss(0.06, 0.3, b_ - a_); bed = mix(H3('#6d6a4e'), H3('#a59a78'), m1(ss(-0.4, 0.5, f2))); bed = mix(bed, mix(H3('#5b5a4c'), H3('#9b957f'), m1(cc)), m1(sto * (cc > 0.45) * 0.9)); bank = ss(0.30, 0.02, rv) * ss(-0.5, -0.1, rv); col = mix(col, H3('#5d4f35'), m1(bank * 0.8)); col = mix(col, bed, m1(b)); h = mix(h, -depth + 0.13 * sto * (cc > 0.45), b); ro = mix(ro, 0.7, np.maximum(b, bank))
    return h.astype(np.float32), np.clip(col, 0.003, 1).astype(np.float32), ro.astype(np.float32)
def plant():
    S = fortmat('props'); GR = leafmat('grass', ('#46602f', '#62793e', '#788849', '#6f7f43'), 0.5, 0.25); LF = leafmat('leaf', ('#2f5228', '#4a7434', '#6d9440'), 0.8, 0.4); DL = leafmat('dark', ('#21441f', '#3a6530', '#578040'), 0.7, 0.35, 0.45); FL = leafmat('flower', ('#e9e2c8', '#f3d98a', '#ffffff'), 5, 0.3)
    # short turf over the field, thinned where feet have passed
    n = int(62000 * (1.0 if SC > 0.6 else 0.5)); x = rs.uniform(-13, 13, n); z = rs.uniform(-23, 21, n); P = np.stack([x, 0 * x, z], 1).astype(np.float32); den = ss(-0.02, 0.35, paths(x, z)) * ss(0.02, 0.3, flags(x, z)) * ss(0.12, 0.4, river(x, z)); den = den * (0.62 + 0.5 * ss(-0.3, 0.4, fbm(P, 0.7, 3, 71))) + 0.10 * ss(-0.5, 0.2, paths(x, z)) * ss(0.12, 0.4, river(x, z)) * ss(0.0, 0.2, flags(x, z)); k = rs.uniform(size=n) < den; x, z = x[k], z[k]; h = at(x, z); e = np.maximum(np.abs(x) - 9.3, np.abs(z) - 16.4); s = rs.uniform(0.6, 1.05, len(x)) * (1 + 1.3 * ss(0, 1, e)) * (0.8 + 0.5 * ss(-0.2, 0.5, fbm(np.stack([x, 0 * x, z], 1), 0.5, 3, 72)))
    G = coll_of('tufts', [tuft(i, 18, 0.105, 0.15) for i in range(9)], GR); scatter(G, np.stack([x, h - 0.01, z], 1), yaw(len(x)), s, rs.randint(0, 9, len(x)), 'grass')
    # tiny flowers and clover drifts, only at the sides
    n = 900; x = rs.uniform(-9.2, 9.2, n); z = rs.uniform(-16, 16, n); P = np.stack([x, 0 * x, z], 1); k = (fbm(P, 0.55, 2, 77) > 0.22) & (paths(x, z) > 0.4) & (flags(x, z) > 0.3) & (river(x, z) > 0.4) & (np.abs(x) > 7.0); x, z = x[k], z[k]; fv = many([put(leaf(0.035, 0.016, 0.2, 0.1, 2), ry(i * 72) @ rx(-15), (0, 0.09, 0)) for i in range(5)]); scatter(coll_of('fl', [fv], FL), np.stack([x, at(x, z), z], 1), yaw(len(x)), rs.uniform(0.8, 1.3, len(x)), np.zeros(len(x)), 'flowers')
    # the edge: broken wall, then ferns, rocks, roots and trees
    kb = props(['kerb0', 'kerb1', 'kerb2', 'kerb3'], S); P, R, I = [], [], []
    for sx in (-1, 1):
        for zz in np.arange(-15.5, 16, 2.02):
            if abs(zz) < 2.3 or rs.uniform() < 0.16: continue
            P.append((sx * (9.42 + rs.uniform(-0.09, 0.09)), 0, zz + rs.uniform(-0.1, 0.1))); R.append((0, 0, math.pi / 2 + rs.uniform(-0.07, 0.07))); I.append(rs.choice([0, 0, 1, 1, 2, 3]))
    for zz in (-16.7, 16.9):
        for xx in np.arange(-8.4, 8.5, 2.02):
            if (zz < 0 and abs(xx) < 2) or rs.uniform() < 0.2: continue
            P.append((xx, 0, zz + rs.uniform(-0.1, 0.1))); R.append((0, 0, rs.uniform(-0.06, 0.06))); I.append(rs.randint(0, 4))
    P = np.array(P, np.float32); P[:, 1] = at(P[:, 0], P[:, 2]) - 0.02; scatter(kb, P, R, np.full(len(P), 1.0), I, 'kerb')
    rk = props([f'rock{i}' for i in range(5)], S); P = []; 
    for (x_, z_, s_, i_) in [(-10.2, -13.5, .9, 0), (-10.4, 2.0, 1.0, 1), (10.4, 2.4, .95, 3), (10.6, -2.6, 1.05, 0), (-10.3, -2.2, .8, 2), (10.4, 8.5, .9, 2), (-10.6, 9.8, 1.1, 0), (10.6, -9.0, 1.0, 1), (10.3, 14.2, .9, 4), (-10.2, 15.0, 1, 1), (7.9, -18.2, 1.2, 0), (4.6, -18.6, .8, 2), (-4.4, -18.4, .7, 4), (-8.4, -17.6, .8, 3), (9.8, -16.6, 1.1, 1), (8.9, 1.25, .34, 0), (-8.6, -1.3, .36, 1), (7.75, -1.2, .28, 2), (2.7, 1.2, .3, 3), (-2.4, -1.22, .3, 0), (0.6, 0.55, .30, 1), (-1.2, -0.2, .24, 4), (3.1, -0.4, .26, 2), (-7.9, 0.5, .3, 3), (8.3, 0.1, .3, 1), (-8.8, 1.3, .3, 4), (1.7, -1.28, .22, 4), (-3.3, 1.25, .24, 2)]: P.append((x_, float(at(x_, z_)[0]) - 0.08 * s_, z_, s_, i_))
    P = np.array(P, np.float32); scatter(rk, P[:, :3], yaw(len(P)), P[:, 3], P[:, 4], 'rocks')
    n = 520; x = np.concatenate([rs.uniform(-13, 13, n), rs.uniform(9.7, 12.8, n // 2) * rs.choice([-1, 1], n // 2)]); z = np.concatenate([np.where(rs.uniform(size=n) < 0.5, rs.uniform(-21, -16.9, n), rs.uniform(17.0, 27, n)), rs.uniform(-20, 20, n // 2)]); ok = (river(x, z) > 0.25) & ((np.abs(x) > 2.1) | (z > 0)); x, z = x[ok], z[ok]; y = at(x, z); ty = rs.uniform(size=len(x)); 
    fc = coll_of('fern', [fern(0.7 + 0.12 * i, 8 + i) for i in range(4)], LF); a = ty < 0.45; scatter(fc, np.stack([x, y, z], 1)[a], yaw(a.sum()), rs.uniform(0.7, 1.25, a.sum()), rs.randint(0, 4, a.sum()), 'ferns', 1); bc = coll_of('broad', [broad(6 + i, 0.55 + 0.1 * i) for i in range(4)], DL); a = (ty >= 0.45) & (ty < 0.85); scatter(bc, np.stack([x, y, z], 1)[a], yaw(a.sum()), rs.uniform(0.6, 1.3, a.sum()), rs.randint(0, 4, a.sum()), 'broad', 1); a = ty > 0.975; scatter(props(['shroom'], S), np.stack([x, y, z], 1)[a], yaw(a.sum()), rs.uniform(0.5, 0.9, a.sum()), np.zeros(a.sum()), 'shroom')
    # reeds and pads at the banks
    x = rs.uniform(-12.5, 12.5, 900); z = rs.choice([-1, 1], 900) * rs.uniform(0.75, 1.5, 900); r = river(x, z); k = (r > -0.32) & (r < 0.12) & ((np.abs(np.abs(x) - 5.5) > 1.95)) & (fbm(np.stack([x, 0 * x, z], 1), 0.8, 2, 81) > 0.16); x, z = x[k], z[k]; scatter(coll_of('reed', [reed(12 + 3 * i, 0.55 + 0.1 * i) for i in range(4)], LF), np.stack([x, np.maximum(at(x, z), -0.4), z], 1), yaw(len(x)), rs.uniform(0.6, 1.0, len(x)), rs.randint(0, 4, len(x)), 'reeds', 1)
    x = rs.uniform(-12, 12, 240); z = rs.uniform(-0.85, 0.85, 240); k = (np.abs(np.abs(x) - 5.5) > 1.8) & (fbm(np.stack([x, 0 * x, z], 1), 0.6, 2, 83) > 0.18) & (river(x, z) < -0.25); x, z = x[k], z[k]; scatter(coll_of('pads', [pad(0.13 + 0.035 * i) for i in range(4)], leafmat('pad', ('#55793a', '#7a9a4a', '#94a854'), 1.2, 0.1, 0.35)), np.stack([x, np.full(len(x), -0.315), z], 1), yaw(len(x)), rs.uniform(0.7, 1.2, len(x)), rs.randint(0, 4, len(x)), 'pads')
    tile('bridgeL', S, -5.5, 0, 0, 0.0); tile('bridgeR', S, 5.5, 0, 180, 0.0)
    for k_, x_, z_, r_, s_ in (('statue_fox', -10.6, 5.4, 70, 1.0), ('statue_goat', 10.55, 5.0, -75, 1.0), ('statue_parrot', 10.7, -5.6, -60, 1.0), ('statue_snapper', 6.4, -18.3, -14, 1.25)): tile(k_, S, x_, z_, r_, s=s_)
    # the back: cliffs, a broken gate over the steps, forest above
    tile('cliff0', S, -6.8, -21.6, 6, -0.38, s=1.0); tile('cliff1', S, 6.9, -21.9, -7, -0.38); tile('cliff1', S, -14.5, -20.6, 22, -0.3); tile('cliff0', S, 14.6, -20.4, -24, -0.3); tile('arch', S, 0, -20.6, 0, 0.9, s=1.05)
    meshobj('top', *grid_top(), GMAT())
    tr = props(['tree0', 'tree1', 'tree2'], S); T = [(-12.6, -12.0, 0, .95), (12.6, -12.6, 1, .95), (12.9, 0.9, 2, 1.0), (-13.2, 6.8, 1, .95), (12.9, 11.6, 0, 1.0), (-12.6, 14.4, 2, 1.0), (-9.8, -23.6, 1, .8), (-3.9, -24.2, 0, .75), (4.4, -24.6, 2, .85), (10.2, -23.9, 0, .8), (3.3, -28.9, 1, .9), (-7.0, -28.4, 2, 1.0), (7.6, -29.0, 1, 1.0), (12.6, -28.4, 0, 1), (-12.8, -28.4, 0, 1)]
    P = np.array([(x_, float(at(x_, z_)[0]) - 0.15 if z_ > -21 else 3.5, z_) for x_, z_, _, _ in T], np.float32); Rz = yaw(len(T)); Ss = np.array([q[3] for q in T], np.float32); Ii = np.array([q[2] for q in T]); scatter(tr, P, Rz, Ss, Ii, 'trees'); cr = coll_of('crown', [crown(int(620 * (1.0 if SC > 0.6 else 0.6)), 1.0) for _ in range(4)], LF); cd = coll_of('crownd', [crown(620, 1.0) for _ in range(3)], DL); CP, CS = [], []
    for p, r, s, i in zip(P, Rz, Ss, Ii):
        tp = np.load(f'{R_}/props/tree{i}.npz')['tips']; Rm = ry(np.degrees(r[2])); 
        for q in tp:
            for _ in range(2): CP.append(p + (Rm @ q) * s + rs.normal(size=3) * V(0.45, 0.25, 0.45)); CS.append(s * rs.uniform(0.85, 1.35))
    CP, CS = np.array(CP, np.float32), np.array(CS, np.float32); h_ = rs.uniform(size=len(CP)) < 0.6; scatter(cr, CP[h_], yaw(h_.sum()), CS[h_], rs.randint(0, 4, h_.sum()), 'c1', 2); scatter(cd, CP[~h_], yaw((~h_).sum()), CS[~h_], rs.randint(0, 3, (~h_).sum()), 'c2', 2)
    n = 170; x = rs.uniform(-13.5, 13.5, n); z = rs.uniform(-31, -21.9, n); k = np.abs(x) > 1.6 + 0.12 * (-21.9 - z); x, z = x[k], z[k]; scatter(cd, np.stack([x, 3.55 + rs.uniform(0, 0.5, len(x)), z], 1), yaw(len(x)), rs.uniform(0.5, 1.1, len(x)), rs.randint(0, 3, len(x)), 'bushes', 1)
    n = 420; x = rs.uniform(-13.5, 13.5, n); x = x[(np.abs(x) > 2.3) & (np.abs(x + 6.35) > 1.25) & (fbm(np.stack([x, 0 * x, 0 * x], 1).astype(np.float32), 0.9, 2, 102) > rs.uniform(-0.25, 0.45, n))]; d_ = rs.uniform(0, 1, len(x)) ** 2 * 1.6; scatter(cd, np.stack([x, 3.42 - 0.35 * (d_ < 0.3) + rs.uniform(-0.2, 0.1, len(x)), lipz(x) + 0.12 - d_], 1), yaw(len(x)), 0.22 + 0.53 * rs.uniform(0, 1, len(x)) ** 1.7, rs.randint(0, 3, len(x)), 'lipgreen', 1)  # small growth breaks the lip
    n = 46; x = rs.uniform(-3.2, 3.2, n); z = rs.uniform(-35.5, -30.2, n) - 1.2 * np.exp(-x ** 2); e = [(10.2, -21.9, 3.95, .8), (10.9, -22.5, 4.1, 1.0), (11.2, -21.5, 3.6, .9), (10.7, -21.1, 3.3, .6), (-9.5, -21.8, 3.7, .8), (-9.2, -22.6, 4.0, .9), (-9.9, -21.2, 3.3, .6)]; e = np.array(e, np.float32)
    scatter(cd, np.concatenate([np.stack([x, 1.6 + np.abs(x) * 0.35 + rs.uniform(0, 0.7, n), z], 1), e[:, [0, 2, 1]]]), yaw(n + len(e)), np.concatenate([rs.uniform(0.9, 1.7, n), e[:, 3]]), rs.randint(0, 3, n + len(e)), 'shut', 1)  # the way through closes in leaves, and the ends of the cliff blocks are grown over
    # the high ground itself: grass, ferns and old paving stones on the way through
    n = 5200; x = rs.uniform(-12, 12, n) * rs.choice([1, .28], n); z = -21.7 - 9.5 * rs.uniform(0, 1, n) ** 1.4; y, gp = topy(x, z); k = (rs.uniform(size=n) > gp * 0.55) & (z < lipz(x) - 0.1); scatter(G, np.stack([x, y - 0.02, z], 1)[k], yaw(k.sum()), rs.uniform(0.9, 2.2, k.sum()), rs.randint(0, 9, k.sum()), 'topgrass')
    n = 230; x = rs.uniform(-11, 11, n) * rs.choice([1, .3], n); z = -22.0 - 9 * rs.uniform(0, 1, n) ** 1.3; y, gp = topy(x, z); k = (gp < 0.72) & (z < lipz(x) - 0.2); scatter(fc, np.stack([x, y, z], 1)[k], yaw(k.sum()), rs.uniform(0.6, 1.2, k.sum()), rs.randint(0, 4, k.sum()), 'topferns', 1)
    n = 34; z = -21.6 - 8.5 * np.linspace(0, 1, n) + rs.uniform(-0.1, 0.1, n); x = 0.55 * np.sin(z * 0.8 + 1) + rs.uniform(-0.75, 0.75, n); y, gp = topy(x, z); scatter(rk, np.stack([x, y - 0.10, z], 1), yaw(n), rs.uniform(0.22, 0.46, n), rs.randint(0, 5, n), 'topstones')
    # vines down the cliff
    x = rs.uniform(-11, 11, 700); x = x[np.abs(x) > 2.2]; scatter(coll_of('vine', [crown(26, 0.2, 0.09, 0.035, 1.6) for _ in range(3)], LF), np.stack([x, 3.75 - rs.uniform(0, 1, len(x)) ** 2 * 2.6 * (0.5 + 0.5 * np.sin(x * 2.3)), -20.75 + 0.25 * np.sin(x * 1.7) + 0.35], 1), yaw(len(x)), rs.uniform(0.7, 1.4, len(x)), rs.randint(0, 3, len(x)), 'vines', 1)
    fall_()
def GMAT(): return GM
def lipz(x):  # how far out the edge of the high ground stands
    Q = np.stack([x, 0 * x, 0 * x], 1).astype(np.float32); z = (-21.95 + 2.3 * fbm(Q, 0.34, 2, 95) + 0.8 * fbm(Q, 1.0, 2, 100) + 0.22 * fbm(Q, 2.4, 2, 96)).clip(-23.6, -20.6); w = np.exp(-((x - (-6.35)) / 1.5) ** 2); return z * (1 - w) - 21.6 * w  # level where the water goes over
def topy(x, z):  # height of the high ground, and how far a place lies on the way through
    x, z = np.asarray(x, np.float32), np.asarray(z, np.float32); P = np.stack([x, 0 * x, z], 1).astype(np.float32); d0 = lipz(x) - z; far = ss(0.6, 2.4, d0); w = np.abs(x - far * (0.55 * np.sin(z * 0.8 + 1) + 0.6 * fbm(P, 0.5, 2, 97))) + 0.45 * fbm(P, 1.1, 3, 98); gap = ss(2.5, 1.0, w)
    return 3.45 + 0.35 * fbm(P, 0.4, 3, 91) - 2.4 * gap * (1 - 0.36 * ss(1.2, 6.0, d0)) - 0.85 * ss(0.36, 0.0, d0) ** 1.6, gap
def grid_top():  # the land above the cliff, with a lip that wanders, crumbles and rolls over
    xs = np.linspace(-14, 14, 300, dtype=np.float32); t = np.linspace(0, 1, 170, dtype=np.float32) ** 1.5; X, T_ = np.meshgrid(xs, t); X = X.ravel(); zf = lipz(X); Z_ = zf + T_.ravel() * (-33 - zf); P = np.stack([X, 0 * X, Z_], 1).astype(np.float32); d0 = zf - Z_; y, gap = topy(X, Z_); lip = ss(0.32, 0.02, d0 + 0.2 * fbm(P, 2.2, 2, 99))
    i = np.arange(X.size, dtype=np.int32).reshape(170, 300); f = np.stack([i[:-1, :-1], i[1:, :-1], i[1:, 1:], i[:-1, 1:]], -1).reshape(-1, 4); f2 = fbm(P, 2.6, 3, 93); f3 = fbm(P, 7.0, 3, 94); c = mix(H3('#43542b'), H3('#66733c'), m1(ss(-0.3, 0.4, fbm(P, 1.1, 3, 92) + 0.4 * f2))); c = mix(c, H3('#4a4128'), m1(np.maximum(lip * 0.9, ss(0.35, 0.9, gap + 0.35 * f2) * 0.8))); c = c * m1(1 + 0.30 * f3 + 0.18 * f2); d = np.zeros((len(P), 4), np.float32); d[:, 0] = 0.95; return np.stack([X, y + 0.05 * f2 + 0.02 * f3, Z_], 1), f, np.clip(c, 0.003, 1), d
def fall_():  # the sheet of falling water (the game makes it move)
    m = bpy.data.materials.new('fall'); b = nodes(m)[0]['Principled BSDF']; b.inputs['Base Color'].default_value = (0.62, 0.78, 0.80, 1); b.inputs['Roughness'].default_value = 0.35; u, v = np.meshgrid(np.linspace(-1, 1, 60), np.linspace(0, 1, 60)); w = 0.95 + 0.2 * v; x = -6.35 + u * w + 0.05 * np.sin(v * 9 + u * 3); y = 3.75 - 4.2 * v ** 1.35; z = -21.4 + 1.55 * v ** 0.55 + 0.10 * np.sin(u * 13) * (0.3 + v) + 0.05 * np.sin(u * 31 + 2) - 0.25 * u * u; i = np.arange(3600, dtype=np.int32).reshape(60, 60); f = np.stack([i[:-1, :-1], i[1:, :-1], i[1:, 1:], i[:-1, 1:]], -1).reshape(-1, 4); o = meshobj('fall', np.stack([x.ravel(), y.ravel(), z.ravel()], 1), f, None, None, m); o.pass_index = 9
