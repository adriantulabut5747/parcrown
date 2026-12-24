# Real hair for the paintings. It grows on the posed figure where the model's own paint is fur, lies the way that paint lies, and takes its colour.
import numpy as np, bpy
from PIL import Image
from scipy.spatial import cKDTree
from sdf import nrm, ss, V
from noise import noise
import beasts, people, things
WHO = dict(fox=(beasts.fox, 1.0), hounds=(beasts.hounds, .9), goat=(beasts.goat, .9), monkeys=(beasts.monkeys, .6), moss=(beasts.moss, .8), snapper=(beasts.snapper, .55), tortoise=(beasts.tortoise, .6), henry=(people.henry, .8), kennel=(people.kennel, .8), trapper=(people.trapper, .7), fans=(people.fans, 1.0), sergeant=(people.sergeant, .8), boulder_hi=(lambda: things.boulder(1), 1.1))
UN = {}
def lay(n, P, N):  # at rest points: which way the fur lies, how long, and how far the nearest bare part is
    u = UN.get(n) or UN.setdefault(n, WHO[n][0]()); D, best = [], None; gs = list(u.groups)
    for g in gs: D.append(u.dist(g, P))
    near = np.argmin(np.stack(D), 0); fl = np.zeros((len(P), 3), np.float32); fw = np.zeros(len(P), np.float32); bare = np.full(len(P), 9.0, np.float32)
    for k, g in enumerate(gs):
        i = np.nonzero(near == k)[0]
        if len(i): M = u.shade(g, P[i], N[i]); fl[i] = M.fl; fw[i] = M.fw
        for p, q in zip(u.groups[g]['parts'], u.dist(g, P, True)[1]):
            if p['op'] != 'u': continue
            o = np.argsort(q)[:200]
            if p['mat'](P[o], N[o], p['s']).fw.max() <= 0: bare = np.minimum(bare, q)
    return fl, fw, bare
def coat(n, f, folder, tex, scale, dens=1.0, seed=3):
    if n not in WHO: n = n.replace('_hi', '')
    if n not in WHO: return None
    v = np.fromfile(f'{folder}/{f}.v', np.float32).reshape(-1, 6); r = np.fromfile(f'{folder}/{f}.r', np.float32).reshape(-1, 3); uv = np.fromfile(f'{folder}/{f}.uv', np.float32).reshape(-1, 2); i = np.fromfile(f'{folder}/{f}.i', np.uint32).astype(np.int64).reshape(-1, 3); rs = np.random.RandomState(seed)
    A, R = v[i, :3], r[i]; ar = np.linalg.norm(np.cross(R[:, 1] - R[:, 0], R[:, 2] - R[:, 0]), axis=1) / 2; k = int(ar.sum() * 46000 * dens); t = rs.choice(len(i), k, p=ar / ar.sum()); a, b = rs.rand(k), rs.rand(k); q = a + b > 1; a[q], b[q] = 1 - a[q], 1 - b[q]; w = np.stack([1 - a - b, a, b], 1).astype(np.float32)[:, :, None]
    P = (R[t] * w).sum(1); X = (A[t] * w).sum(1); N = nrm((v[i, 3:][t] * w).sum(1)); U = (uv[i][t] * w).sum(1); rn = nrm(np.cross(R[t, 1] - R[t, 0], R[t, 2] - R[t, 0]))
    fl, L, bare = lay(n, P.astype(np.float32), rn.astype(np.float32)); L = L * 1.75 * WHO[n][1] * ss(-.004, .06, bare); ok = L > .008; P, X, N, U, rn, fl, L, t = [q[ok] for q in (P, X, N, U, rn, fl, L, t)]; k = len(P)
    # carry the way it lies from rest to the pose, through the triangle under it
    e1, e2 = R[t, 1] - R[t, 0], R[t, 2] - R[t, 0]; g11, g12, g22 = (e1 * e1).sum(1), (e1 * e2).sum(1), (e2 * e2).sum(1); d1, d2 = (fl * e1).sum(1), (fl * e2).sum(1); dt = np.maximum(g11 * g22 - g12 * g12, 1e-14); c1, c2 = (g22 * d1 - g12 * d2) / dt, (g11 * d2 - g12 * d1) / dt
    F = (A[t, 1] - A[t, 0]) * c1[:, None] + (A[t, 2] - A[t, 0]) * c2[:, None]; F = nrm(F - N * (F * N).sum(1, keepdims=True)); sd = nrm(np.cross(N, F)); L = L * scale * rs.uniform(.7, 1.12, k)
    wv = noise(P.astype(np.float32), 9, seed + 5)[:, None] * .35 + rs.normal(0, .13, (k, 1)); F = nrm(F + sd * wv); lift = (1.7 if n in ('moss', 'snapper', 'tortoise', 'boulder_hi') else .62) + .25 * noise(P.astype(np.float32), 14, seed + 9)[:, None] + rs.normal(0, .1, (k, 1))
    s = np.linspace(0, 1, 6)[None, :, None]; M = X[:, None] - N[:, None] * .006 * scale + L[:, None, None] * (F[:, None] * (s * .55 + .45 * s ** 1.6) + N[:, None] * lift[:, None] * (s - .62 * s ** 2) + np.array([0, -1, 0]) * .16 * s ** 2)
    g = rs.choice(k, max(8, k // 34), replace=False); _, j = cKDTree(X[g]).query(X); M = M + (M[g][j] - M) * (s ** 1.3 * rs.uniform(.45, .9, (k, 1, 1)))  # locks: the tips draw together
    im = np.asarray(Image.open(tex).convert('RGB'), np.float32) / 255; h, w_ = im.shape[:2]; c = im[np.clip((U[:, 1] * h).astype(int), 0, h - 1), np.clip((U[:, 0] * w_).astype(int), 0, w_ - 1)]; c = np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4) * rs.uniform(.86, 1.14, (k, 1)) * rs.uniform(.72, 1.25, (len(g), 1))[j]
    hc = bpy.data.hair_curves.new(f + '_hair'); hc.add_curves([6] * k); M = M.astype(np.float32); hc.attributes['position'].data.foreach_set('vector', np.stack([M[..., 0], -M[..., 2], M[..., 1]], -1).ravel()); ra = hc.attributes.get('radius') or hc.attributes.new('radius', 'FLOAT', 'POINT'); ra.data.foreach_set('value', np.broadcast_to(np.array([1, .95, .85, .7, .45, .12], np.float32) * .0030 * scale, (k, 6)).ravel().astype(np.float32))
    co = hc.attributes.new('col', 'FLOAT_COLOR', 'CURVE'); co.data.foreach_set('color', np.concatenate([np.clip(c, 0, 1), np.ones((k, 1))], 1).astype(np.float32).ravel())
    m = bpy.data.materials.get('coat')
    if not m:
        m = bpy.data.materials.new('coat'); m.use_nodes = True; nn, l = m.node_tree.nodes, m.node_tree.links; b = nn['Principled BSDF']; at = nn.new('ShaderNodeAttribute'); at.attribute_name = 'col'; hi = nn.new('ShaderNodeHairInfo'); mr = nn.new('ShaderNodeMapRange'); mr.inputs[3].default_value = .55; mr.inputs[4].default_value = 1.45; l.new(hi.outputs['Intercept'], mr.inputs[0]); vm = nn.new('ShaderNodeVectorMath'); vm.operation = 'SCALE'; l.new(at.outputs['Color'], vm.inputs[0]); l.new(mr.outputs[0], vm.inputs['Scale']); l.new(vm.outputs[0], b.inputs['Base Color']); b.inputs['Roughness'].default_value = .55; b.inputs['Specular IOR Level'].default_value = .35
    hc.materials.append(m); o = bpy.data.objects.new(f + '_hair', hc); bpy.context.scene.collection.objects.link(o); print('HAIR', n, k, flush=True); return o
