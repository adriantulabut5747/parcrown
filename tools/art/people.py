# The people: big round heads, small bodies, thick boots. One body, dressed differently every time.
from sdf import *; from mats import *; from build import make
import sys
HC = (0, 0.95, 0)

def person(u, skin_m, top, leg, boot, glove, sleeve=None, fat=1.0, head=True, bare=False, hem=None):
    sleeve = sleeve or top; u.group('head', uv=1.25, dens=1.15); f = fat
    u.bone('hips', None, 0, 0.36, 0); u.bone('spine', 'hips', 0, 0.44, 0); u.bone('chest', 'spine', 0, 0.54, 0); u.bone('neck', 'chest', 0, 0.66, 0); u.bone('head', 'neck', 0, 0.71, 0)
    for s, m in (('L', 1), ('R', -1)):
        u.bone('arm' + s, 'chest', m * 0.155 * f, 0.625, 0); u.bone('fore' + s, 'arm' + s, m * 0.235 * f, 0.51, 0); u.bone('hand' + s, 'fore' + s, m * 0.285 * f, 0.39, 0.03); u.bone('w' + s, 'hand' + s, m * 0.295 * f, 0.355, 0.045)
        u.bone('leg' + s, 'hips', m * 0.082, 0.34, 0); u.bone('shin' + s, 'leg' + s, m * 0.095, 0.21, 0.01); u.bone('foot' + s, 'shin' + s, m * 0.1, 0.075, 0)
    u.add(ell((0, 0.4, 0), (0.145 * f, 0.1, 0.12 * f)), 'hips', hem or leg, k=0.03); u.add(ell((0, 0.5, 0), (0.145 * f, 0.13, 0.115 * f)), 'spine', top, k=0.06); u.add(ell((0, 0.595, -0.005), (0.16 * f, 0.105, 0.115 * f)), 'chest', top, k=0.06)
    u.add(cone((0, 0.62, 0), (0, 0.74, 0), 0.075, 0.07), 'neck', skin_m, k=0.03)
    u.both(cone((0.135 * f, 0.63, 0), (0.235 * f, 0.51, 0), 0.066, 0.055), 'armL', sleeve, k=0.045); u.both(cone((0.235 * f, 0.51, 0), (0.28 * f, 0.405, 0.028), 0.054, 0.046), 'foreL', skin_m if bare else sleeve, k=0.012)
    u.both(tor((0.274 * f, 0.418, 0.024), 0.034, 0.02, (0.4, -1, 0.25)), 'foreL', glove, k=0.01)
    u.both(ell((0.294 * f, 0.36, 0.042), (0.05, 0.056, 0.052)), 'handL', glove, k=0.01); u.both(cone((0.262 * f, 0.372, 0.07), (0.272 * f, 0.34, 0.098), 0.021, 0.018), 'handL', glove, k=0.012)
    for i in range(3): u.both(cone((0.318 * f, 0.38 - i * 0.026, 0.062), (0.296 * f, 0.376 - i * 0.026, 0.094), 0.02, 0.018), 'handL', glove, k=0.006)
    u.both(cone((0.075, 0.36, 0), (0.095, 0.21, 0.012), 0.082, 0.066), 'legL', leg, k=0.045); u.both(cone((0.095, 0.21, 0.012), (0.1, 0.1, 0), 0.064, 0.058), 'shinL', leg, k=0.03)
    boots(u, boot)
    if head: u.add(ell(HC, (0.285, 0.27, 0.275)), 'head', skin_m, g='head', k=0.02)

def boots(u, m, top=0.165, sole='#1a120c'):
    u.both(cyl((0.099, 0.075, -0.002), (0.098, top, 0.0), 0.07, 0.02, 0.073), 'shinL', m, k=0.015); u.both(tor((0.098, top, 0.0), 0.064, 0.016), 'shinL', m, k=0.008)
    u.both(ell((0.103, 0.058, 0.045), (0.074, 0.056, 0.105)).cut(half((0, 0.022, 0), (0, 1, 0)), 0.01), 'footL', m, k=0.025); u.both(ell((0.106, 0.055, 0.105), (0.066, 0.05, 0.058)).cut(half((0, 0.022, 0), (0, 1, 0)), 0.01), 'footL', m, k=0.02)
    u.both(ell((0.104, 0.026, 0.044), (0.074, 0.032, 0.118)).cut(half((0, 0.002, 0), (0, 1, 0)), 0.006), 'footL', leather(sole, 0.8), k=0.012)
    for i in range(3): u.both(cone((0.075, 0.1 + i * 0.024, 0.075 - i * 0.012), (0.128, 0.106 + i * 0.024, 0.075 - i * 0.012), 0.0085), 'shinL', cloth('#cbb489', weave=0), k=0.003)

def face(u, x=0.083, y=0.925, rx=0.027, ry=0.058, brow=None, mouth=None, blush=0.35, tilt=0, z0=0.1, lid=None, col='#0d0908', by=0.09, bw=0.055, bt=0.013, slant=0):
    # Two plain dark ovals, a spark of light in each. brow: colour and lift. mouth: (width, bend, y).
    c = hexc(col); hd = ell(HC, (0.285, 0.27, 0.275))
    def p(P, N, M):
        f = (P[:, 2] > z0) & (np.abs(hd(P)) < 0.012); ax = np.abs(P[:, 0]); s = np.sign(P[:, 0]); dx = ax - x; dy = P[:, 1] - y - tilt * dx
        q = np.sqrt((dx / rx) ** 2 + (dy / ry) ** 2); e = f & (q < 1); w = ss(1.0, 0.86, q) * f
        if blush: b = (np.exp(-(((ax - x * 1.62) / 0.055) ** 2 + ((P[:, 1] - y + 0.078) / 0.036) ** 2)) * f * blush); M.col[:] = mix(M.col, np.clip(M.col * V(1.25, 0.62, 0.55), 0, 1), m1(b))
        so = np.exp(-(np.maximum(q - 1, 0) / 0.35) ** 2) * f * 0.3; M.col[:] = M.col * (1 - m1(so))
        M.col[:] = mix(M.col, c * (1 + 1.6 * m1(ss(0.1, -1, dy / ry))), m1(w)); M.rough[:] = mix(M.rough, 0.1, w); M.h[:] = mix(M.h, 0.002 * (1 - np.clip(q, 0, 1) ** 2), w)
        lx = (P[:, 0] - s * x) + rx * 0.3; hl = f & ((lx / (rx * 0.4)) ** 2 + ((dy - ry * 0.42) / (ry * 0.24)) ** 2 < 1); M.col[hl] = V(1, 1, 1); M.glow[hl] = 0.5
        if brow is not None:
            t = np.clip(dx / bw, -1, 1); yy = P[:, 1] - (y + by - 0.016 * t * t + slant * t); d = np.sqrt((np.maximum(np.abs(dx) - bw, 0)) ** 2 + yy ** 2); wb = ss(bt, bt * 0.6, d) * f; M.col[:] = mix(M.col, hexc(brow), m1(wb)); M.h[:] = M.h + 0.004 * wb; M.rough[:] = mix(M.rough, 0.85, wb)
        if mouth is not None:
            mw, mb, my = mouth; yy = P[:, 1] - (my + mb * (P[:, 0] / mw) ** 2); d = np.sqrt(np.maximum(ax - mw, 0) ** 2 + yy ** 2); wm = ss(0.0095, 0.004, d) * f; M.col[:] = mix(M.col, hexc('#3a1712'), m1(wm)); M.h[:] = M.h - 0.003 * wm
    u.paints.append((p, ('head',)))

def band(y, rx_, rz_, h, t, cz=0.0, tiltx=0, rnd=0.008):  # a belt or hat band: an oval ring
    s = Shape(lambda P: np.maximum(np.abs((np.sqrt((P[:, 0] / rx_) ** 2 + ((P[:, 2] - cz) / rz_) ** 2) - 1) * min(rx_, rz_)) - t, np.abs(P[:, 1] - y) - h + rnd) - rnd, V(-rx_ - t * 2, y - h, cz - rz_ - t * 2), V(rx_ + t * 2, y + h, cz + rz_ + t * 2)); return s.turn(rx(tiltx), (0, y, cz)) if tiltx else s
def hband(rx_, ry_, rz_, y, h, t, c=(0, 0.955, 0), tilt=0, twist=0):  # a band that follows a round head
    R = rx(tilt) @ rz(twist); n = R @ V(0, 1, 0); o = V(0, y, 0); a = ell(c, (rx_ + t, ry_ + t, rz_ + t)); b = ell(c, (rx_ - 0.02, ry_ - 0.02, rz_ - 0.02))
    return Shape(lambda P: smax(smax(a(P), np.abs((P - o) @ n) - h, 0.012), -b(P), 0.002), V(-rx_ - t, y - h - 0.12, -rz_ - t), V(rx_ + t, y + h + 0.12, rz_ + t))
def strap(u, m, a, b, r=0.014, bone='chest', off=1.0, n=9, g='body', fat=1.0):  # a strap over the chest from the right hip to the left shoulder
    pts = []
    for t in np.linspace(0, 1, n):
        x = mix(a[0], b[0], t); y = mix(a[1], b[1], t); rx1, rz1 = (0.165 * fat, 0.125 * fat); z = np.sqrt(max(0.05, 1 - (x / rx1) ** 2)) * rz1 * off; pts.append((x, y, z, r))
    u.add(tube(pts, 3, flat=((0, 0, 1), 0.5)), bone, m, g=g, k=0.002); u.add(tube([(p[0], p[1], -p[2] * 1.0, r) for p in pts], 3, flat=((0, 0, 1), 0.5)), bone, m, g=g, k=0.002)
def pouch(u, c, s, m, bone='hips', R=None, g='body', flap='#3b2413', stud=True):
    u.add(box(c, s, 0.012, R), bone, m, g=g, k=0.004); c = V(*c); R = np.eye(3) if R is None else R; o = c + R @ V(0, s[1] * 0.45, s[2] * 0.35); u.add(box(o, (s[0] * 1.08, s[1] * 0.58, s[2] * 0.85), 0.01, R), bone, leather(flap), g=g, k=0.002)
    if stud: u.add(ell(c + R @ V(0, s[1] * 0.02, s[2] * 1.22), 0.0095), bone, gold(), g=g, k=0.001)
def cape(u, m, top=0.665, bot=0.14, w0=0.13, w1=0.24, z0=-0.105, z1=-0.27, th=0.011, bones=('cape1', 'cape2', 'cape3'), folds=5, amp=0.016, g='cape', bone='chest', rag=0.02, seed=3):
    ys = np.linspace(top, bot, len(bones) + 1); par = bone
    for i, b in enumerate(bones): t = i / len(bones); u.bone(b, par, 0, ys[i], mix(z0, z1, t ** 1.2)); par = b
    def f(P):
        t = np.clip((top - P[:, 1]) / (top - bot), -0.1, 1.2); w = mix(w0, w1, np.clip(t, 0, 1) ** 0.8); s = P[:, 0] / w; z = mix(z0, z1, np.clip(t, 0, 1.1) ** 1.25) + 0.09 * s * s * (0.6 + 0.4 * (1 - t)) + amp * (0.25 + t) * np.sin(s * folds * 1.7 + 0.8) + 0.4 * amp * np.sin(s * folds * 3.9 + 2 * t)
        rg = bot + rag * noise(np.stack([P[:, 0] * 1.0, 0 * P[:, 0], 0 * P[:, 0]], 1), 16, seed) + 0.02 * np.abs(s)
        d = np.abs(P[:, 2] - z) * 0.85 - th; return np.maximum(np.maximum(d, (np.abs(s) - 1) * w), np.maximum(P[:, 1] - top, rg - P[:, 1]))
    sh = Shape(f, V(-w1 - 0.02, bot - rag * 2, z1 - 0.07), V(w1 + 0.02, top + 0.02, z0 + 0.13), lambda P: np.clip((top - P[:, 1]) / (top - bot), 0, 0.999)); u.group(g, vox=0.0095, dens=0.8, uv=0.9); u.add(sh, list(bones), m, g=g, k=0); return sh
def tails(u, bone, base, d, m, n=2, L=0.22, w=0.03, names=('tail1', 'tail2'), g='tails', sp=0.04, seed=0):  # cloth ends that fly behind
    b = V(*base); d = nrm(d); par = bone; fl = V(0, 1, 0) if abs(d[1]) < 0.7 else V(0, 0, 1); fl = nrm(fl - d * float(fl @ d))  # flat across, never along, its own run
    for i, nm in enumerate(names): u.bone(nm, par, *(b + d * L * i / len(names))); par = nm
    u.group(g, vox=0.0085, uv=0.9)
    for i in range(n):
        s = (i - (n - 1) / 2); pts = []
        for t in np.linspace(0, 1, 5): q = b + d * L * t * (1 - 0.14 * (i % 2)) + V(s * sp * (0.3 + t) + 0.012 * np.sin(t * 5 + i * 2 + seed), 0.012 * np.sin(t * 6 + i + seed), 0); pts.append((*q, w * (0.62 + 0.5 * t) * (1 if t < 1 else 0.75)))
        u.add(tube(pts, 5, flat=(tuple(fl), 0.30)), list(names), m, g=g, k=0.004)
def katana(u, bone='wR', at=(-0.295, 0.355, 0.045), L=0.66, wrap=None, g='blade', d=1):
    x, y, z = at; u.group(g, vox=0.0052, uv=0.85, dens=1.6)
    c = [(x, y + 0.055 + t * L, z - 0.05 * t * t) for t in np.linspace(0, 1, 7)]
    out = [(p[2] - z + 0.021, p[1]) for p in c[:-1]] + [(c[-1][2] - z - 0.018, c[-1][1] + 0.03)] + [(p[2] - z - 0.021, p[1]) for p in c[::-1]]; out = [(a, b) for a, b in out]
    def f(P): d2 = poly2(P[:, 2] - z, P[:, 1], np.array(out, np.float32)); th = 0.0125 * np.clip(1 - ((P[:, 2] - z + 0.05 * np.clip((P[:, 1] - y - 0.075) / L, 0, 1) ** 2) / 0.021), 0.45, 1.25); return np.maximum(d2 + 0.003, np.abs(P[:, 0] - x) - th)
    edge = lambda P, N: ss(0.004, 0.012, P[:, 2] - z + 0.05 * np.clip((P[:, 1] - y - 0.075) / L, 0, 1) ** 2 + 0.003 * np.sin(P[:, 1] * 60))
    u.add(Shape(f, V(x - 0.024, y + 0.04, z - 0.1), V(x + 0.024, y + L + 0.13, z + 0.045)), bone, blend(metal('#a3adb9', 0.34, 0.2), metal('#eef4f9', 0.26, 0.0), edge), g=g, k=0)
    u.add(cyl((x, y + 0.062, z), (x, y + 0.078, z), 0.043, 0.005), bone, gold(), g=g, k=0.001); u.add(cyl((x, y - 0.11, z), (x, y + 0.064, z), 0.0185, 0.006), bone, wrap or cloth('#23202a', weave=0), g=g, k=0.001)
    for i in range(6): u.add(tor((x, y - 0.092 + i * 0.028, z), 0.0175, 0.006, (0.35 if i % 2 else -0.35, 1, 0.3)), bone, cloth('#8f2a22', weave=0), g=g, k=0.001)
    u.add(ell((x, y - 0.115, z), (0.022, 0.012, 0.022)), bone, gold(), g=g, k=0.001)
SK = dict(fair='#f0c39c', tan='#d79a6a', deep='#8a5230', warm='#e6ae82')

def masked():
    u = Unit('masked', tris=3300); C = '#2f343f'; hood = cloth(C, 0, fold=0.012, ffold=6, seed=2); dk = cloth('#23262f', 0, seed=4)
    person(u, skin(SK['fair']), cloth('#2b2f39', 64, seed=5, fold=0.01), cloth('#262933', 60, seed=6, fold=0.01), leather('#22201f', 0.6), leather('#17171b', 0.5))
    face(u, 0.082, 0.935, 0.026, 0.05, brow='#2b1a12', by=0.074, bw=0.045, slant=0.02, blush=0.15)
    slit = box((0, 0.94, 0.25), (0.19, 0.068, 0.16), 0.055); H = ell((0, 0.955, -0.005), (0.312, 0.298, 0.303)).disp(lambda P: 0.007 * np.sin(P[:, 1] * 58 + P[:, 0] * 14 + 3 * noise(P, 4, 2)) * ss(0.08, 0.14, np.abs(P[:, 1] - 0.94)), 0.02)
    u.add(H.cut(slit, 0.02), 'head', hood, g='head', k=0.0, soft=0.002); u.add(tor((0, 0.94, 0.0), 0.3, 0.018, (0, 0.15, 1)).keep(half((0, 0, 0.0), (0, 0, -1)), 0.01), 'head', hood, g='head', k=0.02)
    u.add(ell((0, 0.79, 0.035), (0.2, 0.09, 0.22)), 'head', hood, g='head', k=0.05); u.add(tor((0, 0.7, 0), 0.115, 0.045, (0, 1, 0.12)), 'neck', hood, k=0.03)
    def wound(P, N, M):  # turns of cloth: each laps over the next, with a lit fold and a shaded one, a stitched hem and frayed ends
        r = np.hypot(np.hypot(P[:, 0], P[:, 1] - 0.955), P[:, 2]); on = ss(0.285, 0.296, r) * (P[:, 1] > 0.74); q = P[:, 1] * 0.92 + 0.30 * P[:, 0] * np.sign(P[:, 2] + 0.02) * 0.6 + 0.10 * P[:, 2] + 0.012 * noise(P, 7, 3); t = q / 0.078; f = t - np.floor(t); k = np.floor(t)
        e = ss(0.16, 0.0, f); lit = ss(0.30, 0.17, f) * ss(0.12, 0.17, f); hem = ss(0.035, 0.0, np.abs(f - 0.30)) * (np.sin(np.arctan2(P[:, 0], P[:, 2]) * 130 + k * 2) > 0)
        c = np.clip(M.col * 1.35, 0, 1) * (1 + 0.16 * m1(np.sin(k * 2.7))); c = mix(c, c * 0.42, m1(e * on)); c = mix(c, np.clip(c * 1.7 + 0.02, 0, 1), m1(lit * on)); M.col[:] = mix(M.col, mix(c, np.clip(c * 2.0 + 0.03, 0, 1), m1(hem * on * 0.5)), m1(on)); M.h[:] = M.h + on * 0.004 * (ss(0.0, 0.2, f) - 0.6 * f)
    u.paints.append((wound, ('head',)))
    u.add(hband(0.312, 0.298, 0.303, 1.075, 0.05, 0.013, tilt=-7), 'head', teamcloth(1, weave=0, fold=0.008), g='head', k=0.0)
    u.group('plate', vox=0.0075); u.add(ell((0, 0.955, 0), (0.333, 0.32, 0.326)).keep(box((0, 1.07, 0.3), (0.115, 0.043, 0.2), 0.014, rx(-6)), 0.004).cut(ell((0, 0.955, 0), (0.317, 0.302, 0.31))), 'head', metal('#9aa5b4', 0.28, 0.5, (1, 0, 0)), g='plate', k=0)
    for s in (1, -1): u.add(ell((s * 0.088, 1.068, 0.306), 0.0115), 'head', metal('#dfe5ec', 0.25), g='plate', k=0.002)
    tails(u, 'head', (0.03, 1.03, -0.3), (0.12, -0.35, -1), teamcloth(1, weave=0, fold=0.004), 2, 0.36, 0.05)
    # The red and gold sash, in the side's colour, with its hanging ends.
    sash = teamcloth(0.95, weave=0, fold=0.008); u.add(band(0.415, 0.158, 0.137, 0.044, 0.014), 'hips', sash, k=0.006); u.add(band(0.415, 0.165, 0.144, 0.009, 0.014), 'hips', gold(0.35), k=0.002)
    tails(u, 'hips', (0.11, 0.4, -0.12), (0.12, -1, -0.12), sash, 2, 0.22, 0.03, ('sash1', 'sash2'), sp=0.05, seed=2)
    strap(u, leather('#3a2a1c'), (-0.13, 0.46), (0.12, 0.665), 0.017, off=1.03); u.add(ell((0.02, 0.585, 0.128), (0.026, 0.026, 0.012)), 'chest', gold(), k=0.001)
    for i in range(4): u.both(tor((0.098, 0.152 + i * 0.026, 0.005), 0.066 + 0.002 * i, 0.0135, (0.25 if i % 2 else -0.2, 1, 0.12)), 'shinL', cloth('#b3a07a', 90, seed=i), k=0.006)
    u.both(ell((0.27, 0.47, 0.035), (0.055, 0.075, 0.05)), 'foreL', leather('#2b2420', 0.5), k=0.02)
    u.group('scab', vox=0.009); u.add(tube([(-0.16, 0.36, -0.13, 0.027), (0.02, 0.56, -0.17, 0.027), (0.2, 0.78, -0.2, 0.025)], 4), 'chest', leather('#191518', 0.28, wear=0.15), g='scab', k=0.003)
    for t in (0.15, 0.55, 0.95): p = V(-0.16, 0.36, -0.13) * (1 - t) + V(0.2, 0.78, -0.2) * t; u.add(tor(p - V(0, 0, 0.004), 0.026, 0.0075, (0.36, 0.42, -0.07)), 'chest', gold(), g='scab', k=0.001)
    katana(u); return u

def fans():
    u = Unit('fans', tris=3400); hood = cloth('#5a2733', 0, fold=0.01, ffold=6, seed=1); lac = lambda s=0: leather('#7a1f22', 0.25, 30, s, 0.25); hair = fur('#2c1a14', '#0b0605', '#6b4534', (0, -1, -0.25), 16, 0.012, 0.5)
    person(u, skin(SK['fair'], '#f09a86'), cloth('#35222b', 64, seed=5), cloth('#2a2027', 60, seed=6), leather('#2c201c', 0.55), leather('#1c1618', 0.5)); face(u, 0.085, 0.935, 0.027, 0.054, brow='#24130e', by=0.082, bw=0.036, bt=0.009, slant=-0.008, blush=0.5)
    def lash(P, N, M):
        ax = np.abs(P[:, 0]); d = np.hypot((ax - 0.112) / 1.6, P[:, 1] - 0.972 - (ax - 0.112) * 0.7); w = ss(0.013, 0.007, d) * (P[:, 2] > 0.1); M.col[:] = mix(M.col, V(0.01, 0.006, 0.006), m1(w))
    u.paints.append((lash, ('head',)))
    slit = box((0, 0.94, 0.25), (0.198, 0.075, 0.16), 0.062); u.add(ell((0, 0.955, -0.005), (0.31, 0.298, 0.302)).disp(lambda P: 0.006 * np.sin(P[:, 1] * 52 - P[:, 0] * 16 + 3 * noise(P, 4, 7)) * ss(0.08, 0.14, np.abs(P[:, 1] - 0.94)), 0.02).cut(slit, 0.02), 'head', hood, g='head', k=0, soft=0.002)
    u.add(ell((0, 0.79, 0.035), (0.2, 0.09, 0.22)), 'head', hood, g='head', k=0.05); u.add(tor((0, 0.7, 0), 0.112, 0.042, (0, 1, 0.12)), 'neck', hood, k=0.03)
    def damask(P, N, M):
        r = np.hypot(np.hypot(P[:, 0], P[:, 1] - 0.955), P[:, 2]); on = ss(0.283, 0.294, r) * (P[:, 1] > 0.76) * ss(0.1, 0.05, P[:, 2] - 0.18 + 2.0 * (P[:, 1] < 1.0) * (P[:, 2] > 0.18)); la = np.arcsin(np.clip((P[:, 1] - 0.955) / np.maximum(r, 0.01), -1, 1)); lo = np.arctan2(P[:, 0], -P[:, 2]); H = 0.27; n = np.maximum(4, np.round(6.283 * np.cos(np.round(la / H) * H) / 0.52)); best = np.full(len(P), 9.0, np.float32); rid = np.zeros(len(P))
        for d in (0, 1):
            k = np.floor(la / H) + d; nn = np.maximum(4, np.round(6.283 * np.cos(k * H) / 0.50)); u_ = lo / 6.283 * nn + 0.5 * (k % 2); x = (u_ - np.round(u_)) * 6.283 / nn * np.cos(la); y = la - k * H + H * 0.95; rr = np.hypot(x, y) / (H * 1.02); ok = (rr < 1.0) & ((best > 1) | (d == 0)); rid = np.where(ok, k * 7 + np.round(u_), rid); best = np.where(ok, rr, best)
        b = best; ring = ss(0.05, 0.02, np.abs(b - 0.95)) + ss(0.04, 0.015, np.abs(b - 0.70)) * 0.8 + ss(0.035, 0.012, np.abs(b - 0.45)) * 0.7; ring = np.clip(ring, 0, 1) * on * (b < 1); g = (np.sin(rid * 12.9) > 0.86) * on
        c = M.col * (1 - 0.22 * m1(ss(0.7, 1.0, b) * on)); c = mix(c, np.clip(c * 1.75 + 0.03, 0, 1), m1(ring * 0.55)); c = mix(c, hexc('#d6a23e'), m1(ring * g * 0.9)); M.col[:] = c; M.h[:] = M.h + ring * 0.0025; M.rough[:] = M.rough - 0.2 * ring
    u.paints.append((damask, ('head',)))
    # A gold comb across the brow and a jewel.
    u.add(hband(0.312, 0.299, 0.303, 1.105, 0.05, 0.012, tilt=-9), 'head', teamcloth(1, weave=0, fold=0.008), g='head', k=0.0); u.group('plate', vox=0.0075); u.add(hband(0.31, 0.298, 0.302, 1.057, 0.013, 0.017, tilt=-9), 'head', gold(), g='plate', k=0.0); u.add(hband(0.31, 0.298, 0.302, 1.155, 0.008, 0.015, tilt=-9), 'head', gold(), g='plate', k=0.0); u.add(ell((0, 1.1, 0.29), (0.032, 0.036, 0.02)), 'head', glass('#8a0f1e', 0.08), g='plate', k=0.002); u.both(ell((0.06, 1.095, 0.282), (0.016, 0.02, 0.013)), 'head', gold(), g='plate', k=0.002)
    # Ponytail out of the hood.
    u.bone('pony1', 'head', 0, 1.13, -0.24); u.bone('pony2', 'pony1', 0, 1.06, -0.42); u.bone('pony3', 'pony2', 0, 0.86, -0.5); u.group('hair', vox=0.012)
    u.add(tube([(0, 1.1, -0.2, 0.05), (0, 1.19, -0.33, 0.062), (0.01, 1.08, -0.46, 0.075), (0.015, 0.88, -0.51, 0.066), (0.0, 0.7, -0.47, 0.035), (-0.01, 0.62, -0.42, 0.006)], 5), ['pony1', 'pony2', 'pony3'], hair, g='hair', k=0.02)
    for i in range(4): a = i * 1.7; u.add(cone((0.05 * np.cos(a), 0.92 - i * 0.05, -0.49 + 0.05 * np.sin(a)), (0.085 * np.cos(a), 0.76 - i * 0.05, -0.46 + 0.07 * np.sin(a)), 0.03, 0.004), 'pony3', hair, g='hair', k=0.02)
    u.add(tor((0, 1.16, -0.27), 0.052, 0.02, (0, 0.55, -1)), 'pony1', teamcloth(1, weave=0), g='hair', k=0.004)
    for s in (1, -1): u.add(tube([(s * 0.17, 1.02, 0.235, 0.028), (s * 0.215, 0.92, 0.215, 0.024), (s * 0.21, 0.81, 0.2, 0.006)], 4), 'head', hair, g='head', k=0.01)
    # Lamellar: rows of lacquered plates over the chest and shoulders and a skirt of them.
    u.group('arm', vox=0.0095, dens=1.2)
    for r in range(3):
        for i in range(9):
            a = -1.95 + i * 0.4875; R = ry(np.degrees(a)) ; q = V(np.sin(a) * 0.168, 0.635 - r * 0.052, np.cos(a) * 0.135); u.add(box(q, (0.036, 0.036, 0.011), 0.01, R @ rx(-12)), 'chest' if r < 2 else 'spine', lac(i + r * 9), g='arm', k=0.002)
    for i in range(10):
        a = i * 0.628 + 0.314; R = ry(np.degrees(a)); L = 'L' if np.sin(a) > 0 else 'R'; q = V(np.sin(a) * 0.178, 0.315, np.cos(a) * 0.155); u.add(box(q, (0.048, 0.07, 0.012), 0.012, R @ rx(-16)), ['hips'][0], lac(i), g='arm', k=0.002); u.add(box(q + R @ V(0, -0.062, 0.02), (0.05, 0.009, 0.013), 0.006, R @ rx(-16)), 'hips', gold(), g='arm', k=0.001)
    for r in range(3): u.both(ell((0.185 + r * 0.02, 0.655 - r * 0.036, 0), (0.078, 0.036, 0.082), rz(-34)), 'armL', lac(r), g='arm', k=0.003); u.both(tor((0.19 + r * 0.02, 0.64 - r * 0.036, 0), 0.066, 0.007, (-0.56, 0.83, 0)), 'armL', gold(), g='arm', k=0.001)
    sash = teamcloth(1, weave=0, fold=0.008); u.add(band(0.42, 0.166, 0.146, 0.034, 0.014), 'hips', sash, g='arm', k=0.004); tails(u, 'hips', (-0.1, 0.4, 0.13), (-0.1, -1, 0.1), sash, 2, 0.2, 0.026, ('sash1', 'sash2'), sp=0.045)
    # The big war fan, folded on her back, and the open one in her hand.
    u.group('fan', vox=0.0085, dens=1.3)
    for i in range(6): t = (i - 2.5) * 4.5; d = rz(-58 + t) @ V(0, 1, 0); a = V(-0.27, 0.335, -0.172 - i * 0.006); u.add(cone(a, a + d * 0.6, 0.012, 0.0165), 'chest', wood('#3a2018', '#160b08') if i % 2 else gold(0.35), g='fan', k=0.002)
    openfan(u, 'wR', (-0.295, 0.355, 0.045)); return u
def openfan(u, bone, at, g='fan', R0=0.33, ph=0):
    x, y, z = at
    def f(P):
        q = P - V(x, y, z); r = np.hypot(q[:, 0], q[:, 1]); a = np.arctan2(q[:, 0], q[:, 1]); pl = 0.0085 * (np.abs(((a * 7) % 2) - 1) * 2 - 1) * ss(0.05, 0.2, r); d = np.abs(q[:, 2] - pl) - 0.006
        return np.maximum(np.maximum(d, np.maximum(r - R0 - 0.01 * np.cos(a * 22), 0.1 - r)), (np.abs(a) - 1.25) * r)
    def m(P, N, s):
        q = P - V(x, y, z); r = np.hypot(q[:, 0], q[:, 1]); a = np.arctan2(q[:, 0], q[:, 1]); n = len(P); base = teamcloth(1.1, weave=0)(P, N, s); g1 = gold(0.3)(P, N, s); pa = plain('#f2e6cc', 0.8)(P, N, s)
        w = ss(0.012, 0.004, np.abs(r - R0 * 0.93)) + ss(0.01, 0.004, np.abs(r - R0 * 0.62)); sun = ss(0.055, 0.05, np.hypot(a * R0 * 0.78, r - R0 * 0.78)); w2 = ss(R0 * 0.62, R0 * 0.6, r)
        for k in ('h', 'rough', 'metal', 'team', 'glow'): setattr(base, k, mix(mix(getattr(base, k), getattr(pa, k), np.maximum(w2, sun)), getattr(g1, k), np.clip(w, 0, 1)))
        base.col = mix(mix(base.col, pa.col, m1(np.maximum(w2, sun))), g1.col, m1(np.clip(w, 0, 1))); return base
    u.add(Shape(f, V(x - R0, y - 0.02, z - 0.03), V(x + R0, y + R0 + 0.02, z + 0.03)), bone, m, g=g, k=0)
    for i in range(6): a = -1.22 + i * 0.488; d = V(np.sin(a), np.cos(a), 0); u.add(cone(V(x, y, z), V(x, y, z) + d * R0 * (1.03 if i in (0, 5) else 0.98), 0.011, 0.0085), bone, wood('#2a1712', '#0d0605') if i not in (0, 5) else gold(0.3), g=g, k=0.002)
    u.add(ell((x, y, z), (0.02, 0.02, 0.022)), bone, gold(), g=g, k=0.002)

def hatchet(u, bone='wR', at=(-0.295, 0.355, 0.045), g='blade', big=1.0):
    x, y, z = at; u.group(g, vox=0.008, dens=1.2); b = big
    u.add(tube([(x, y - 0.13, z + 0.014, 0.024), (x, y + 0.08, z, 0.021), (x, y + 0.27 * b, z + 0.006, 0.022)], 5), bone, wood('#b07a45', '#5a3a1e'), g=g, k=0.002)
    u.add(ext((x, y + 0.235 * b, z), [(-0.05, 0.03), (0.0, 0.032), (0.06, 0.048), (0.125, 0.085), (0.142, 0.03), (0.138, -0.04), (0.112, -0.078), (0.06, -0.03), (0, -0.026), (-0.05, -0.022)], 0.017, ry(-90), 0.008), bone, blend(iron(0.42, 0.5), metal('#eef3f7', 0.16, 0.05), lambda P, N: ss(0.095, 0.115, np.abs(P[:, 2] - z))), g=g, k=0.002)
    for i in range(3): u.add(tor((x, y - 0.03 - i * 0.022, z + 0.008), 0.019, 0.008, (0.2, 1, 0)), bone, teamcloth(0.95, weave=0), g=g, k=0.002)
def jaw(u, c, R, bone='hips', s=1.0, g='gear'):
    c = V(*c); u.group(g, vox=0.0085); st = iron(0.4, 0.6); n = R @ V(0, 1, 0); u.add(tor(c, 0.068 * s, 0.0105 * s, n), bone, st, g=g, k=0.002)
    for i in range(10): a = i * 0.6283; d = R @ V(np.cos(a), 0, np.sin(a)); u.add(cone(c + d * 0.066 * s, c + d * 0.047 * s + n * 0.032 * s, 0.0125 * s, 0.002), bone, metal('#d5dbe0', 0.25, 0.2), g=g, k=0.002)
    u.add(ell(c, 0.024 * s), bone, iron(0.6), g=g, k=0.002)

def trapper():
    u = Unit('trapper', tris=3500); coat = leather('#5b3c22', 0.62, 30, 2, 0.6); fc = '#d79a6a'
    person(u, skin(fc), coat, cloth('#4a4033', seed=6), leather('#3d2412', 0.5), leather('#2a1c12', 0.5), hem=coat); face(u, 0.084, 0.905, 0.026, 0.05, brow='#3a2213', by=0.078, bw=0.044, slant=0.01, blush=0.4)
    def stub(P, N, M):
        f = ss(0.86, 0.79, P[:, 1] - 0.35 * np.abs(P[:, 0]) * 0.4) * (P[:, 2] > -0.05); M.col[:] = mix(M.col, hexc('#4a2d1c'), m1(f * (0.45 + 0.35 * noise(P, 60, 2)))); M.h[:] = M.h + 0.0015 * f * noise(P, 90, 4)
    u.paints.append((stub, ('head',))); u.add(ell((0, 0.862, 0.275), (0.033, 0.03, 0.03)), 'head', skin(fc), g='head', k=0.02)
    mo = fur('#4a2a17', '#24120a', '#8a5a38', (1, -0.6, 0), 24, 0.008, 0.8)
    u.both(tube([(0.004, 0.832, 0.272, 0.026), (0.06, 0.815, 0.262, 0.026), (0.105, 0.782, 0.24, 0.007)], 5), 'head', mo, g='head', k=0.008); u.both(ell((0.284, 0.9, 0.0), (0.03, 0.055, 0.04)), 'head', skin(fc), g='head', k=0.01)
    nape(u, '#4a2a17', 0.9)
    # The hat: a wide brim bent by weather, a creased crown, the side's band, a feather.
    hat = leather('#6b4526', 0.7, 20, 5, 0.7)
    def brim(P):
        q = P - V(0, 1.055, -0.01); r = np.hypot(q[:, 0] / 1.0, q[:, 2] / 1.03); a = np.arctan2(q[:, 0], q[:, 2]); y = 0.12 * np.abs(np.sin(a)) ** 2 * ss(0.24, 0.45, r) - 0.055 * np.cos(a) ** 2 * ss(0.25, 0.5, r) * (np.cos(a) > 0) + 0.012 * np.sin(a * 3 + 1) * ss(0.25, 0.45, r) - 0.03 * r
        e = 0.405 + 0.012 * np.sin(a * 2 + 0.7) + 0.008 * np.sin(a * 5); return np.maximum((np.abs(q[:, 1] - y) - 0.014) * 0.85, r - e)
    u.add(Shape(brim, V(-0.5, 0.94, -0.52), V(0.5, 1.2, 0.5)), 'head', hat, g='head', k=0.0)
    crown = lathe((0, 1.05, -0.012), [(0, 0), (0.29, 0), (0.272, 0.1), (0.25, 0.2), (0.21, 0.255), (0, 0.265)], (0.0, 1, -0.06), 0.012).cut(ell((0, 1.37, -0.02), (0.06, 0.09, 0.22)), 0.05).cut(ell((0.2, 1.3, 0.17), (0.09, 0.1, 0.06), ry(40)), 0.05).cut(ell((-0.2, 1.3, 0.17), (0.09, 0.1, 0.06), ry(-40)), 0.05).warp(0.012, 5, 4)
    u.add(crown, 'head', hat, g='head', k=0.03); u.add(band(1.105, 0.289, 0.289, 0.032, 0.011, -0.012), 'head', teamcloth(1, weave=0, fold=0.004), g='head', k=0.003)
    u.group('gear', vox=0.0085); u.add(tube([(0.27, 1.09, -0.06, 0.012), (0.31, 1.2, -0.12, 0.036), (0.33, 1.32, -0.2, 0.036), (0.33, 1.43, -0.29, 0.008)], 5, flat=((0.9, 0.2, 0.3), 0.36)), 'head', quill(lambda P, N: mix(np.broadcast_to(hexc('#efe3cc'), (len(P), 3)), hexc('#a83424'), m1(ss(1.29, 1.34, P[:, 1]))), (0.28, 1.09, -0.06), (0.05, 0.34, -0.22), 0.034, 0.42, sym=False), g='gear', k=0.002)
    # Fur collar, the coat's skirt, belt, a trap on each hip, pouches, snowshoes on the back.
    for i in range(12): a = i * 0.5236; q = V(np.sin(a) * 0.135, 0.665 + 0.012 * np.cos(i * 2.1), np.cos(a) * 0.115); u.add(cone(q, q + V(np.sin(a) * 0.05, -0.035 - 0.012 * (i % 3), np.cos(a) * 0.045), 0.05, 0.018), 'chest', fur('#8a6a48', '#4a3421', '#cdb08a', (0, -1, 0), 26, 0.008), k=0.03)
    cape(u, coat, 0.4, 0.13, 0.15, 0.2, -0.085, -0.17, 0.013, ('cape1', 'cape2'), 4, 0.012, bone='hips', rag=0.012)
    for s in (1, -1): u.add(ext((s * 0.13, 0.33, 0.075), [(-0.055, 0.1), (0.05, 0.1), (0.07, -0.14), (-0.035, -0.125)] if s > 0 else [(-0.05, 0.1), (0.055, 0.1), (0.035, -0.125), (-0.07, -0.14)], 0.013, ry(s * 28) @ rx(-8), 0.006), ['legL' if s > 0 else 'legR'][0], coat, g='cape', k=0.004)
    u.add(band(0.415, 0.166, 0.144, 0.026, 0.013), 'hips', leather('#2b1a0e', 0.45), k=0.003); u.add(box((0, 0.415, 0.158), (0.032, 0.028, 0.009), 0.006).cut(box((0, 0.415, 0.165), (0.018, 0.014, 0.02), 0.003)), 'hips', bronze(), k=0.001)
    jaw(u, (0.19, 0.34, 0.06), rz(-78) @ ry(20)); jaw(u, (-0.185, 0.33, -0.02), rz(78)); pouch(u, (0.085, 0.36, 0.16), (0.035, 0.036, 0.02), leather('#7a4f2a')); pouch(u, (-0.09, 0.36, 0.155), (0.03, 0.03, 0.018), leather('#6b4526'))
    strap(u, leather('#33200f'), (-0.13, 0.45), (0.12, 0.665), 0.019, off=1.04)
    net = wood('#b88b52', '#6b4520')
    for s in (1, -1):
        c = V(s * 0.055, 0.55, -0.17 - 0.03 * (s > 0)); R = rz(s * 27)
        def loop(P, c=c, R=R): q = (P - c) @ R; d = np.abs(np.hypot(q[:, 0] / 0.42, q[:, 1]) - 0.23) * 0.6; return np.hypot(d, q[:, 2]) - 0.0125
        def web(P, c=c, R=R): q = (P - c) @ R; return np.maximum(np.abs(q[:, 2]) - 0.0085, (np.hypot(q[:, 0] / 0.42, q[:, 1]) - 0.235) * 0.42)
        def lace(P, N, s, c=c, R=R): q = (P - c) @ R; g1 = np.minimum(np.abs((q[:, 0] + q[:, 1]) % 0.05 - 0.025), np.abs((q[:, 0] - q[:, 1]) % 0.05 - 0.025)); w = ss(0.0085, 0.0045, g1); return Mat(len(P), mix(hexc('#22150c'), hexc('#e2c893') * (1 + 0.2 * m1(noise(P, 40, 2))), m1(w)), w * 0.004, 0.8)
        u.add(Shape(loop, c - 0.26, c + 0.26), 'chest', net, g='gear', k=0.002); u.add(Shape(web, c - V(0.25, 0.25, 0.02), c + V(0.25, 0.25, 0.02)), 'chest', lace, g='gear', k=0.001)
    hatchet(u); return u

def shields():
    u = Unit('shields', tris=3500); br = bronze(0.3, 0.55, 1, 0.0012); red = teamcloth(1, weave=0, fold=0.01)
    person(u, skin(SK['tan']), br, skin(SK['tan']), bronze(0.34, 0.6, 4), leather('#5a3418', 0.5), sleeve=skin(SK['tan']), bare=True, hem=leather('#4a2a16')); 
    # The helmet of old: one bronze shell, dark eyes, a nose guard, a tall crest.
    H = ell((0, 0.955, -0.005), (0.315, 0.31, 0.318)).join(lathe((0, 0.72, 0), [(0, 0), (0.25, -0.02), (0.29, 0.1), (0.27, 0.24), (0, 0.24)], r=0.01, sx=1.0), 0.05)
    def holes(P):
        ax = np.abs(P[:, 0]); y = P[:, 1]; eye = np.sqrt(((ax - 0.1) / 1.45) ** 2 + (y - 0.935 - 0.18 * (ax - 0.1)) ** 2) - 0.053; gap = np.maximum(np.abs(ax - 0.004) - 0.028 * ss(0.92, 0.72, y) - 0.012, y - 0.895); return np.maximum(smin(eye, gap, 0.03), 0.06 - P[:, 2])
    shell = H.cut(ell((0, 0.94, -0.005), (0.285, 0.275, 0.288)).cut(half((0, 0, 0.12), (0, 0, 1)), 0.03), 0.004).cut(Shape(holes, V(-0.4, 0.6, 0), V(0.4, 1.1, 0.5)), 0.008); u.add(shell, 'head', br, g='head', k=0, soft=0.002)
    u.paints.append((lambda P, N, M: M.col.__imul__(1 - 0.9 * m1((ell((0, 0.945, -0.005), (0.288, 0.278, 0.291))(P) < 0.004))), ('head',)))
    def eyes2(P, N, M):  # two small lights in the dark of the helmet
        d = np.hypot(np.abs(P[:, 0]) - 0.098, (P[:, 1] - 0.94) * 0.8); w = ss(0.022, 0.014, d) * (P[:, 2] > 0.2) * (ell((0, 0.95, 0), (0.29, 0.275, 0.28))(P) < 0.004); M.col[:] = mix(M.col, hexc('#ffd98a'), m1(w)); M.glow[:] = np.maximum(M.glow, 0.8 * w)
    u.paints.append((eyes2, ('head',)))
    rim = gold(0.25, 0.3); u.group('plate', vox=0.0085)
    for s in (1, -1): u.add(tube([(s * 0.012, 0.99, 0.328, 0.013), (s * 0.09, 1.012, 0.31, 0.015), (s * 0.185, 1.0, 0.262, 0.012), (s * 0.235, 0.95, 0.21, 0.006)], 5), 'head', rim, g='plate', k=0.004)
    u.add(tube([(0, 1.24, 0.12, 0.012), (0, 1.12, 0.285, 0.016), (0, 1.0, 0.329, 0.018), (0, 0.875, 0.34, 0.012)], 6), 'head', rim, g='plate', k=0.004); u.add(band(0.715, 0.262, 0.262, 0.014, 0.012), 'head', rim, g='plate', k=0.002)
    for i in range(14): a = i * 0.4488 + 0.22; u.add(ell((np.sin(a) * 0.276, 0.735, np.cos(a) * 0.276), 0.011), 'head', gold(), g='plate', k=0.001)
    u.group('crest', vox=0.0115); cr = [(0, 1.27, 0.235), (0, 1.375, 0.12), (0, 1.415, -0.04), (0, 1.36, -0.21), (0, 1.2, -0.34), (0, 0.98, -0.4), (0, 0.8, -0.41)]
    def crest(P):
        c = curve([(p[2], p[1]) for p in cr], 8); d = ((P[:, None, 2:0:-1] - c[None]) ** 2).sum(2); i = d.argmin(1); t = i / (len(c) - 1); r = 0.085 + 0.035 * np.sin(np.clip(t * 3.1, 0, 3.14)); th = 0.034 * (1 - 0.25 * t) + 0.006 * np.sin(t * 95); q = np.sqrt(d.min(1)); return np.maximum((q - r - 0.008 * np.sin(t * 95)) * 0.8, np.abs(P[:, 0]) - th) - 0.004
    cm = lambda P, N, s: (lambda M: (setattr(M, 'team', np.ones(len(P), np.float32)), M)[1])(fur('#b0b0b0', '#4a4a4a', '#ececec', lambda P, N: nrm(np.stack([0 * P[:, 0], P[:, 1] - 1.05, P[:, 2] + 0.05], 1)), 18, 0.008)(P, N, s))
    u.add(Shape(crest, V(-0.05, 0.66, -0.55), V(0.05, 1.55, 0.36)), 'head', cm, g='crest', k=0); u.add(tube([(p[0], p[1] - 0.07 if i < 4 else p[1], p[2] * (0.78 if i > 3 else 0.9), 0.026) for i, p in enumerate(cr)], 5), 'head', rim, g='crest', k=0.004)
    # Chest plate lines, leather straps, cape, greaves.
    u.add(ell((0, 0.6, 0.0), (0.172, 0.105, 0.132)), 'chest', br, k=0.03); u.both(ell((0.066, 0.615, 0.105), (0.07, 0.05, 0.035)), 'chest', br, k=0.02); u.add(band(0.425, 0.163, 0.14, 0.02, 0.012), 'hips', gold(0.3), k=0.003); u.both(ell((0.175, 0.65, 0), (0.075, 0.05, 0.08), rz(-25)), 'armL', br, k=0.01)
    u.group('skirt', vox=0.0095)
    for i in range(14):
        a = i * 0.4488; R = ry(np.degrees(a)); q = V(np.sin(a) * 0.17, 0.335, np.cos(a) * 0.145); u.add(box(q, (0.032, 0.085, 0.0125), 0.01, R @ rx(-13)), 'hips', leather('#7a4522' if i % 2 else '#66381b', 0.5, seed=i), g='skirt', k=0.002); u.add(ell(q + R @ V(0, -0.055, 0.028), 0.0145), 'hips', gold(), g='skirt', k=0.001)
    cape(u, red, 0.67, 0.13, 0.16, 0.25, -0.12, -0.29); u.both(ell((0.12, 0.665, 0.085), (0.026, 0.026, 0.015)), 'chest', gold(), k=0.002)
    # The round shield on the left arm, the short spear in the right hand.
    u.group('shield', vox=0.0095, dens=1.5, uv=1.25); C = V(0.31, 0.44, 0.165); n = nrm(V(0.16, 0.1, 1)); u.bone('shield', 'handL', *C)
    bx = nrm(np.cross(V(0, 1, 0), n)); by_ = np.cross(n, bx); DR = 0.29
    def mark(a, b, r):  # the raised bronze: a broad chevron with a ridge, an inner ring, short rays under the arms
        t = np.abs(b - 0.128 + np.abs(a) * 1.28) * 0.616; w = 0.030 + 0.012 * ss(0.03, 0.2, np.abs(a)); chev = np.maximum(t - w, np.maximum(r - 0.222, -0.155 - b)); ring_ = np.abs(r - 0.226) - 0.0075
        ray = np.maximum(np.abs(np.abs(a) - 0.052 + (b + 0.05) * 0.18) - 0.0085 - 0.05 * np.clip(-b - 0.07, 0, 0.1), np.maximum(b + 0.068, r - 0.205)); return chev, np.minimum(ring_, ray), t
    def sh(P):
        q = P - C; h = q @ n; a = q @ bx; b = q @ by_; r = np.hypot(a, b); c, o, t = mark(a, b, r); rel = 0.017 * ss(0.005, -0.006, c) * (1 - 0.3 * np.clip(t / 0.04, 0, 1)) + 0.009 * ss(0.004, -0.005, o); front = h - 0.075 * (1 - (r / DR) ** 2)
        return smin(np.maximum(np.maximum(front - 0.014 - rel, -front - 0.014), r - 0.275), np.hypot(r - 0.268, h - 0.004) - 0.026, 0.008)
    def shm(P, N, s):
        q = P - C; a = q @ bx; b = q @ by_; r = np.hypot(a, b); c, o, t = mark(a, b, r); f = (q @ n) - 0.075 * (1 - (r / DR) ** 2) > -0.004; A = leather('#cfcfcf', 0.42, 22, 3, 0.5, team=1)(P, N, s); D = wood('#5a3a20')(P, N, s); B = bronze(0.26, 0.4, 2)(P, N, s)
        e = np.minimum(c, o); w = np.maximum(ss(0.003, -0.003, e), ss(0.236, 0.243, r)); ao = ss(0.026, 0.0, e) * 0.5 + 0.55 * ss(0.205, 0.243, r); A.col *= 0.66 * (1 - 0.75 * m1(np.clip(ao, 0, 1))) * (1 + 0.18 * m1(noise(P, 7, 5))); w = np.where(f, w, 0.0)
        for k in ('h', 'rough', 'metal', 'team', 'glow'): setattr(A, k, np.where(f, mix(getattr(A, k), getattr(B, k), w), getattr(D, k)))
        A.col = np.where(m1(f), mix(A.col, B.col, m1(w)), D.col); return A
    u.add(Shape(sh, C - 0.33, C + 0.33), 'shield', shm, g='shield', k=0); u.add(ell(C + n * 0.088 - by_ * 0.012, (0.05, 0.034, 0.05), aim(n)), 'shield', gold(0.2, 0.25), g='shield', k=0.004); u.add(cone(C + n * 0.105 - by_ * 0.012, C + n * 0.155 - by_ * 0.012, 0.022, 0.004), 'shield', gold(0.2, 0.25), g='shield', k=0.012)
    for i in range(14): a = i * 0.4488; u.add(ell(C + (bx * np.cos(a) + by_ * np.sin(a)) * 0.27 + n * 0.02, 0.0145), 'shield', gold(), g='shield', k=0.001)
    spear(u, L=0.72); return u
def spear(u, bone='wR', at=(-0.295, 0.355, 0.045), L=0.8, g='blade', tm=True):
    x, y, z = at; u.group(g, vox=0.0085, dens=1.2); u.add(cyl((x, y - 0.32, z), (x, y + L, z), 0.0165, 0.006), bone, wood('#8a6238', '#4a2e16'), g=g, k=0.002)
    u.add(ext((x, y + L, z), [(-0.02, -0.02), (0.02, -0.02), (0.02, 0.02), (0.052, 0.055), (0.036, 0.13), (0.0, 0.235), (-0.036, 0.13), (-0.052, 0.055), (-0.02, 0.02)], 0.014, ry(-90), 0.006).disp(lambda P: 0.01 * np.clip(np.abs(P[:, 2] - z) / 0.05, 0, 1)), bone, blend(metal('#98a2ac', 0.25, 0.35), metal('#f0f5f8', 0.12, 0), lambda P, N: ss(0.02, 0.034, np.abs(P[:, 2] - z))), g=g, k=0.002)
    u.add(cyl((x, y + L - 0.06, z), (x, y + L + 0.015, z), 0.024, 0.005), bone, gold(), g=g, k=0.001); u.add(cone((x, y - 0.31, z), (x, y - 0.38, z), 0.021, 0.005), bone, iron(), g=g, k=0.002)
    for i in range(3): u.add(cone((x, y + L - 0.075, z + 0.012), (x + 0.03 * (i - 1), y + L - 0.19 - 0.02 * (i % 2), z + 0.05), 0.017, 0.006), bone, teamcloth(1, weave=0), g=g, k=0.006)

CAMO = lambda a, b, c, f=7, sd=1: blend(blend(cloth(a, seed=sd), cloth(b, seed=sd + 1), lambda P, N: ss(0.02, 0.06, fbm(P, f, 2, sd))), cloth(c, seed=sd + 2), lambda P, N: ss(0.18, 0.21, fbm(P, f * 1.2, 2, sd + 9)))
def kit(u, fat=1.0, belt='#3a2a18', cross=True):
    u.add(band(0.415, 0.158 * fat, 0.136 * fat, 0.024, 0.013), 'hips', leather(belt, 0.5), k=0.003); u.add(box((0, 0.415, 0.151 * fat), (0.028, 0.026, 0.009), 0.006), 'hips', bronze(), k=0.001); fr = 0.15 * fat
    if cross: strap(u, cloth('#5d5b38', 40), (-0.13, 0.45), (0.115, 0.67), 0.019, off=1.04, fat=fat); strap(u, cloth('#54522f', 40), (0.13, 0.45), (-0.115, 0.67), 0.019, off=1.02, fat=fat)
def paintstripe(u, cols=('#4e5a32', '#2e3320'), y=0.845):  # stripes of field paint over the cheeks
    def p(P, N, M):
        f = (P[:, 2] > 0.1) * ss(0.045, 0.07, np.abs(P[:, 0])) * ss(0.2, 0.17, np.abs(P[:, 0])); n = 0.008 * noise(P, 30, 3)
        for i, c in enumerate(cols): w = ss(0.0165, 0.011, np.abs(P[:, 1] + n - y + i * 0.036)) * f * 0.8; M.col[:] = mix(M.col, hexc(c), m1(w))
    u.paints.append((p, ('head',)))
def ears(u, sk): u.both(ell((0.283, 0.915, -0.005), (0.032, 0.056, 0.042)), 'head', sk, g='head', k=0.01)
def neckerchief(u, m=None, y=0.675, fat=1.0):
    m = m or teamcloth(1, weave=0, fold=0.008); u.add(tor((0, y, 0), 0.105 * fat, 0.042, (0, 1, 0.16), (1.1, 1, 1)), 'neck', m, k=0.02); u.add(cone((0, y - 0.035, 0.125 * fat), (0.012, y - 0.15, 0.148 * fat), 0.05, 0.012), 'chest', m, k=0.03)
def crossbow(u, bone='wR', at=(-0.295, 0.355, 0.045), g='blade', S=1.0, rich=False):  # held level: it points up along y at rest, like every weapon
    x, y, z = at; u.group(g, vox=0.0085, dens=1.3); st = wood('#7d4f2b', '#3c2312') if not rich else wood('#4a1f16', '#1d0a07'); mt = iron(0.36, 0.4) if not rich else gold(0.24); k = S
    u.add(box((x, y + 0.1 * k, z), (0.021, 0.23 * k, 0.026), 0.01), bone, st, g=g, k=0.004); u.add(cone((x, y - 0.12 * k, z - 0.005), (x, y - 0.21 * k, z - 0.035), 0.03, 0.036), bone, st, g=g, k=0.02)
    pts = [(x - 0.25 * k, y + 0.185 * k, z + 0.01, 0.0135), (x - 0.15 * k, y + 0.275 * k, z + 0.01, 0.02), (x, y + 0.305 * k, z + 0.01, 0.026), (x + 0.15 * k, y + 0.275 * k, z + 0.01, 0.02), (x + 0.25 * k, y + 0.185 * k, z + 0.01, 0.0135)]
    u.add(tube(pts, 6), bone, mt, g=g, k=0.004)
    for s in (1, -1): u.add(cone((x + s * 0.25 * k, y + 0.185 * k, z + 0.012), (x, y + 0.03 * k, z + 0.03), 0.0085), bone, leather('#e9ddbd', 0.6), g=g, k=0.001); u.add(ell((x + s * 0.253 * k, y + 0.183 * k, z + 0.01), 0.02), bone, gold(), g=g, k=0.002)
    u.add(cyl((x, y + 0.03 * k, z + 0.035), (x, y + 0.36 * k, z + 0.035), 0.0095, 0.003), bone, wood('#d9b77f'), g=g, k=0.001); u.add(cone((x, y + 0.345 * k, z + 0.035), (x, y + 0.42 * k, z + 0.035), 0.021, 0.003), bone, metal('#dfe6ec', 0.2), g=g, k=0.002); u.add(box((x, y + 0.02 * k, z + 0.03), (0.024, 0.026, 0.018), 0.006), bone, mt, g=g, k=0.002)
    u.add(tor((x, y + 0.345 * k, z - 0.0), 0.036, 0.0085, (0, 0, 1)), bone, mt, g=g, k=0.002)
    if rich: u.add(ell((x, y + 0.29 * k, z + 0.045), (0.024, 0.024, 0.016)), bone, glass('#0f6a4a', 0.08), g=g, k=0.002)

def sergeant():
    u = Unit('sergeant', tris=3500); f = 1.06; sk = skin(SK['warm'], '#e0836a'); coat = cloth('#5b6138', seed=5, fold=0.008)
    person(u, sk, coat, cloth('#3d3a26', seed=6), leather('#2f1c0f', 0.28), leather('#e8dfcc', 0.6, wear=0.2), fat=f, hem=coat); face(u, 0.085, 0.9, 0.0255, 0.046, brow='#8f8a80', by=0.075, bw=0.052, bt=0.017, slant=0.016, blush=0.7); ears(u, sk); nape(u, '#a8a298')
    gy = fur('#a8a298', '#5f5a52', '#e6e1d6', (1, -0.8, 0), 24, 0.009)
    u.add(ell((0, 0.858, 0.277), (0.038, 0.034, 0.034)), 'head', sk, g='head', k=0.02); u.both(tube([(0.0, 0.825, 0.275, 0.034), (0.075, 0.81, 0.262, 0.036), (0.15, 0.83, 0.225, 0.022), (0.19, 0.875, 0.2, 0.006)], 5), 'head', gy, g='head', k=0.012); u.both(ell((0.258, 0.9, 0.07), (0.035, 0.085, 0.05)), 'head', gy, g='head', k=0.02)
    # Officer's cap: high front, gold cord, a badge.
    capm = cloth('#545a33', 0, seed=8, fold=0.006); u.add(band(1.045, 0.292, 0.288, 0.052, 0.013, -0.004, -5), 'head', teamcloth(0.95, weave=0), g='head', k=0.002)
    top = Shape(lambda P: (lambda q: smax(np.sqrt((q[:, 0] / 0.35) ** 2 + ((q[:, 2] + 0.01) / 0.34) ** 2 + (q[:, 1] / 0.095) ** 2) * 0.095 - 0.095, -q[:, 1] - 0.05, 0.02))((P - V(0, 1.185, 0.0)) @ rx(-16)), V(-0.4, 1.0, -0.4), V(0.4, 1.4, 0.42)); u.add(top, 'head', blend(capm, teamcloth(1, weave=0), lambda P, N: (lambda q: ss(0.80, 0.84, np.hypot(q[:, 0] / 0.35, (q[:, 2] + 0.01) / 0.34)) * ss(0.99, 0.965, np.hypot(q[:, 0] / 0.35, (q[:, 2] + 0.01) / 0.34)) * (q[:, 1] > 0))((P - V(0, 1.185, 0.0)) @ rx(-16))), g='head', k=0.05); u.add(lathe((0, 1.07, 0), [(0, 0), (0.29, 0), (0.335, 0.1), (0, 0.12)], (0, 1, 0.12), 0.01), 'head', capm, g='head', k=0.04)
    def visor(P): q = P - V(0, 1.062, 0.13); r = np.hypot(q[:, 0], q[:, 2] * 0.98); y = -0.26 * np.clip(r - 0.16, 0, 1) - 0.75 * q[:, 0] ** 2; return np.maximum(np.maximum(np.abs(q[:, 1] - y) * 0.8 - 0.012, r - 0.262), 0.06 - q[:, 2])
    u.add(Shape(visor, V(-0.3, 0.9, 0.17), V(0.3, 1.1, 0.44)), 'head', leather('#17120e', 0.2, wear=0.1), g='head', k=0.004)
    u.group('plate', vox=0.008); u.add(tube([(-0.262, 1.07, 0.15, 0.011), (-0.125, 1.068, 0.28, 0.013), (0, 1.066, 0.318, 0.013), (0.125, 1.068, 0.28, 0.013), (0.262, 1.07, 0.15, 0.011)], 5), 'head', gold(), g='plate', k=0.002); u.add(ext((0, 1.165, 0.335), [(0, 0.065), (0.02, 0.02), (0.062, 0.02), (0.028, -0.008), (0.04, -0.055), (0, -0.026), (-0.04, -0.055), (-0.028, -0.008), (-0.062, 0.02), (-0.02, 0.02)], 0.014, rx(-18), 0.005), 'head', gold(0.2, 0.2), g='plate', k=0.002); u.both(ell((0.262, 1.042, 0.15), 0.018), 'head', gold(), g='plate', k=0.002)
    kit(u, f, '#2a1a0f', False); strap(u, leather('#2a1a0f', 0.35), (0.13, 0.45), (-0.12, 0.67), 0.02, off=1.05, fat=f)
    for r in range(3):
        for s in (1, -1): u.add(ell((s * 0.045, 0.6 - r * 0.055, 0.125 - 0.004 * r), 0.0115), 'chest', gold(), k=0.001)
    for i, c in enumerate(('#b8322a', '#2f5fa8', '#d8a13a')): u.add(box((0.085 + i * 0.026, 0.605, 0.112 - i * 0.012), (0.012, 0.018, 0.008), 0.003, ry(22 + i * 8)), 'chest', plain(c, 0.7), k=0.001); u.add(ell((0.085 + i * 0.026, 0.572, 0.119 - i * 0.012), (0.0125, 0.0125, 0.007)), 'chest', gold(), k=0.001)
    # Epaulettes with fringes, coat skirts, a short team cape off one shoulder.
    u.group('ep', vox=0.0085); u.both(ell((0.185 * f, 0.672, 0), (0.075, 0.022, 0.066), rz(-16)), 'armL', gold(0.3), g='ep', k=0.004)
    for i in range(7): a = -1.2 + i * 0.4; u.both(cone((0.225 * f + 0.02 * np.cos(a), 0.655, 0.06 * np.sin(a)), (0.25 * f + 0.02 * np.cos(a), 0.6, 0.068 * np.sin(a)), 0.0125, 0.0105), 'armL', gold(0.35), g='ep', k=0.002)
    cape(u, teamcloth(1, weave=0, fold=0.01), 0.665, 0.24, 0.14, 0.2, -0.11, -0.22); 
    for s in (1, -1): u.add(ext((s * 0.12, 0.33, 0.075), [(-0.05, 0.08), (0.055, 0.08), (0.075, -0.09), (-0.05, -0.09)] if s > 0 else [(-0.055, 0.08), (0.05, 0.08), (0.05, -0.09), (-0.075, -0.09)], 0.013, ry(s * 26) @ rx(-10), 0.006), 'legL' if s > 0 else 'legR', coat, g='cape', k=0.004)
    # A sabre.
    x, y, z = -0.295 * f, 0.355, 0.045; u.group('blade', vox=0.0078, dens=1.3)
    def sab(P): t = np.clip((P[:, 1] - y - 0.07) / 0.5, 0, 1.2); q = P[:, 2] - z - 0.16 * t * t + 0.02; w = 0.022 * (1 - 0.75 * ss(0.75, 1.15, t)); return np.maximum(np.maximum(np.abs(q) - w, np.abs(P[:, 0] - x) - 0.0095 * np.clip(1 + q / 0.03, 0.4, 1.2)), np.maximum(y + 0.07 - P[:, 1], P[:, 1] - y - 0.63)) * 0.9
    u.add(Shape(sab, V(x - 0.02, y + 0.06, z - 0.05), V(x + 0.02, y + 0.65, z + 0.24)), 'wR', metal('#dfe6ec', 0.16, 0.12), g='blade', k=0); u.add(cyl((x, y - 0.075, z), (x, y + 0.06, z), 0.018, 0.005), 'wR', leather('#20140e', 0.4), g='blade', k=0.001); u.add(tube([(x, y + 0.062, z - 0.035, 0.012), (x, y + 0.05, z + 0.07, 0.014), (x, y - 0.02, z + 0.08, 0.012), (x, y - 0.085, z + 0.012, 0.013)], 5), 'wR', gold(), g='blade', k=0.003)
    for i in range(2): u.add(cone((x, y - 0.085, z), (x + 0.02 * (i * 2 - 1), y - 0.17, z), 0.012, 0.018), 'wR', teamcloth(1, weave=0), g='blade', k=0.004)
    return u

def nape(u, c, y=0.93):  # short hair round the back of a head
    h = fur(c, None, None, (0, -1, 0), 26, 0.008); u.add(ell((0, y, -0.055), (0.29, 0.215, 0.24)).cut(half((0, 0.99, 0.1), (0, 0.25, -1)), 0.02), 'head', h, g='head', k=0.012); u.both(ell((0.262, 0.93, 0.06), (0.032, 0.07, 0.035)), 'head', h, g='head', k=0.012)
def kennel():
    u = Unit('kennel', tris=3500); f = 1.16; sk = skin(SK['deep'], '#a8583a'); cam = CAMO('#6f6a40', '#4b4a2c', '#8f8357')
    person(u, sk, cam, CAMO('#5a5636', '#3d3c26', '#77704a', sd=5), leather('#4a2c16', 0.5), leather('#3a2413', 0.55), fat=f, hem=cam); face(u, 0.086, 0.918, 0.0275, 0.05, brow='#1c100a', by=0.066, bw=0.05, bt=0.015, slant=0.006, blush=0.25); ears(u, sk)
    # A short dark beard, trimmed square, going grey at the chin, and a broad nose.
    bd = blend(fur('#2c1b12', '#0e0705', '#5f402b', lambda P, N: nrm(np.stack([P[:, 0] * 1.4, -1 + 0 * P[:, 0], 0.2 + 0 * P[:, 0]], 1)), 25, 0.009, 0.75), fur('#8c8177', '#4a4038', '#c9beb0', (0, -1, 0.2), 25, 0.009, 0.75), lambda P, N: 0.75 * ss(0.075, 0.03, np.abs(P[:, 0]) + 0.02 * noise(P, 16, 3)) * ss(0.79, 0.74, P[:, 1]))
    u.add(ell((0, 0.795, 0.09), (0.272, 0.132, 0.21)).cut(ell((0, 0.962, 0.25), (0.2, 0.152, 0.17)), 0.03), 'head', bd, g='head', k=0.014); u.both(ell((0.268, 0.86, 0.05), (0.035, 0.1, 0.06)), 'head', bd, g='head', k=0.02)
    u.both(tube([(0.0, 0.822, 0.292, 0.02), (0.05, 0.815, 0.288, 0.023), (0.105, 0.79, 0.268, 0.013), (0.13, 0.765, 0.25, 0.005)], 5), 'head', bd, g='head', k=0.01); u.add(ell((0, 0.862, 0.285), (0.047, 0.036, 0.036)), 'head', sk, g='head', k=0.02); nape(u, '#1c100a')
    # A field cap turned a little, stitched panels, goggles.
    capm = blend(cloth('#7a7347', 0, seed=5), cloth('#565431', 0, seed=6), lambda P, N: ss(0.02, 0.06, fbm(P, 6, 2, 12))); u.add(ell((0, 0.985, -0.01), (0.31, 0.29, 0.303)).cut(half((0, 1.045, 0), (0, 1, 0.105)), 0.012), 'head', capm, g='head', k=0.0, soft=0.002); u.add(hband(0.308, 0.29, 0.302, 1.045, 0.026, 0.013, (0, 0.985, -0.01), 6), 'head', teamcloth(0.95, weave=0), g='head', k=0.002)
    def visor(P): q = (P - V(0.03, 1.062, 0.12)) @ ry(12); r = np.hypot(q[:, 0], q[:, 2] * 0.92); y = 0.02 * np.clip(r - 0.15, 0, 1) - 0.75 * q[:, 0] ** 2; return np.maximum(np.maximum(np.abs(q[:, 1] - y) * 0.85 - 0.013, r - 0.255), 0.09 - q[:, 2])
    u.add(Shape(visor, V(-0.3, 0.9, 0.14), V(0.36, 1.1, 0.5)), 'head', capm, g='head', k=0.006); u.add(ell((0, 1.272, -0.01), (0.026, 0.014, 0.026)), 'head', capm, g='head', k=0.004)
    kit(u, f); neckerchief(u, fat=1.1)
    # Thick bite sleeve on the left arm, wrapped and chewed.
    jute = cloth('#b49a68', 30, 0.003, 0.01, 20, 0.95, wear=0.6)
    u.add(cone((0.24 * f, 0.525, 0), (0.285 * f, 0.4, 0.028), 0.088, 0.082), 'foreL', jute, k=0.01)
    for i in range(4): t = i / 3; u.add(tor((mix(0.242, 0.283, t) * f, mix(0.52, 0.41, t), 0.026 * t), 0.084, 0.0125, (0.4, -1, 0.25)), 'foreL', leather('#5a3b20'), k=0.004)
    # Whistle on a cord, a coil of leash, treats.
    u.group('gear', vox=0.0085); u.add(tube([(-0.09, 0.665, 0.1, 0.006), (-0.055, 0.58, 0.15, 0.006), (-0.02, 0.535, 0.163, 0.006)], 4), 'chest', leather('#d9b24a'), g='gear', k=0.001); u.add(cyl((-0.045, 0.52, 0.165), (0.015, 0.525, 0.168), 0.0165, 0.005), 'chest', gold(0.18, 0.1), g='gear', k=0.002); u.add(ell((-0.045, 0.515, 0.165), (0.022, 0.024, 0.02)), 'chest', gold(0.18, 0.1), g='gear', k=0.004)
    for i in range(4): u.add(tor((0.2 * f, 0.345 - 0.006 * i, 0.015 + 0.004 * i), 0.066 + 0.004 * (i % 2), 0.0105, (1, 0.12 * (i - 1.5), 0.1 * (i % 2))), 'hips', leather('#8a5a30', seed=i), g='gear', k=0.002)
    pouch(u, (-0.17 * f, 0.36, 0.06), (0.03, 0.042, 0.04), leather('#6a4a2a'), g='gear'); pouch(u, (-0.08, 0.36, 0.16), (0.034, 0.036, 0.022), leather('#7a5a34'), g='gear')
    # A catch pole: a stout staff with a loop.
    x, y, z = -0.295 * f, 0.355, 0.045; u.group('blade', vox=0.0085, dens=1.2); u.add(cyl((x, y - 0.26, z), (x, y + 0.5, z), 0.0205, 0.006), 'wR', wood('#7a5530'), g='blade', k=0.002); u.add(tor((x, y + 0.6, z), 0.082, 0.0125, (1, 0, 0.1), (1, 1.15, 1)), 'wR', iron(0.35), g='blade', k=0.004)
    for t in (-0.24, 0.03, 0.47): u.add(cyl((x, y + t - 0.022, z), (x, y + t + 0.022, z), 0.027, 0.005), 'wR', bronze() if t != 0.03 else teamcloth(1, weave=0), g='blade', k=0.001)
    return u

def xbow():
    u = Unit('xbow', tris=2800); sk = skin(SK['fair']); cam = CAMO('#5f6a3c', '#3f4a2a', '#7d8450'); person(u, sk, cam, cloth('#4a4a30', seed=6), leather('#4a2c16', 0.5), leather('#2a2018', 0.55), hem=cam)
    face(u, 0.084, 0.925, 0.0265, 0.054, brow='#5a3620', by=0.082, bw=0.04, bt=0.011, blush=0.6, mouth=(0.03, 0.012, 0.825)); ears(u, sk); nape(u, '#5a3620'); paintstripe(u); u.add(ell((0, 0.872, 0.277), (0.024, 0.02, 0.022)), 'head', sk, g='head', k=0.02)
    kn = lambda P, N, s: (lambda M, a: (setattr(M, 'h', 0.007 * np.abs(np.sin(a * 34)) + 0.0012 * noise(P, 60, 2)), setattr(M, 'col', M.col * (0.7 + 0.45 * m1(np.abs(np.sin(a * 34))))), M)[2])(cloth('#4c5a4a', 0, seed=3)(P, N, s), np.arctan2(P[:, 0], P[:, 2] + 0.02))
    u.add(ell((0, 0.99, -0.012), (0.312, 0.3, 0.305)).cut(half((0, 1.05, 0), (0, 1, 0.16)), 0.01), 'head', kn, g='head', k=0, soft=0.002); u.add(hband(0.316, 0.3, 0.309, 1.05, 0.044, 0.018, (0, 0.99, -0.012), 9), 'head', lambda P, N, s: (lambda M: (setattr(M, 'team', np.ones(len(P), np.float32)), setattr(M, 'col', np.broadcast_to(M.col.mean(1, keepdims=True) * 5.2, M.col.shape).copy()), M)[2])(kn(P, N, s)), g='head', k=0.003)
    u.add(ell((0, 1.3, -0.015), 0.055).disp(lambda P: 0.01 * noise(P, 30, 2)), 'head', fur('#d8d2bd', '#8f8a74', '#fffbe9', (0, 1, 0), 22, 0.01), g='head', k=0.01)
    kit(u); neckerchief(u); pouch(u, (0.09, 0.36, 0.15), (0.032, 0.034, 0.02), leather('#6a4a2a')); pouch(u, (-0.09, 0.36, 0.15), (0.032, 0.034, 0.02), leather('#6a4a2a'))
    u.group('gear', vox=0.009); a, b = V(-0.05, 0.44, -0.17), V(0.13, 0.68, -0.19); u.add(cyl(a, b, 0.058, 0.01, 0.066), 'chest', leather('#6b4424', 0.5), g='gear', k=0.002); u.add(cyl(b - (b - a) * 0.08, b + (b - a) * 0.02, 0.071, 0.006), 'chest', bronze(), g='gear', k=0.001); d = nrm(b - a)
    for i in range(5): t = i * 1.257; o = V(np.cos(t), 0, np.sin(t)) * 0.032; u.add(cyl(b + o, b + o + d * (0.09 + 0.02 * (i % 2)), 0.0085, 0.002), 'chest', wood('#d9b77f'), g='gear', k=0); u.add(box(b + o + d * (0.08 + 0.02 * (i % 2)), (0.018, 0.028, 0.005), 0.003, aim(d) @ ry(i * 50)), 'chest', plain('#f0e8d6'), g='gear', k=0.001)
    crossbow(u); return u

def lancer():
    u = Unit('lancer', tris=2800); sk = skin(SK['deep'], '#a8583a'); cam = CAMO('#7a7347', '#565431', '#93885a', sd=3); person(u, sk, cam, cloth('#54502f', seed=6), leather('#3d2412', 0.5), leather('#2a2018', 0.55), hem=cam)
    face(u, 0.084, 0.905, 0.0265, 0.052, brow='#1a0f0a', by=0.08, bw=0.045, slant=0.012, blush=0.3, mouth=(0.03, 0.008, 0.81)); ears(u, sk); nape(u, '#1a0f0a'); paintstripe(u, ('#6d7a45', '#23281a'), 0.835); u.add(ell((0, 0.85, 0.277), (0.03, 0.022, 0.024)), 'head', sk, g='head', k=0.02)
    hat = cloth('#8a7f50', 0, seed=8, fold=0.005)
    def brim(P): q = P - V(0, 1.045, 0); r = np.hypot(q[:, 0], q[:, 2]); a = np.arctan2(q[:, 0], q[:, 2]); y = -0.2 * np.clip(r - 0.27, 0, 1) + 0.022 * np.sin(a * 3 + 0.8) * ss(0.27, 0.45, r) + 0.07 * np.sin(a) ** 4 * ss(0.27, 0.45, r); return np.maximum((np.abs(q[:, 1] - y) - 0.0135) * 0.88, r - 0.432 - 0.012 * np.sin(a * 2))
    u.add(Shape(brim, V(-0.46, 0.96, -0.46), V(0.46, 1.13, 0.46)), 'head', hat, g='head', k=0); u.add(lathe((0, 1.045, 0), [(0, 0), (0.292, 0), (0.288, 0.09), (0.25, 0.185), (0.16, 0.235), (0, 0.245)], r=0.014), 'head', hat, g='head', k=0.03); u.add(band(1.095, 0.301, 0.301, 0.03, 0.011), 'head', teamcloth(1, weave=0), g='head', k=0.003)
    for s in (1, -1): u.both(ell((0.2, 1.17, 0.195 * s), 0.0125), 'head', bronze(), g='head', k=0.001)
    kit(u); neckerchief(u); pouch(u, (0.1, 0.36, 0.145), (0.032, 0.034, 0.02), leather('#6a4a2a')); u.group('gear', vox=0.009)
    for i in range(3): x = -0.07 + i * 0.045; u.add(cyl((x + 0.05, 0.36, -0.155 - 0.01 * i), (x - 0.03, 1.02 + 0.03 * i, -0.215 - 0.01 * i), 0.0125, 0.003), 'chest', wood('#8a6238'), g='gear', k=0); u.add(cone((x - 0.03, 1.02 + 0.03 * i, -0.215 - 0.01 * i), (x - 0.045, 1.14 + 0.03 * i, -0.225 - 0.01 * i), 0.026, 0.003), 'chest', metal('#d5dce2', 0.2), g='gear', k=0.002)
    u.add(box((0.0, 0.52, -0.165), (0.085, 0.03, 0.045), 0.012), 'chest', leather('#4a2f18'), g='gear', k=0.002); spear(u, L=0.62); return u

def henry():
    u = Unit('henry', tris=3900, tex=512); f = 1.3; sk = skin(SK['warm'], '#e8846a'); coat = cloth('#1f1c1a', 0, seed=5, fold=0.008)
    person(u, sk, coat, cloth('#191716', 0, seed=6), leather('#1c1511', 0.25), leather('#efe6d2', 0.6, wear=0.2), fat=f, hem=coat); face(u, 0.088, 0.925, 0.0265, 0.05, brow='#6b3f1d', by=0.08, bw=0.058, bt=0.019, slant=0.004, blush=0.9); ears(u, sk)
    bd = fur('#8a5226', '#472511', '#d39655', lambda P, N: nrm(np.stack([P[:, 0] * 1.2, -1 + 0 * P[:, 0], 0.25 + 0 * P[:, 0]], 1)), 15, 0.014, 0.75)
    u.add(ell((0, 0.852, 0.285), (0.045, 0.038, 0.038)), 'head', sk, g='head', k=0.02)
    beard = ell((0, 0.765, 0.13), (0.262, 0.165, 0.185)).cut(ell((0, 0.955, 0.24), (0.185, 0.145, 0.16)), 0.03); u.add(beard, 'head', bd, g='head', k=0.02); u.both(ell((0.262, 0.875, 0.045), (0.05, 0.11, 0.09)), 'head', bd, g='head', k=0.03)
    for i in range(9): a = -1.12 + i * 0.28; q = V(np.sin(a) * 0.2, 0.71 - 0.03 * np.cos(a), 0.12 + np.cos(a) * 0.13); u.add(cone(q, q + V(np.sin(a) * 0.045, -0.115 - 0.05 * np.cos(a * 1.4), 0.03 * np.cos(a)), 0.062, 0.008), 'head', bd, g='head', k=0.035)
    u.both(tube([(0.0, 0.822, 0.292, 0.036), (0.08, 0.8, 0.283, 0.04), (0.165, 0.815, 0.24, 0.026), (0.215, 0.865, 0.215, 0.006)], 5), 'head', fur('#a5662f', '#5a3216', '#e6b172', (1, -0.5, 0), 18, 0.011), g='head', k=0.012)
    u.add(ell((0, 0.95, -0.075), (0.297, 0.29, 0.25)).cut(half((0, 1.075, 0), (0, -1, 0)), 0.02), 'head', bd, g='head', k=0.02)
    # The crown: gold, five points, black velvet and jewels.
    u.group('crown', vox=0.0088, dens=1.25, uv=1.15); au = gold(0.2, 0.3, 3); CY = 1.06
    def cr(P):
        q = P - V(0, CY, -0.01); a = np.arctan2(q[:, 0], q[:, 2]); r = np.hypot(q[:, 0], q[:, 2]); h = q[:, 1]; R = 0.268 + 0.17 * np.clip(h, 0, 1); t = np.abs((((a / 6.2832) * 7) % 1) - 0.5) * 2; top = 0.075 + 0.135 * ss(0.05, 1.0, t) ** 1.6; return np.maximum(np.maximum(np.abs(r - R) - 0.0145, h - top), -h) * 0.8
    u.add(Shape(cr, V(-0.34, CY - 0.01, -0.35), V(0.34, CY + 0.23, 0.33)), 'head', au, g='crown', k=0); u.add(band(CY + 0.012, 0.272, 0.272, 0.017, 0.021, -0.01), 'head', au, g='crown', k=0.004); u.add(band(CY + 0.066, 0.281, 0.281, 0.008, 0.02, -0.01), 'head', au, g='crown', k=0.003)
    u.add(ell((0, CY + 0.05, -0.01), (0.27, 0.165, 0.27)), 'head', teamcloth(0.85, weave=0, fold=0.012), g='crown', k=0.0)
    for i in range(7):
        a = (i + 0.0) * 0.8976 ; R = 0.268 + 0.17 * 0.21; u.add(ell((np.sin(a) * R, CY + 0.218, np.cos(a) * R - 0.01), 0.0235), 'head', gold(0.12, 0.1), g='crown', k=0.003); b = a + 0.4488; u.add(ell((np.sin(b) * 0.295, CY + 0.039, np.cos(b) * 0.295 - 0.01), (0.021, 0.021, 0.021)), 'head', glass('#7a0d18' if i % 2 else '#0b5a40', 0.06), g='crown', k=0.001)
    # Fur collar with black flecks, gold front, belt, long robe in the side's colour.
    er = blend(fur('#efe8da', '#a89e8a', '#ffffff', (0, -1, 0), 22, 0.008), plain('#14110f', 0.8), lambda P, N: ss(0.3, 0.24, cells(P * V(1, 0.6, 1), 13, 4)[0]))
    u.add(tor((0, 0.665, -0.01), 0.17, 0.068, (0, 1, 0.12), (1.12, 1, 0.92)), 'chest', er, k=0.02); cape(u, teamcloth(1.0, weave=0, fold=0.012), 0.66, 0.08, 0.2, 0.33, -0.13, -0.34, 0.015, folds=6, amp=0.02, rag=0.006); g = 'cape'
    def hem(P): return smax(np.abs(u.groups['cape']['parts'][0]['s'](P)) - 0.012, np.abs(P[:, 1] - 0.1) - 0.035, 0.01)
    u.add(Shape(hem, V(-0.38, 0.05, -0.45), V(0.38, 0.15, -0.1)), 'cape3', er, g='cape', k=0.012)
    u.add(band(0.42, 0.158 * f, 0.138 * f, 0.03, 0.014), 'hips', leather('#120d0a', 0.3), k=0.003); u.add(box((0, 0.42, 0.152 * f), (0.046, 0.04, 0.011), 0.01), 'hips', au, k=0.001); u.add(ell((0, 0.42, 0.167 * f), (0.02, 0.018, 0.01)), 'hips', glass('#7a0d18'), k=0.001)
    for r in range(3):
        for s in (1, -1): u.add(ell((s * 0.055, 0.585 - r * 0.05, 0.142 + 0.006 * r), 0.0135), 'chest', au, k=0.001); u.add(cone((0, 0.585 - r * 0.05, 0.15 + 0.006 * r), (s * 0.05, 0.585 - r * 0.05, 0.145 + 0.006 * r), 0.006), 'chest', au, k=0.001)
    u.both(tor((0.27 * f, 0.425, 0.022), 0.047, 0.026, (0.4, -1, 0.25)), 'foreL', er, k=0.01)
    crossbow(u, at=(-0.295 * f, 0.355, 0.045), S=1.25, rich=True); return u
ALL = {k: v for k, v in globals().items() if k in ('masked', 'fans', 'trapper', 'shields', 'sergeant', 'kennel', 'xbow', 'lancer', 'henry')}
if __name__ == '__main__':
    for n in sys.argv[1].split(','): make(ALL[n](), quick='quick' in sys.argv)
