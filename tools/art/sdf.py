# Models as distance fields. A shape is a function of points plus a box it lives in; a unit is a list of parts, each on a bone with a
# material. From that come the mesh, its skin weights and its painted textures (colour, relief, roughness, metal, team, glow).
import numpy as np, json, os, sys, time
from noise import noise, fbm, ridge, cells
V = lambda *a: np.array(a, np.float32)
BIG = 1e3
def nrm(v): v = np.asarray(v, np.float32); return v / (np.linalg.norm(v, axis=-1, keepdims=True) + 1e-9)
def rx(a): c, s = np.cos(np.radians(a)), np.sin(np.radians(a)); return np.array([[1, 0, 0], [0, c, -s], [0, s, c]], np.float32)
def ry(a): c, s = np.cos(np.radians(a)), np.sin(np.radians(a)); return np.array([[c, 0, s], [0, 1, 0], [-s, 0, c]], np.float32)
def rz(a): c, s = np.cos(np.radians(a)), np.sin(np.radians(a)); return np.array([[c, -s, 0], [s, c, 0], [0, 0, 1]], np.float32)
def aim(d, up=(0, 1, 0)):  # a turn whose +y goes along d
    y = nrm(d); u = V(*up)
    if abs(np.dot(y, u)) > 0.98: u = V(0, 0, 1) if abs(y[2]) < 0.9 else V(1, 0, 0)
    x = nrm(np.cross(y, u)) ; z = np.cross(x, y)
    return np.stack([x, y, z], 1)
def smin(a, b, k):
    if k <= 0: return np.minimum(a, b)
    h = np.maximum(k - np.abs(a - b), 0) / k
    return np.minimum(a, b) - h * h * k * 0.25
def smax(a, b, k): return -smin(-a, -b, k)
def ss(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def mix(a, b, t): return a + (b - a) * t

class Shape:
    def __init__(s, f, lo, hi, par=None): s.f = f; s.lo = np.asarray(lo, np.float32); s.hi = np.asarray(hi, np.float32); s.par = par
    def __call__(s, P): return s.f(P)
    def __or__(s, o): return s.join(o, 0)
    def join(s, o, k=0.03): return Shape(lambda P: smin(s.f(P), o.f(P), k), np.minimum(s.lo, o.lo), np.maximum(s.hi, o.hi), s.par)
    def cut(s, o, k=0.01): return Shape(lambda P: smax(s.f(P), -o.f(P), k), s.lo, s.hi, s.par)
    def keep(s, o, k=0.01): return Shape(lambda P: smax(s.f(P), o.f(P), k), np.maximum(s.lo, o.lo), np.minimum(s.hi, o.hi), s.par)
    def shell(s, t): return Shape(lambda P: np.abs(s.f(P)) - t, s.lo - t, s.hi + t, s.par)
    def grow(s, t): return Shape(lambda P: s.f(P) - t, s.lo - t, s.hi + t, s.par)
    def warp(s, amp, f=6, sd=1):  # a hand made wobble
        def g(P):
            q = P + amp * np.stack([noise(P, f, sd), noise(P, f, sd + 5), noise(P, f, sd + 9)], 1)
            return s.f(q)
        return Shape(g, s.lo - amp, s.hi + amp, s.par)
    def disp(s, fn, m=0.02): return Shape(lambda P: s.f(P) + fn(P), s.lo - m, s.hi + m, s.par)
    def move(s, *d): d = V(*d); return Shape(lambda P: s.f(P - d), s.lo + d, s.hi + d, (lambda P: s.par(P - d)) if s.par else None)
    def turn(s, R, c=(0, 0, 0)):
        c = V(*c); cs = np.array([[a, b, d] for a in (s.lo[0], s.hi[0]) for b in (s.lo[1], s.hi[1]) for d in (s.lo[2], s.hi[2])], np.float32); cs = (cs - c) @ R.T + c
        return Shape(lambda P: s.f((P - c) @ R + c), cs.min(0), cs.max(0), (lambda P: s.par((P - c) @ R + c)) if s.par else None)
    def mir(s): m = V(-1, 1, 1); return Shape(lambda P: s.f(P * m), V(-s.hi[0], s.lo[1], s.lo[2]), V(-s.lo[0], s.hi[1], s.hi[2]), (lambda P: s.par(P * m)) if s.par else None)

def ell(c, r, R=None):
    c = V(*c); r = V(*(r if np.ndim(r) else (r, r, r))); m = r.max()
    def f(P):
        q = P - c
        if R is not None: q = q @ R
        k0 = np.sqrt(((q / r) ** 2).sum(1)); k1 = np.sqrt(((q / (r * r)) ** 2).sum(1)) + 1e-9
        return np.where(k0 < 1e-3, -r.min(), k0 * (k0 - 1) / k1)
    ext = r if R is None else np.sqrt(((R * r[None]) ** 2).sum(1))
    return Shape(f, c - ext, c + ext)
def cone(a, b, ra, rb=None):  # a limb: two balls and what is between them
    a, b = V(*a), V(*b); rb = ra if rb is None else rb; ba = b - a; l2 = float(ba @ ba); rr = ra - rb; a2 = l2 - rr * rr; il2 = 1 / max(l2, 1e-9)
    def f(P):
        pa = P - a; y = pa @ ba; z = y - l2; x2 = ((pa * l2 - y[:, None] * ba) ** 2).sum(1); y2 = y * y * l2; z2 = z * z * l2
        k = np.sign(rr) * rr * rr * x2
        A = np.sqrt(x2 + z2) * il2 - rb; B = np.sqrt(x2 + y2) * il2 - ra; C = (np.sqrt(np.maximum(x2 * a2 * il2, 0)) + y * rr) * il2 - ra
        return np.where(np.sign(z) * a2 * z2 > k, A, np.where(np.sign(y) * a2 * y2 < k, B, C)).astype(np.float32)
    return Shape(f, np.minimum(a - ra, b - rb), np.maximum(a + ra, b + rb), lambda P: np.clip(((P - a) @ ba) * il2, 0, 1))
def curve(pts, n=8):  # a smooth line through points (each row may carry more than x y z)
    p = np.array(pts, np.float32); p = np.vstack([2 * p[0] - p[1], p, 2 * p[-1] - p[-2]]); out = []
    for i in range(1, len(p) - 2):
        for t in np.linspace(0, 1, n, endpoint=False):
            a, b, c, d = p[i - 1], p[i], p[i + 1], p[i + 2]
            out.append(0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
    out.append(p[-2]); return np.array(out, np.float32)
def tube(pts, n=6, k=0, flat=None):  # pts: x y z radius; flat: (axis, factor) squashes the section along an axis
    c = curve(pts, n); segs = [cone(c[i, :3], c[i + 1, :3], max(c[i, 3], 1e-3), max(c[i + 1, 3], 1e-3)) for i in range(len(c) - 1)]
    lo = np.min([s.lo for s in segs], 0); hi = np.max([s.hi for s in segs], 0); m = len(segs)
    if flat is not None:
        ax = nrm(flat[0]); q = flat[1]; mid = c[:, :3]
        def sq(P):  # stretch space across the thin way, measured from the line
            d = ((P[:, None, :] - mid[None]) ** 2).sum(2).argmin(1); o = P - mid[d]; h = o @ ax; return P + (h * (1 / q - 1))[:, None] * ax
        def f(P):
            Q = sq(P); r = segs[0].f(Q)
            for s in segs[1:]: r = np.minimum(r, s.f(Q))
            return r * q
    else:
        def f(P):
            r = segs[0].f(P)
            for s in segs[1:]: r = smin(r, s.f(P), k)
            return r
    def par(P):
        b = np.full(len(P), BIG, np.float32); t = np.zeros(len(P), np.float32)
        for i, s in enumerate(segs):
            d = s.f(P); w = d < b; b = np.where(w, d, b); t = np.where(w, (i + s.par(P)) / m, t)
        return t
    return Shape(f, lo, hi, par)
def box(c, h, r=0.01, R=None):
    c, h = V(*c), V(*h)
    def f(P):
        q = P - c
        if R is not None: q = q @ R
        q = np.abs(q) - h + r
        return np.sqrt((np.maximum(q, 0) ** 2).sum(1)) + np.minimum(q.max(1), 0) - r
    ext = h if R is None else np.abs(R) @ h
    return Shape(f, c - ext, c + ext)
def cyl(a, b, r, rnd=0.005, rb=None):
    a, b = V(*a), V(*b); L = float(np.linalg.norm(b - a)); u = (b - a) / L; rb = r if rb is None else rb
    def f(P):
        q = P - a; y = q @ u; x = np.sqrt(np.maximum((q * q).sum(1) - y * y, 0)); t = np.clip(y / L, 0, 1); R = r + (rb - r) * t
        dx = x - R + rnd; dy = np.abs(y - L / 2) - L / 2 + rnd
        return np.sqrt(np.maximum(dx, 0) ** 2 + np.maximum(dy, 0) ** 2) + np.minimum(np.maximum(dx, dy), 0) - rnd
    m = max(r, rb) * np.sqrt(np.maximum(1 - u * u, 0)); return Shape(f, np.minimum(a, b) - m - 1e-3, np.maximum(a, b) + m + 1e-3, lambda P: np.clip(((P - a) @ u) / L, 0, 1))
def tor(c, R, r, ax=(0, 1, 0), sx=(1, 1, 1)):
    c = V(*c); ax = nrm(ax); s = V(*sx)
    def f(P):
        q = (P - c) / s; y = q @ ax; x = np.sqrt(np.maximum((q * q).sum(1) - y * y, 0)); return (np.sqrt((x - R) ** 2 + y * y) - r) * s.min()
    e = (R + r) * np.sqrt(np.maximum(1 - ax * ax, 0)) * s + r * s; return Shape(f, c - e, c + e)
def poly2(x, y, pts):  # signed distance to a closed outline
    p = np.array(pts, np.float32); n = len(p); d = np.full(len(x), 1e9, np.float32); s = np.ones(len(x), np.float32); j = n - 1
    for i in range(n):
        ex, ey = p[j] - p[i]; wx, wy = x - p[i, 0], y - p[i, 1]; t = np.clip((wx * ex + wy * ey) / (ex * ex + ey * ey + 1e-12), 0, 1)
        d = np.minimum(d, (wx - ex * t) ** 2 + (wy - ey * t) ** 2)
        c1 = y >= p[i, 1]; c2 = y < p[j, 1]; c3 = ex * wy > ey * wx; s = np.where((c1 & c2 & c3) | (~c1 & ~c2 & ~c3), -s, s); j = i
    return s * np.sqrt(d)
def lathe(c, prof, ax=(0, 1, 0), r=0.0, sx=1.0):  # prof: closed outline of (radius, height) turned about ax
    c = V(*c); R = aim(ax); p = np.array(prof, np.float32)
    def f(P):
        q = (P - c) @ R; x = np.sqrt((q[:, 0] / sx) ** 2 + q[:, 2] ** 2); return poly2(x, q[:, 1], p) - r
    m = np.abs(p[:, 0]).max() * max(1, sx) + r; a = np.array([[-m, p[:, 1].min() - r, -m], [m, p[:, 1].max() + r, m]], np.float32)
    cs = np.array([[x, y, z] for x in a[:, 0] for y in a[:, 1] for z in a[:, 2]], np.float32) @ R.T + c
    return Shape(f, cs.min(0), cs.max(0))
def ext(c, pts, h, R=None, r=0.004):  # an outline in x y with a thickness along z, then turned
    c = V(*c); R = np.eye(3, dtype=np.float32) if R is None else R; p = np.array(pts, np.float32)
    def f(P):
        q = (P - c) @ R; d = poly2(q[:, 0], q[:, 1], p) + r; w = np.abs(q[:, 2]) - h + r
        return np.sqrt(np.maximum(d, 0) ** 2 + np.maximum(w, 0) ** 2) + np.minimum(np.maximum(d, w), 0) - r
    a = np.array([[p[:, 0].min(), p[:, 1].min(), -h], [p[:, 0].max(), p[:, 1].max(), h]], np.float32)
    cs = np.array([[x, y, z] for x in a[:, 0] for y in a[:, 1] for z in a[:, 2]], np.float32) @ R.T + c
    return Shape(f, cs.min(0) - r, cs.max(0) + r)
def half(p, n):  # everything behind a plane (its normal points out)
    p, n = V(*p), nrm(n); return Shape(lambda P: (P - p) @ n, V(-9, -9, -9), V(9, 9, 9))
def sheet(fn, th, lo, hi):  # a cloth: fn(P) is the height off a surface, th the half thickness
    return Shape(lambda P: np.abs(fn(P)) - th, lo, hi)

# ---- colour ----
def hexc(h):
    if not isinstance(h, str): return np.asarray(h, np.float32)
    h = h.lstrip('#'); c = np.array([int(h[i:i + 2], 16) for i in (0, 2, 4)], np.float32) / 255; return np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4).astype(np.float32)
def to_srgb(c): c = np.clip(c, 0, 1); return np.where(c <= 0.0031308, c * 12.92, 1.055 * c ** (1 / 2.4) - 0.055)

class Mat:  # what a material says at some points
    __slots__ = ('col', 'h', 'rough', 'metal', 'team', 'glow', 'fl', 'fw')  # fl, fw: which way fur lies and how long it is (only for paintings)
    def __init__(s, n, col=None, h=0, rough=0.7, metal=0, team=0, glow=0):
        s.col = np.broadcast_to(np.asarray(col, np.float32), (n, 3)).copy(); f = lambda v: np.broadcast_to(np.asarray(v, np.float32), (n,)).copy()
        s.h = f(h); s.rough = f(rough); s.metal = f(metal); s.team = f(team); s.glow = f(glow); s.fl = np.zeros((n, 3), np.float32); s.fw = f(0)

class Unit:
    def __init__(s, name, tris=3200, tex=512, vox=0.014):
        s.name = name; s.tris = tris; s.tex = tex; s.vox = vox; s.bones = []; s.idx = {}; s.groups = {}; s.paints = []; s.meta = {}
    def bone(s, name, parent, *p): s.idx[name] = len(s.bones); s.bones.append((name, s.idx[parent] if parent else -1, V(*p))); return V(*p)
    def group(s, g, **o): s.groups.setdefault(g, dict(parts=[], vox=s.vox, dens=1.0, uv=1.0, k=0.0)); s.groups[g].update(o)
    def add(s, shape, bone, mat, g='body', k=0.03, op='u', soft=0.004, bend=0.045):
        # k: how softly it melts into what is there. soft: how softly its paint melts. bend: how far its bone pulls on its neighbours.
        s.group(g); s.groups[g]['parts'].append(dict(s=shape, bone=bone, mat=mat, k=k, op=op, soft=soft, bend=bend)); return shape
    def both(s, shape, bone, mat, **o):  # the same on both sides: bones end in L and R (L is +x)
        s.add(shape, bone, mat, **o); f = lambda b: b[:-1] + 'R' if b.endswith('L') else b
        s.add(shape.mir(), [f(b) for b in bone] if isinstance(bone, list) else f(bone), mat, **o)
    def paint(s, fn, g=None): s.paints.append((fn, g))

    # distance of a group at points; with want, also each part's own distance
    def dist(s, g, P, want=False):
        G = s.groups[g]; d = np.full(len(P), BIG, np.float32); D = []
        for p in G['parts']:
            m = 0.12 + p['k']; lo, hi = p['s'].lo - m, p['s'].hi + m; w = np.nonzero(((P > lo) & (P < hi)).all(1))[0]
            q = np.full(len(P), BIG, np.float32)
            if len(w): q[w] = p['s'](P[w])
            if p['op'] == 'u':
                if len(w): d[w] = np.where(d[w] > BIG / 2, q[w], smin(d[w], q[w], p['k']))
            elif len(w): d[w] = smax(d[w], -q[w], p['k'])
            D.append(q)
        return (d, D) if want else d
    def full(s, P):
        d = np.full(len(P), BIG, np.float32)
        for g in s.groups: d = np.minimum(d, s.dist(g, P))
        return d
    def bounds(s, g):
        a = [p['s'] for p in s.groups[g]['parts'] if p['op'] == 'u']; return np.min([x.lo for x in a], 0), np.max([x.hi for x in a], 0)
    def grad(s, g, P, e=0.003, h=None):
        t = np.array([[1, -1, -1], [-1, -1, 1], [-1, 1, -1], [1, 1, 1]], np.float32); n = 0
        for i in range(4):
            Q = P + t[i] * e; d = s.dist(g, Q)
            if h is not None: d = d - h(Q)
            n = n + t[i] * d[:, None]
        return nrm(n)
    # what the paint is at points of a group (N: the smooth normal)
    def shade(s, g, P, N):
        d, D = s.dist(g, P, True); parts = s.groups[g]['parts']; n = len(P)
        us = [(p, q) for p, q in zip(parts, D) if p['op'] == 'u']; best = np.min([q for _, q in us], 0)
        out = Mat(n, (0, 0, 0), 0, 0); tot = np.zeros(n, np.float32)
        for p, q in us:
            w = np.exp(-(q - best) / p['soft']); i = np.nonzero(w > 0.01)[0]
            if not len(i): continue
            m = p['mat'](P[i], N[i], p['s']); W = w[i]; tot[i] += W
            out.col[i] += m.col * W[:, None]
            out.fl[i] += m.fl * W[:, None]
            for a in ('h', 'rough', 'metal', 'team', 'glow', 'fw'): getattr(out, a)[i] += getattr(m, a) * W
        tot = np.maximum(tot, 1e-6); out.col /= tot[:, None]
        for a in ('h', 'rough', 'metal', 'team', 'glow', 'fw'): setattr(out, a, getattr(out, a) / tot)
        for fn, gg in s.paints:
            if gg is None or g in gg: fn(P, N, out)
        return out
    def weights(s, g, P):
        d, D = s.dist(g, P, True); W = np.zeros((len(P), len(s.bones)), np.float32); us = [(p, q) for p, q in zip(s.groups[g]['parts'], D) if p['op'] == 'u']; best = np.min([q for _, q in us], 0)
        for p, q in us:
            w = np.exp(-np.clip(q - best, 0, 5) / p['bend']); b = p['bone']
            if isinstance(b, str): W[:, s.idx[b]] += w
            else:  # along a chain of bones
                t = p['s'].par(P) * len(b) - 0.5; i = np.clip(np.floor(t).astype(int), 0, len(b) - 1); j = np.clip(i + 1, 0, len(b) - 1); f = np.clip(t - i, 0, 1); ids = np.array([s.idx[x] for x in b]); r = np.arange(len(P))
                np.add.at(W, (r, ids[i]), w * (1 - f)); np.add.at(W, (r, ids[j]), w * f)
        if W.shape[1] < 4: W = np.pad(W, ((0, 0), (0, 4 - W.shape[1])))
        o = np.argsort(-W, 1)[:, :4]; w = np.take_along_axis(W, o, 1); o = np.where(w > 0, o, 0); w[w < w.max(1, keepdims=True) * 0.04] = 0; return o, w / w.sum(1, keepdims=True)

    def mesh(s, g, vox=None, disp=False):
        from skimage.measure import marching_cubes
        G = s.groups[g]; v = vox or G['vox']; lo, hi = s.bounds(g); lo = lo - v * 3; hi = hi + v * 3; n = np.ceil((hi - lo) / v).astype(int) + 1
        ax = [lo[i] + np.arange(n[i]) * v for i in range(3)]; F = np.empty(n, np.float32)
        yz = np.stack(np.meshgrid(ax[1], ax[2], indexing='ij'), -1).reshape(-1, 2).astype(np.float32); step = max(1, int(600000 / len(yz)))
        for i in range(0, n[0], step):
            xs = ax[0][i:i + step]; P = np.empty((len(xs) * len(yz), 3), np.float32); P[:, 0] = np.repeat(xs, len(yz)); P[:, 1:] = np.tile(yz, (len(xs), 1)); d = s.dist(g, P)
            F[i:i + step] = np.minimum(d, 1).reshape(len(xs), n[1], n[2])
        vv, f, _, _ = marching_cubes(F, 0, spacing=(v, v, v)); return (vv + lo).astype(np.float32), f[:, ::-1].astype(np.int64)
