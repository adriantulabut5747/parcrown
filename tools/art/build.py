# From a Unit to files the game loads: NAME.bin (mesh, skin, bones) and two pictures (colour; relief, roughness, metal, team, glow).
import numpy as np, json, os, sys, time, struct
from numba import njit, prange
from PIL import Image
from sdf import *
OUT = os.environ.get('OUT', '/home/claude/parcrown/work/units')

@njit(cache=True)
def raster(uv, F, T, tri, bar):
    for k in range(len(F)):
        a, b, c = uv[F[k, 0]] * T - 0.5, uv[F[k, 1]] * T - 0.5, uv[F[k, 2]] * T - 0.5
        ar = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
        if abs(ar) < 1e-9: continue
        x0 = max(0, int(np.floor(min(a[0], b[0], c[0]) - 1))); x1 = min(T - 1, int(np.ceil(max(a[0], b[0], c[0]) + 1))); y0 = max(0, int(np.floor(min(a[1], b[1], c[1]) - 1))); y1 = min(T - 1, int(np.ceil(max(a[1], b[1], c[1]) + 1)))
        for y in range(y0, y1 + 1):
            for x in range(x0, x1 + 1):
                u = ((b[0] - x) * (c[1] - y) - (b[1] - y) * (c[0] - x)) / ar; v = ((c[0] - x) * (a[1] - y) - (c[1] - y) * (a[0] - x)) / ar; w = 1 - u - v
                m = min(u, v, w)
                if m >= -1e-4 or (tri[y, x] < 0 and m > -0.35):
                    tri[y, x] = k; bar[y, x, 0] = u; bar[y, x, 1] = v; bar[y, x, 2] = w

def dilate(im, mask, n=8):
    im = im.copy(); mask = mask.copy()
    for _ in range(n):
        s = np.zeros_like(im); c = np.zeros(mask.shape, np.float32)
        for dy, dx in ((0, 1), (0, -1), (1, 0), (-1, 0), (1, 1), (-1, -1), (1, -1), (-1, 1)):
            m = np.roll(mask, (dy, dx), (0, 1)); s += np.roll(im, (dy, dx), (0, 1)) * m[..., None]; c += m
        w = (~mask) & (c > 0); im[w] = s[w] / c[w][:, None]; mask |= w
    return im

def make(u, quick=False):
    import fast_simplification, xatlas
    t0 = time.time(); os.makedirs(OUT, exist_ok=True); T = u.tex // (2 if quick else 1)
    if os.environ.get('HI') and not u.name.endswith('_hi'):  # a finer copy, only for the card paintings
        u.name += '_hi'; u.tris *= 4; T = 2048
        for g in u.groups.values(): g['vox'] *= 0.62
    raw = {}
    for g in u.groups:
        v, f = u.mesh(g, u.groups[g]['vox'] * (1.35 if quick else 1)); a, b, c = v[f[:, 0]], v[f[:, 1]], v[f[:, 2]]
        if (np.einsum('ij,ij->i', a, np.cross(b, c))).sum() < 0: f = f[:, ::-1]  # outside is outside
        hid = np.full(len(v), BIG, np.float32)
        for o in u.groups:
            if o != g: hid = np.minimum(hid, u.dist(o, v))
        if g not in ('blade', 'fan', 'shield'): lim = np.where((np.abs(v[:, 0]) < 0.2) & (v[:, 1] > 0.56) & (v[:, 1] < 0.88), -0.075, -0.02) if 'neck' in u.idx else -0.008; f = f[~((hid - lim)[f] < 0).all(1)]  # a head that nods must not show a gap; what a hand holds swings free of the arm it hangs beside at rest
        if not len(f): continue
        q, inv = np.unique(f, return_inverse=True); raw[g] = (v[q], inv.reshape(-1, 3))
    area = {g: np.linalg.norm(np.cross(v[f[:, 1]] - v[f[:, 0]], v[f[:, 2]] - v[f[:, 0]]), axis=1).sum() * u.groups[g]['dens'] for g, (v, f) in raw.items()}; tot = sum(area.values())
    VS, FS, GS = [], [], []; off = 0
    for g, (v, f) in raw.items():
        want = max(24, int(u.tris * area[g] / tot))
        if len(f) > want: v, f = fast_simplification.simplify(v.astype(np.float32), f.astype(np.int32), target_count=want, agg=4)
        for _ in range(2):
            d = u.dist(g, v.astype(np.float32)); n = u.grad(g, v.astype(np.float32)); v = v - n * np.clip(d, -0.01, 0.01)[:, None]
        VS.append(v.astype(np.float32)); FS.append(f.astype(np.int64)); GS.append(g)
    t1 = time.time()
    # Unwrap. Groups may ask for more or less of the picture.
    k = 1.0
    for _ in range(14):
        A = xatlas.Atlas()
        for g, v, f in zip(GS, VS, FS): A.add_mesh(v * u.groups[g]['uv'], f.astype(np.uint32))
        co = xatlas.ChartOptions(); co.max_iterations = 2; co.normal_deviation_weight = 1.6
        po = xatlas.PackOptions(); po.padding = 3 if quick else 5; po.resolution = T; po.bilinear = True; po.rotate_charts = True
        ar = sum(np.linalg.norm(np.cross(v[f[:, 1]] - v[f[:, 0]], v[f[:, 2]] - v[f[:, 0]]), axis=1).sum() / 2 * u.groups[g]['uv'] ** 2 for g, v, f in zip(GS, VS, FS)); po.texels_per_unit = float(np.sqrt(T * T * 0.72 / ar) * k)
        A.generate(co, po)
        if A.atlas_count == 1 and max(A.width, A.height) <= T: break
        k *= 0.95
    W = A.width, A.height
    P, N, UV, F, G, WI, WW = [], [], [], [], [], [], []; off = 0
    for i, g in enumerate(GS):
        vm, idx, uv = A[i]; p = VS[i][vm]; n = u.grad(g, p, 0.006); wi, ww = u.weights(g, p)
        P.append(p); N.append(n); UV.append(uv * np.array(W, np.float32) / T if uv.max() <= 1.001 else uv / T); F.append(idx.astype(np.int64) + off); G += [i] * len(idx); WI.append(wi); WW.append(ww); off += len(p)
    P, N, UV, F, G, WI, WW = np.concatenate(P), np.concatenate(N), np.concatenate(UV), np.concatenate(F), np.array(G), np.concatenate(WI), np.concatenate(WW)
    t2 = time.time()
    tri = np.full((T, T), -1, np.int32); bar = np.zeros((T, T, 3), np.float32); raster(UV.astype(np.float64), F, T, tri, bar)
    mask = tri >= 0; k = tri[mask]; b = np.clip(bar[mask], -0.2, 1.2); b /= b.sum(1, keepdims=True); f3 = F[k]
    p = (P[f3] * b[..., None]).sum(1).astype(np.float32); nl = nrm((N[f3] * b[..., None]).sum(1)); gi = G[k]
    col = np.zeros((len(p), 3), np.float32); ns = np.zeros_like(p); dat = np.zeros((len(p), 4), np.float32); ao = np.zeros(len(p), np.float32); cur = np.zeros(len(p), np.float32)
    for i, g in enumerate(GS):
        w = np.nonzero(gi == i)[0]
        if not len(w): continue
        q = p[w]; m = nl[w]
        for _ in range(2): q = q - m * np.clip(u.dist(g, q), -0.02, 0.02)[:, None]
        sm = u.grad(g, q, 0.004); M = u.shade(g, q, sm)
        e = 0.0035; t = np.array([[1, -1, -1], [-1, -1, 1], [-1, 1, -1], [1, 1, 1]], np.float32); n = 0
        for j in range(4): Q = q + t[j] * e; h = u.shade(g, Q, sm).h; n = n + t[j] * (u.dist(g, Q) - h)[:, None]
        ns[w] = nrm(n); col[w] = M.col; dat[w] = np.stack([M.rough, M.metal, M.team, M.glow], 1)
        a = 0
        for h, wt in ((0.02, 0.3), (0.05, 0.3), (0.11, 0.25), (0.22, 0.2)): a = a + wt * np.clip((h - u.full(q + sm * h)) / h, 0, 1)
        ao[w] = 1 - a
        x = nrm(np.cross(sm, V(0.3, 1, 0.2))); y = np.cross(sm, x); c = 0
        for d in (x, -x, y, -y): c = c + u.dist(g, q + d * 0.018)
        cur[w] = np.clip(c / 4 / 0.006, -1, 1) - np.clip(-M.h / 0.012, 0, 1) * 0.35
    # Hand painted finish: hollows fall dark, edges catch light, the body warms to the top and cools to the feet.
    hgt = (p[:, 1] - P[:, 1].min()) / np.ptp(P[:, 1]); g3 = dat[:, 3:4]
    kk = np.clip(ao, 0, 1)[:, None] ** 1.25; fin = col * (0.3 + 0.7 * kk) * (1 + 0.42 * np.clip(cur, 0, 1)[:, None] - 0.3 * np.clip(-cur, 0, 1)[:, None])
    fin *= mix(V(0.8, 0.82, 0.9), V(1.1, 1.06, 1.0), ss(0.0, 0.85, hgt)[:, None]) * (1 + 0.1 * ns[:, 1:2]); fin = mix(fin, col, g3)
    # The relief in each triangle's own frame, the way three.js rebuilds it.
    a0, a1, a2 = P[f3[:, 0]], P[f3[:, 1]], P[f3[:, 2]]; q0, q1 = a1 - a0, a2 - a0; s0, s1 = UV[f3[:, 1]] - UV[f3[:, 0]], UV[f3[:, 2]] - UV[f3[:, 0]]
    q1p, q0p = np.cross(q1, nl), np.cross(nl, q0); Tn = q1p * s0[:, :1] + q0p * s1[:, :1]; Bn = q1p * s0[:, 1:] + q0p * s1[:, 1:]
    sc = 1 / np.sqrt(np.maximum(np.maximum((Tn * Tn).sum(1), (Bn * Bn).sum(1)), 1e-20))[:, None]; M3 = np.stack([Tn * sc, Bn * sc, nl], 2); M3 = M3 + np.eye(3) * 1e-5
    tn = np.linalg.solve(M3.astype(np.float64), ns[..., None].astype(np.float64))[..., 0]; tn[:, 2] = np.maximum(tn[:, 2], 0.15); tn = nrm(tn)
    def pic(x): im = np.zeros((T, T, x.shape[1]), np.float32); im[mask] = x; return dilate(im, mask, 10)
    ci = pic(to_srgb(fin)); ni = pic(tn[:, :2] * 0.5 + 0.5); mg = np.where(dat[:, 3] > 0.04, 0.5 + 0.5 * dat[:, 3], np.clip(dat[:, 1], 0, 1) * 0.47); di = pic(np.stack([dat[:, 0], mg, dat[:, 2]], 1))
    im8 = lambda x: Image.fromarray(np.clip(np.round(x * 255), 0, 255).astype(np.uint8)); base = os.path.join(OUT, u.name)
    im8(ci).save(base + '.webp', quality=86, method=6)
    H = T // 2; half = lambda x: np.asarray(im8(x).resize((H, H), Image.BOX)); g = np.zeros((T + H, T * 2), np.uint8); g[:T, :T] = im8(ni[..., 0]); g[:T, T:] = im8(ni[..., 1])
    for i in range(3): g[T:, i * H:(i + 1) * H] = half(di[..., i])
    Image.fromarray(g).save(base + '_d.webp', quality=88, method=6)
    save(base + '.bin', u, P, N, UV, F, WI, WW)
    print(f'{u.name}: {len(F)} tris {len(P)} verts, mesh {t1 - t0:.1f}s uv {t2 - t1:.1f}s paint {time.time() - t2:.1f}s, uv use {mask.mean():.2f},', ' + '.join(f'{os.path.getsize(base + x) // 1024}k' for x in ('.bin', '.webp', '_d.webp')), flush=True)

def save(path, u, P, N, UV, F, WI, WW):
    lo, hi = P.min(0), P.max(0); s = np.maximum(hi - lo, 1e-6); w = np.round(WW * 255).astype(int); w[:, 0] += 255 - w.sum(1)
    head = json.dumps(dict(n=len(P), f=len(F), lo=[round(float(x), 5) for x in lo], size=[round(float(x), 5) for x in s], bones=[[b, p, [round(float(x), 4) for x in q]] for b, p, q in u.bones], meta=u.meta), separators=(',', ':')).encode(); head += b' ' * (-len(head) % 4)
    with open(path, 'wb') as f:
        f.write(struct.pack('<4sI', b'PCM1', len(head)) + head)
        f.write(np.round((P - lo) / s * 65535).astype('<u2').tobytes()); f.write(np.round(np.clip(UV, 0, 1) * 65535).astype('<u2').tobytes())
        f.write(np.clip(np.round(N * 127), -127, 127).astype('i1').tobytes()); f.write(WI.astype('u1').tobytes()); f.write(w.astype('u1').tobytes())
        z = f.tell(); f.write(b'\0' * (z % 2)); f.write(F.astype('<u2').tobytes())
