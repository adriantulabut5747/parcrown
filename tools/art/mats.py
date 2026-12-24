# Materials, all painted by formula. Each returns what a surface is at points P with normals N: colour, relief (metres of a 1.5 m body),
# roughness, metal, team cloth, glow.
import numpy as np
from sdf import Mat, hexc, mix, ss, V, nrm
from noise import noise, fbm, ridge, cells, plume, tufts
m1 = lambda t: np.asarray(t, np.float32)[:, None]
def tone(P, c, lo, hi, f=5, s=0, o=3):  # a colour that wanders between darker and lighter
    n = fbm(P, f, o, s) * 1.6; return np.where(m1(n) > 0, mix(c, hi, m1(np.clip(n, 0, 1))), mix(c, lo, m1(np.clip(-n, 0, 1))))
def shade2(c, k): c = hexc(c); return np.clip(c * k, 0, 1)

def plain(c, rough=0.6, metal=0, team=0, glow=0, var=0.12):
    c = hexc(c)
    return lambda P, N, s: Mat(len(P), tone(P, c, c * (1 - var), np.clip(c * (1 + var), 0, 1)), 0, rough, metal, team, glow)

def fur(c, dark=None, tip=None, flow=(0, -0.4, -1), f=34, rel=0.006, rough=0.82, seed=0, part=None, clump=0.0, lock=1.0):
    c = hexc(c); dark = c * 0.42 if dark is None else hexc(dark); tip = np.clip(c * 1.5 + 0.02, 0, 1) if tip is None else hexc(tip)
    def g(P, N, s):
        d = flow(P, N) if callable(flow) else np.broadcast_to(nrm(flow), P.shape)
        d = nrm(d - N * (d * N).sum(1, keepdims=True))
        q = P + 0.02 * np.stack([noise(P, 9, seed), noise(P, 9, seed + 3), noise(P, 9, seed + 6)], 1)
        a = (q * d).sum(1, keepdims=True); q1 = q - d * a * 0.86; q2 = q - d * a * 0.8
        lk = noise(q2, f * 0.42, seed + 11); hair = noise(q1, f * 1.9, seed + 21); fine = noise(q1, f * 4.2, seed + 31)
        t = np.clip(lk * 1.0 + hair * 0.75 + fine * 0.35, -1, 1)
        big = fbm(P, 3.2, 2, seed + 41)
        col = np.where(m1(t) > 0, mix(c, tip, m1(t * 0.55)), mix(c, dark, m1(-t * 0.8))) * (1 + 0.22 * m1(big))
        relief = rel * (lk * 0.9 + hair * 0.6 + fine * 0.25)
        if clump: # locks that lie over each other: dark where one comes out from under the next, bright at the tip
            H, T, U, I = tufts(q, d, N, lock / f, 4.4 * lock / f, seed + 5); sh = np.clip(1.15 * T + 0.12 * (1 - U * U) * (T > 0), 0, 1); k = clump; lo = 0.46 + 0.26 * ss(0.35, 0.8, float(np.mean(c)))
            ti = m1(np.clip((T - 0.45) / 0.55, 0, 1) ** 1.5 * (0.55 + 0.45 * I)); base = mix(c, dark, m1(np.clip(-t, 0, 1) * 0.35)) * (1 + 0.14 * m1(big)) * (1 + 0.16 * m1(I - 0.5) + 0.12 * m1(hair) + 0.08 * m1(fine))
            loc = mix(base * m1(lo + (1.06 - lo) * sh), tip, ti * 0.55); loc = loc * (1 - 0.16 * m1(ss(0.72, 1, np.abs(U)) * (T > 0))); col = mix(col, loc, k); relief = relief * (1 - 0.6 * k) * (0.4 + 0.6 * lock) + k * rel * 1.2 * lock ** 1.6 * (H - 0.5)
        M = Mat(len(P), col, relief, np.clip(rough - 0.1 * t, 0.3, 1)); M.fl = d.astype(np.float32); M.fw = np.full(len(P), 1.5 / f, np.float32); return M
    return g

def skin(c, blush=None, rough=0.5):
    c = hexc(c); b = np.clip(c * V(1.12, 0.72, 0.62), 0, 1) if blush is None else hexc(blush)
    def g(P, N, s):
        n = fbm(P, 5, 3, 3); q = noise(P, 60, 5)
        return Mat(len(P), mix(c, b, m1(np.clip(0.12 + n * 0.35, 0, 0.5))) * (1 + 0.03 * m1(q)), q * 0.0004, rough + 0.08 * n)
    return g

def cloth(c, weave=36, rel=0.0008, fold=0.006, ffold=9, rough=0.86, team=0, ax=(0, 1, 0), wear=0.25, seed=0):
    c = hexc(c); ax = nrm(ax)
    def g(P, N, s):
        t1 = nrm(np.cross(N, np.broadcast_to(ax, N.shape)) + 1e-5); t2 = np.cross(N, t1); u = (P * t1).sum(1) * weave * 6.283; v = (P * t2).sum(1) * weave * 6.283
        w = np.sin(u) * np.sin(v); fo = ridge(P * V(1, 0.45, 1), ffold, 2, seed + 7); st = fbm(P, 6, 3, seed + 2)
        col = c * (1 + 0.05 * m1(w) * (weave > 0)) * (1 + 0.25 * m1(st)) * (1 + 0.16 * m1(np.clip(fo, -1, 1)))
        col = mix(col, np.clip(c * 1.7 + 0.03, 0, 1), m1(wear * ss(0.25, 0.75, noise(P, 22, seed + 9)) * 0.5))
        return Mat(len(P), col, rel * w + fold * fo, rough, 0, team)
    return g

def leather(c, rough=0.55, f=42, seed=0, wear=0.5, team=0):
    c = hexc(c)
    def g(P, N, s):
        a, b, i = cells(P, f, seed); cr = ridge(P, 13, 3, seed + 4); st = fbm(P, 7, 3, seed + 8); e = np.clip(b - a, 0, 0.4) / 0.4
        col = c * (0.72 + 0.34 * m1(e)) * (1 + 0.4 * m1(st)); col = mix(col, np.clip(c * 2.1 + 0.03, 0, 1), m1(wear * ss(0.3, 0.9, cr) * 0.45))
        return Mat(len(P), col, 0.0011 * e - 0.0022 * ss(0.35, 0.95, cr), rough + 0.18 * st - 0.1 * e, 0, team)
    return g

def metal(c='#b9c0c8', rough=0.32, dirt=0.5, brush=(0, 1, 0), seed=0, ham=0.0, team=0):
    c = hexc(c); br = nrm(brush)
    def g(P, N, s):
        q = P - br * ((P @ br)[:, None]) * 0.93; sc = noise(q, 90, seed); sm = fbm(P, 9, 4, seed + 3); a, b, i = cells(P, 26, seed + 5)
        d = ss(0.05, 0.6, sm) * dirt
        col = c * (1 + 0.1 * m1(sc)) * (1 - 0.55 * m1(d)); col = mix(col, col * V(0.95, 0.8, 0.62), m1(d * 0.6))
        return Mat(len(P), col, 0.0004 * sc - ham * np.clip(0.5 - a, 0, 1) ** 2 * 4, np.clip(rough + 0.13 * sc + 0.32 * d, 0.12, 1), 1 - 0.45 * d, team)
    return g
def gold(rough=0.28, dirt=0.4, seed=0): return metal('#f0b64a', rough, dirt, seed=seed)
def bronze(rough=0.34, dirt=0.55, seed=0, ham=0.0015): return metal('#c98642', rough, dirt, seed=seed, ham=ham)
def iron(rough=0.5, dirt=0.6, seed=0): return metal('#6d7178', rough, dirt, seed=seed, ham=0.0012)

def stone(c='#8e877a', lit='#c4bdae', dark='#4a453d', rel=0.012, crack=0.9, f=3.2, seed=0, rough=0.88):
    c, lit, dark = hexc(c), hexc(lit), hexc(dark)
    def g(P, N, s):
        q = P + 0.05 * np.stack([noise(P, 5, seed), noise(P, 5, seed + 1), noise(P, 5, seed + 2)], 1)
        a, b, i = cells(q, f, seed); e = b - a; ck = 1 - ss(0.0, 0.055, e); r = ridge(P, 7, 4, seed + 3); gr = noise(P, 75, seed + 4); lo = fbm(P, 4, 3, seed + 5); chip = ss(0.35, 0.8, fbm(P, 15, 3, seed + 6))
        col = np.where(m1(lo) > 0, mix(c, lit, m1(np.clip(lo * 1.7, 0, 1))), mix(c, dark, m1(np.clip(-lo * 1.5, 0, 1)))) * (0.92 + 0.18 * m1(i)) * (1 + 0.14 * m1(gr)) * (1 + 0.12 * m1(r))
        col = mix(col, lit, m1(chip * 0.35)); col = mix(col, dark * 0.35, m1(ck * crack * 0.85))
        return Mat(len(P), col, rel * (0.5 * r + 0.5 * lo + 0.35 * chip) + 0.0012 * gr - rel * 1.5 * ck * crack, rough + 0.06 * gr)
    return g

def moss(c='#6c8a4c', lit='#a3b878', dark='#2f4522', f=20, rel=0.016, seed=0):
    c, lit, dark = hexc(c), hexc(lit), hexc(dark)
    def g(P, N, s):
        a, b, i = cells(P, f, seed); a2, b2, i2 = cells(P, f * 2.7, seed + 3); hu = np.clip(0.75 - a, 0, 1); n = fbm(P, 5, 3, seed + 6); fi = noise(P * V(1, 0.4, 1), 85, seed + 7)
        t = np.clip(hu * 1.5 - 0.35 + n * 0.5 + fi * 0.35 + (0.5 - a2) * 0.4, -1, 1); up = m1(ss(-0.3, 0.9, N[:, 1]))
        col = np.where(m1(t) > 0, mix(c, lit, m1(t) * (0.35 + 0.65 * up)), mix(c, dark, m1(-t))) * (0.9 + 0.2 * m1(i))
        M = Mat(len(P), col, rel * hu + rel * 0.35 * np.clip(0.6 - a2, 0, 1) + 0.0015 * fi, 0.95); M.fl = nrm(np.stack([noise(P, 7, 4), noise(P, 7, 5) - 0.3, noise(P, 7, 6)], 1)).astype(np.float32); M.fw = 0.03 + 0.012 * n; return M
    return g

def scales(c, lit, dark, f=(16, 16, 16), rel=0.008, seed=0, rough=0.5, belly=None, jit=0.55):
    c, lit, dark = hexc(c), hexc(lit), hexc(dark)
    def g(P, N, s):
        a, b, i = cells(P, f, seed, jit); e = ss(0.0, 0.28, b - a); n = fbm(P, 4, 3, seed + 3); sp = ss(0.25, 0.6, noise(P, 9, seed + 5))
        col = mix(c, lit, m1(np.clip(i * 0.45 + n * 0.5, 0, 1))); col = mix(col, dark, m1(np.clip(sp * 0.55, 0, 1))); col = mix(dark * 0.6, col, m1(0.25 + 0.75 * e))
        h = rel * (e * 0.7 + 0.3 * np.clip(0.8 - a, 0, 1))
        if belly is not None:
            w = m1(ss(0.15, 0.75, -N[:, 1])); col = mix(col, hexc(belly) * (0.8 + 0.25 * m1(e)), w)
        return Mat(len(P), col, h, rough + 0.12 * (1 - e) + 0.08 * n)
    return g

def horn(c='#2a2728', lit='#5d5650', rings=26, rough=0.42, seed=0, rel=0.006):
    c, lit = hexc(c), hexc(lit)
    def g(P, N, s):
        t = s.par(P) if s.par is not None else P[:, 1]; w = np.sin(t * rings * 6.283 + noise(P, 12, seed) * 1.2); n = fbm(P, 14, 3, seed)
        return Mat(len(P), mix(c, lit, m1(np.clip(0.3 + 0.35 * w + n * 0.6 + t * 0.25, 0, 1))), rel * w, rough + 0.12 * n)
    return g

def wood(c='#7a5636', dark='#3c2616', ax=(0, 1, 0), f=22, rough=0.7, seed=0, rel=0.003):
    c, dark = hexc(c), hexc(dark); ax = nrm(ax)
    def g(P, N, s):
        q = P - ax * ((P @ ax)[:, None]) * 0.9 + 0.02 * m1(noise(P, 6, seed)); n = noise(q, f, seed); k = noise(q, f * 3.3, seed + 2); cr = 1 - ss(0, 0.09, np.abs(noise(q, f * 0.7, seed + 4)))
        col = mix(c, dark, m1(np.clip(0.35 + n * 0.8 + k * 0.4, 0, 1))); col = mix(col, dark * 0.4, m1(cr * 0.7))
        return Mat(len(P), np.clip(col * (1 + 0.2 * m1(fbm(P, 5, 2, seed + 6))), 0, 1), rel * (k * 0.5 - n * 0.5 - cr * 1.4), rough + 0.1 * k)
    return g

def feather(c, dark=None, tip=None, flow=(0, -0.3, -1), f=16, rel=0.006, seed=0, rough=0.6, long=2.1):
    """Feathers laid over each other in rows: a pale shaft, slanted barbs, a lit tip and a shadow where the next one lies under it."""
    c = hexc(c); dark = c * 0.4 if dark is None else hexc(dark); tip = np.clip(c * 1.35 + 0.03, 0, 1) if tip is None else hexc(tip); fl = nrm(flow)
    def g(P, N, s):
        w = 0.10 / f; Q = P + np.stack([noise(P, f * 0.45, seed + 5), noise(P, f * 0.45, seed + 6), noise(P, f * 0.45, seed + 7)], 1) * w * 2.2; e, t, r, i = plume(Q, flow, f * 1.12, long, seed)
        edge = ss(0.0, 0.16, e); root = ss(0.0, 0.20, t); barb = 0.5 + 0.5 * np.sin((t * long * 1.3 - r * 1.5) * 30 + i * 6); shaft = ss(0.085, 0.02, r) * ss(0.98, 0.75, t); lit = ss(0.55, 0.97, t)
        v = (0.35 + 0.65 * edge) * (0.45 + 0.55 * root); col = mix(dark, mix(c, tip, m1(np.clip(0.18 + 0.36 * i + 0.40 * lit + 0.30 * shaft, 0, 1))), m1(np.clip(v, 0, 1))) * (0.93 + 0.10 * m1(barb) + 0.07 * m1(noise(P, 70, seed + 2)))
        return Mat(len(P), col, rel * (0.62 * t * ss(1.0, 0.94, t) + 0.30 * np.clip(1 - r * 1.3, 0, 1) + 0.12 * shaft + 0.08 * barb) , rough)
    return g

def quill(col, c0, d, w, L, rough=0.55, rel=0.004, sym=True):  # one long flight feather: `col` gives its colours, the shaft and its slanted barbs run along it
    c0 = V(*c0); d = nrm(d); sd = nrm(np.cross(d, (0, 1, 0)))
    def g(P, N, s):
        Q = (np.stack([np.abs(P[:, 0]), P[:, 1], P[:, 2]], 1) if sym else P) - c0; a = Q @ d; b = (Q @ sd) / w; r = np.abs(b); u = np.clip(a / L, 0, 1.1); C = col(P, N); lo = C * 0.30
        barb = 0.5 + 0.5 * np.sin((a / w * 1.0 + r * 1.3) * 9.5); split = ss(0.75, 1.0, noise(np.stack([a / w * 1.1 + r * 0.9, b * 0.2, 0 * a], 1), 1.0, 7) + 0.55) * ss(0.35, 0.8, r)
        k = np.clip(0.22 + 0.78 * ss(1.02, 0.62, r), 0, 1) * (0.62 + 0.38 * ss(0.0, 0.35, u)) * (1 - 0.35 * split); C = mix(lo, C, m1(k)) * (0.90 + 0.16 * m1(barb)) * (1 + 0.10 * m1(np.sign(b) * ss(0.05, 0.2, r))); C = mix(C, np.clip(C * 1.5 + 0.10, 0, 1), m1(ss(0.13, 0.03, r) * ss(1.0, 0.8, u) * 0.8))
        return Mat(len(P), C, rel * (0.5 * (1 - r) + 0.35 * ss(0.12, 0.03, r) + 0.15 * barb), rough)
    return g

def bony(c='#e9dfc6', dark='#8d7a55', rough=0.45, seed=0):
    c, dark = hexc(c), hexc(dark)
    return lambda P, N, s: Mat(len(P), mix(c, dark, m1(np.clip(0.18 + 0.7 * fbm(P, 12, 3, seed), 0, 1))), 0.0008 * noise(P, 40, seed), rough)
def glass(c='#0c0a08', rough=0.08): c = hexc(c); return lambda P, N, s: Mat(len(P), c, 0, rough)
def glow(c, k=1.0): c = hexc(c); return lambda P, N, s: Mat(len(P), c, 0, 0.5, 0, 0, k)
def blend(a, b, w):  # two materials by a mask w(P, N) from 0 to 1
    def g(P, N, s):
        A, B = a(P, N, s), b(P, N, s); t = np.clip(w(P, N), 0, 1); A.col = mix(A.col, B.col, m1(t))
        A.fl = mix(A.fl, B.fl, m1(t))
        for k in ('h', 'rough', 'metal', 'team', 'glow', 'fw'): setattr(A, k, mix(getattr(A, k), getattr(B, k), t))
        return A
    return g
TEAM = '#c9c9c9'  # cloth that takes the side's colour in the game
def teamcloth(k=1.0, **o): return cloth(np.array([0.62, 0.62, 0.62], np.float32) * k, team=1, **o)
