# How a tower comes down: cut into blocks, dropped with Blender's rigid bodies (Bullet) and written out as small clips.
#   python3 tools/motion/topple.py assets/fx/topple.bin
# In here z is up, as in Blender; the file has y up. Each piece is convex. A face knows if it was the tower's outside, so the game can paint it with the picture of the tower as it stood.
import sys, json, struct, math, numpy as np, bpy, mathutils
from scipy.spatial import HalfspaceIntersection, ConvexHull
FPS, SECS = 30, 2.0; N = int(FPS * SECS)

def prism(n, r, z0, z1, c=(0, 0), rot=0.0, r1=None):  # planes a, b, c, d with ax+by+cz+d<=0
    P = [(0, 0, 1, -z1), (0, 0, -1, z0)]
    for i in range(n):
        a = rot + (i + 0.5) / n * 2 * math.pi; ap = r * math.cos(math.pi / n)
        if r1 is None: P.append((math.cos(a), math.sin(a), 0, -(ap + c[0] * math.cos(a) + c[1] * math.sin(a))))
        else: # a cone
            k = (r - r1) / (z1 - z0); q = math.hypot(1, k); P.append((math.cos(a) / q, math.sin(a) / q, k / q, -(ap + k * z0 + c[0] * math.cos(a) + c[1] * math.sin(a)) / q))
    return np.array(P, float)
def solid(P, inside):  # corner points and faces of the space behind all planes
    try: H = HalfspaceIntersection(P, inside)
    except Exception: return None
    V = np.unique(np.round(H.intersections, 5), axis=0)
    if len(V) < 4: return None
    try: C = ConvexHull(V)
    except Exception: return None
    F = []  # one ring of corners for every plane
    for k, p in enumerate(P):
        on = np.where(np.abs(V @ p[:3] + p[3]) < 1e-3)[0]
        if len(on) < 3: continue
        n = p[:3]; m = V[on].mean(0); u = np.cross(n, (0.3, 0.5, 0.8)); u /= np.linalg.norm(u); w = np.cross(n, u); a = np.arctan2((V[on] - m) @ w, (V[on] - m) @ u); F.append((k, on[np.argsort(a)]))
    return V, F, C.volume
def shatter(P, pts):  # Voronoi cells inside a convex body
    out = []; pts = [p for p in pts if (P[:, :3] @ p + P[:, 3]).max() < -0.02]
    for i, p in enumerate(pts):
        B = [np.r_[(q - p) / np.linalg.norm(q - p), -((q - p) / np.linalg.norm(q - p)) @ (p + q) / 2] for j, q in enumerate(pts) if j != i]; s = solid(np.vstack([P, B]), p)
        if s and s[2] > 0.004: out.append((s[0], [(k < len(P), f) for k, f in s[1]], s[2]))
    return out
def courses(rs, R, z0, z1, dz, per, square=False):  # block centres in rough rings, so it breaks like masonry and not like glass
    pts = []; n = max(1, round((z1 - z0) / dz))
    for l in range(n):
        z = z0 + (l + 0.5) * (z1 - z0) / n; o = rs.uniform(0, 6.28)
        for i in range(per): a = o + (i + rs.uniform(-.22, .22)) / per * 6.283; r = R * rs.uniform(0.62, 0.88) * (min(1.3, 1 / max(abs(math.cos(a)), abs(math.sin(a)))) if square else 1); pts.append(np.array([r * math.cos(a), r * math.sin(a), z + rs.uniform(-.25, .25) * dz]))
        if l % 2 == 0: pts.append(np.array([rs.uniform(-.2, .2), rs.uniform(-.2, .2), z]))
    return pts
def tower(kind, seed):
    rs = np.random.RandomState(seed); C = []
    if kind == 'side':
        C += shatter(prism(16, 1.12, 0.55, 2.12), courses(rs, 1.1, 0.55, 2.12, 0.55, 7)); C += shatter(prism(16, 1.27, 2.12, 2.76), courses(rs, 1.25, 2.12, 2.76, 0.6, 8))
        for i in range(11): a = i * 0.5712 + 0.1; c = (math.cos(a) * 1.15, math.sin(a) * 1.15); s = solid(prism(4, 0.21, 2.76, 3.06, c, a), np.array([*c, 2.9])); C.append((s[0], [(True, f) for _, f in s[1]], s[2]))
    else:
        C += shatter(prism(4, 1.5 * 2 ** .5, 0.5, 2.85, rot=0), courses(rs, 1.45, 0.5, 2.85, 0.78, 8, True)); C += shatter(prism(4, 1.62 * 2 ** .5, 2.85, 3.3, rot=0), courses(rs, 1.5, 2.85, 3.3, 0.6, 9, True))
        for sx in (1, -1):
            for sy in (1, -1):
                top = 3.2 + (0.5 if sy < 0 else 0.95) + (0.12 if sx > 0 else 0); hh = 0.78 if sy < 0 else 1.0; c = (sx * 1.42, sy * 1.42)
                C += shatter(prism(10, 0.52, 3.3, top, c), [np.array([c[0] + rs.uniform(-.2, .2), c[1] + rs.uniform(-.2, .2), 3.3 + (k + .5) * (top - 3.3) / 2]) for k in range(2)] + [np.array([c[0] + .25, c[1] - .2, (3.3 + top) / 2])])
                C += shatter(prism(10, 0.64, top, top + hh * 0.96, c, r1=0.05), [np.array([c[0] + 0.12 * math.cos(q), c[1] + 0.12 * math.sin(q), top + hh * z]) for q, z in ((0.5, 0.2), (2.6, 0.25), (4.7, 0.2), (1, 0.6))])
    return C
def drop(kind, C, seed):
    for o in list(bpy.data.objects): bpy.data.objects.remove(o)
    sc = bpy.context.scene; sc.render.fps = FPS
    if sc.rigidbody_world: bpy.ops.rigidbody.world_remove()
    bpy.ops.rigidbody.world_add(); W = sc.rigidbody_world; W.substeps_per_frame = 12; W.solver_iterations = 24; W.point_cache.frame_end = N + 12; sc.gravity = (0, 0, -15)
    def body(name, V, F, typ, **k):
        me = bpy.data.meshes.new(name); me.from_pydata([tuple(v) for v in V], [], [list(map(int, f)) for f in F]); o = bpy.data.objects.new(name, me); sc.collection.objects.link(o); bpy.context.view_layer.objects.active = o; o.select_set(True); bpy.ops.rigidbody.object_add(type=typ); o.select_set(False); b = o.rigid_body; b.collision_shape = 'CONVEX_HULL'; b.use_margin = True; b.collision_margin = 0.004
        for q, v in k.items(): setattr(b, q, v)
        return o
    body('floor', [(-9, -9, -.5), (9, -9, -.5), (9, 9, -.5), (-9, 9, -.5), (-9, -9, 0), (9, -9, 0), (9, 9, 0), (-9, 9, 0)], [(3, 2, 1, 0), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)], 'PASSIVE', friction=0.9, restitution=0.12)
    big = kind == 'king'; s = solid(prism(12, 1.15 if not big else 1.75, 0, 0.5), np.array([0, 0, .2])); body('stump', s[0], [f for _, f in s[1]], 'PASSIVE', friction=0.7, restitution=0.05); rs = np.random.RandomState(seed + 5); O = []
    for i, (V, F, vol) in enumerate(C):
        c = V.mean(0); o = body(f'c{i}', (V - c) * 0.93, [f for _, f in F], 'ACTIVE', mass=max(0.05, vol * 2), friction=0.85, restitution=0.06, linear_damping=0.06, angular_damping=0.25); o.location = c; o.rotation_mode = 'QUATERNION'
        # The blow comes from the front and low down: the feet of the wall are knocked out, the top leans over them and the rest bursts a little outwards.
        out = np.array([c[0], c[1], 0]); out /= np.linalg.norm(out) + 1e-6; low = max(0, 1 - (c[2] - 0.5) / 1.3); hi = c[2] / (4.2 if big else 3.0)
        v = out * (0.25 + 1.2 * low * rs.uniform(.4, 1.2) + 0.5 * rs.uniform(0, 1) ** 2) + np.array([0.35 * hi, -1.0 * hi, 0.5 * rs.uniform(-.2, 1.3)]); w = np.cross((0, 0, 1), v) * 0.8 + rs.normal(size=3) * 0.9
        b = o.rigid_body; b.kinematic = True; b.keyframe_insert('kinematic', frame=1); b.keyframe_insert('kinematic', frame=3); b.kinematic = False; b.keyframe_insert('kinematic', frame=4)
        for f in (1, 4):
            t = (f - 4) / FPS; o.location = c + v * (t + 3 / FPS) * 1.0; o.keyframe_insert('location', frame=f); q = mathutils.Quaternion(mathutils.Vector(w).normalized(), float(np.linalg.norm(w)) * (t + 3 / FPS)); o.rotation_quaternion = q; o.keyframe_insert('rotation_quaternion', frame=f)
        for fc in (o.animation_data.action.layers[0].strips[0].channelbags[0].fcurves if hasattr(o.animation_data.action, 'layers') else o.animation_data.action.fcurves):
            if 'kinematic' not in fc.data_path:
                for kp in fc.keyframe_points: kp.interpolation = 'LINEAR'
        O.append(o)
    A = np.zeros((N, len(O), 7), np.float32)
    for f in range(N):
        sc.frame_set(f + 1); dg = bpy.context.evaluated_depsgraph_get()
        for i, o in enumerate(O): m = o.evaluated_get(dg).matrix_world; p = m.translation; q = m.to_quaternion(); A[f, i] = (p.x, p.y, p.z, q.x, q.y, q.z, q.w)
    return A
Y = lambda v: np.stack([v[..., 0], v[..., 2], -v[..., 1]], -1)  # to y up
def pack(kind, seed):
    C = tower(kind, seed); A = drop(kind, C, seed); print(kind, 'pieces', len(C), 'spread', np.round(np.percentile(np.hypot(A[-1, :, 0], A[-1, :, 1]), [50, 90, 100]), 2), 'top at end', round(float(A[-1, :, 2].max()), 2), 'still moving', round(float(np.abs(A[-1, :, :3] - A[-4, :, :3]).max()), 3))
    pos, nor, idx = [], [], []
    for i, (V, F, _) in enumerate(C):
        c = V.mean(0)
        for outer, f in F:
            P = V[f]; n = np.cross(P[1] - P[0], P[2] - P[0]); n = n / (np.linalg.norm(n) + 1e-9); 
            if n @ (P.mean(0) - c) < 0: P = P[::-1]; n = -n
            for t in range(1, len(P) - 1):
                for q in (0, t, t + 1): pos.append(P[q] - c); nor.append(n); idx.append(i + (0.5 if outer else 0))
    R = np.array([V.mean(0) for V, _, _ in C]); T = A[::1].copy(); xyz = Y(T[..., :3]); q = np.concatenate([Y(T[..., 3:6]), T[..., 6:]], -1)
    for f in range(1, N): s = np.sign((q[f] * q[f - 1]).sum(-1)); s[s == 0] = 1; q[f] *= s[:, None]
    pos, nor = Y(np.array(pos)), Y(np.array(nor)); idx = np.array(idx)
    blob = np.round(pos * 8000).astype('<i2').tobytes() + np.round(nor * 127).astype('i1').tobytes(); blob += b'\0' * (-len(blob) % 2) + np.round(idx * 2).astype('<u2').tobytes() + np.round(Y(R) * 4000).astype('<i2').tobytes() + np.round(xyz * 4000).clip(-32767, 32767).astype('<i2').tobytes() + np.round(q * 32000).astype('<i2').tobytes()
    return dict(n=len(C), v=len(pos), f=N, fps=FPS), blob + b'\0' * (-len(blob) % 4)
if __name__ == '__main__':
    H, B = {}, b''
    for k, s in (('side', 4), ('king', 9)): h, b = pack(k, s); h['at'] = len(B); H[k] = h; B += b
    j = json.dumps(H, separators=(',', ':')).encode(); j += b' ' * (-len(j) % 4); open(sys.argv[1], 'wb').write(struct.pack('<I', len(j)) + j + B); print(sys.argv[1], 4 + len(j) + len(B), j[:200])
