# Leaves, grass, rocks and how to scatter them; shared by the arenas and the card pictures.
def hidden(name):  # a collection that is only ever copied from
    c = bpy.data.collections.new(name); return c
def scatter(coll, P, rot, scl, idx, name='s', wind=0):  # lay copies of what is in a collection
    if not len(P): return
    me = bpy.data.meshes.new(name); P = np.asarray(P, np.float32); w = np.stack([P[:, 0], -P[:, 2], P[:, 1]], 1); me.vertices.add(len(P)); me.vertices.foreach_set('co', w.ravel())
    a = me.attributes.new('rot', 'FLOAT_VECTOR', 'POINT'); a.data.foreach_set('vector', np.asarray(rot, np.float32).ravel()); a = me.attributes.new('scl', 'FLOAT', 'POINT'); a.data.foreach_set('value', np.asarray(scl, np.float32)); a = me.attributes.new('idx', 'INT', 'POINT'); a.data.foreach_set('value', np.asarray(idx, np.int32))
    o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o); o.pass_index = wind; ng = bpy.data.node_groups.new(name, 'GeometryNodeTree'); ng.interface.new_socket('Geometry', in_out='INPUT', socket_type='NodeSocketGeometry'); ng.interface.new_socket('Geometry', in_out='OUTPUT', socket_type='NodeSocketGeometry'); n, l = ng.nodes, ng.links
    gi, go = n.new('NodeGroupInput'), n.new('NodeGroupOutput'); ci = n.new('GeometryNodeCollectionInfo'); ci.inputs['Collection'].default_value = coll; ci.inputs['Separate Children'].default_value = True; ci.inputs['Reset Children'].default_value = True; ip = n.new('GeometryNodeInstanceOnPoints'); ip.inputs['Pick Instance'].default_value = True
    def att(nm, ty): q = n.new('GeometryNodeInputNamedAttribute'); q.data_type = ty; q.inputs[0].default_value = nm; return q.outputs['Attribute']
    l.new(gi.outputs[0], ip.inputs['Points']); l.new(ci.outputs[0], ip.inputs['Instance']); l.new(att('idx', 'INT'), ip.inputs['Instance Index']); l.new(att('rot', 'FLOAT_VECTOR'), ip.inputs['Rotation']); l.new(att('scl', 'FLOAT'), ip.inputs['Scale']); l.new(ip.outputs[0], go.inputs[0]); o.modifiers.new('g', 'NODES').node_group = ng; return o
def leafmat(name, cols, var=2.2, tran=0.35, rough=0.6):  # leaves that let light through, greener here, drier there
    m = bpy.data.materials.new(name); n, l = nodes(m); b = n['Principled BSDF']; g = n.new('ShaderNodeNewGeometry'); nz = n.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = var; nz.inputs['Detail'].default_value = 3; l.new(g.outputs['Position'], nz.inputs['Vector']); oi = n.new('ShaderNodeObjectInfo'); ad = n.new('ShaderNodeMath'); ad.operation = 'MULTIPLY_ADD'; ad.inputs[1].default_value = 0.42; l.new(oi.outputs['Random'], ad.inputs[0]); sb = n.new('ShaderNodeMath'); sb.operation = 'SUBTRACT'; sb.inputs[1].default_value = 0.21; l.new(nz.outputs[0], ad.inputs[2]); l.new(ad.outputs[0], sb.inputs[0])
    r = n.new('ShaderNodeValToRGB'); e = r.color_ramp.elements; ps = np.linspace(0.3, 0.7, len(cols)); e[0].position = ps[0]; e[0].color = (*lin(cols[0]), 1); e[1].position = ps[-1]; e[1].color = (*lin(cols[-1]), 1)
    for p, c in list(zip(ps, cols))[1:-1]: x = e.new(p); x.color = (*lin(c), 1)
    l.new(sb.outputs[0], r.inputs[0]); at = n.new('ShaderNodeAttribute'); at.attribute_name = 'col'; mu = n.new('ShaderNodeMix'); mu.data_type = 'RGBA'; mu.blend_type = 'MULTIPLY'; mu.inputs['Factor'].default_value = 1; l.new(r.outputs[0], mu.inputs[6]); l.new(at.outputs['Color'], mu.inputs[7]); l.new(mu.outputs[2], b.inputs['Base Color']); b.inputs['Roughness'].default_value = rough; b.inputs['Specular IOR Level'].default_value = 0.3
    tr = n.new('ShaderNodeBsdfTranslucent'); l.new(mu.outputs[2], tr.inputs[0]); ms = n.new('ShaderNodeMixShader'); ms.inputs[0].default_value = tran; l.new(b.outputs[0], ms.inputs[1]); l.new(tr.outputs[0], ms.inputs[2]); l.new(ms.outputs[0], n['Material Output'].inputs[0]); return m
def leaf(L, w, fold=0.25, droop=0.25, seg=4):  # one leaf along +z, folded at the rib
    v, c = [], []
    for i in range(seg + 1): t = i / seg; ww = w * np.sin(np.pi * min(1, t * 0.94 + 0.06)) ** 0.75 * (1 - 0.35 * t); y = -droop * L * t * t; v += [(-ww, y + fold * ww, t * L), (0, y, t * L), (ww, y + fold * ww, t * L)]; c += [0.82, 1.12, 0.92]
    f = [q for i in range(seg) for q in ((i * 3, i * 3 + 1, i * 3 + 4, i * 3 + 3), (i * 3 + 1, i * 3 + 2, i * 3 + 5, i * 3 + 4))]; return np.array(v, np.float32), np.array(f, np.int32), np.array(c, np.float32)
def fallen(kind, seed):  # a dry leaf with a real outline, veins and a curl: 0 beech, 1 oak, 2 maple
    r = np.random.RandomState(seed); n, m = 46, 23; t, q = np.meshgrid(np.linspace(0, 1, n), np.linspace(-1, 1, m), indexing='ij'); a = np.abs(q)
    if kind == 2:
        th = q * 2.72; k = np.abs(np.cos(th * 1.32)); R = 0.17 * (0.36 + 0.64 * k ** 1.5) * (1 - 0.32 * a ** 2) * (1 + 0.075 * np.abs(((th * 5.5) % 2) - 1)); x = np.sin(th) * R * t; z = np.cos(th) * R * t; vein = np.exp(-((np.abs(np.sin(th * 1.32)) * R * t) / 0.0035) ** 2); vein = np.maximum(vein, 0.6 * (np.abs(((t * 9 - np.abs(np.sin(th * 1.32)) * 4) % 1) - 0.5) < 0.07)); e = t
    else:
        w = 0.062 * np.sin(np.pi * t ** 0.82) ** 0.7 * (1 + 0.10 * ((t * 13) % 1)) if kind == 0 else 0.07 * np.sin(np.pi * t ** 1.25) ** 0.6 * (0.62 + 0.42 * np.abs(np.sin(t * np.pi * 4.4 + 0.3)) ** 0.8)
        x = q * w; z = (t - 0.4) * (0.2 if kind == 0 else 0.25) + a * w * 0.35; vein = np.maximum(np.exp(-(x / 0.0028) ** 2), 0.75 * (np.abs(((t * (8 if kind == 0 else 4.4) - a * 0.8) % 1) - 0.5) < 0.08) * (a < 0.93)); e = a
    c1, c2, ph = r.uniform(-3.2, 3.2), r.uniform(1.0, 5.5) * (1 if r.rand() < 0.7 else -1), r.uniform(0, 6)
    y = c2 * x * x * 1.6 + c1 * z * z * 0.7 + 0.010 * np.sin(z * 38 + ph) * e ** 2 + 0.007 * np.sin(x * 60 + z * 25 + ph * 2) * e - 0.0025 * vein
    P = np.stack([x, y, z], -1).reshape(-1, 3).astype(np.float32); g = noise(P + seed, 26, 3).reshape(t.shape); g2 = noise(P + seed, 70, 5).reshape(t.shape); b = 1.0 + 0.22 * g + 0.10 * g2 + 0.38 * vein - 0.42 * np.clip((e - 0.72 + 0.25 * g) / 0.28, 0, 1) - 0.5 * (g2 > 0.42)
    c = np.stack([b, b * (1 - 0.10 * e), b * (1 - 0.25 * e)], -1).reshape(-1, 3).clip(0.18, 1.7); i = np.arange(n * m).reshape(n, m); f = np.stack([i[:-1, :-1], i[1:, :-1], i[1:, 1:], i[:-1, 1:]], -1).reshape(-1, 4)
    if kind == 2: pass
    u = np.linspace(0, 1, 7); z0 = float(z[0].mean()); st = np.stack([np.stack([0 * u + s, 0.01 * np.sin(u * 3) + 0 * u, z0 + 0.012 - u * 0.07], 1) for s in (-0.0022, 0.0022)], 1).reshape(-1, 3); j = np.arange(6)[:, None] * 2; fs = j + np.array([[0, 1, 3, 2]]) + len(P)
    return np.concatenate([P, st]).astype(np.float32), np.concatenate([f, fs]).astype(np.int32), np.concatenate([c, np.full((14, 3), 0.7)]).astype(np.float32)
def many(parts):  # join (v, f, c) pieces
    V_, F_, C_, o = [], [], [], 0
    for v, f, c in parts: V_.append(v); F_.append(f + o); C_.append(c); o += len(v)
    c = np.concatenate(C_); return np.concatenate(V_), np.concatenate(F_), np.repeat(c[:, None], 3, 1)
def put(part, R, at, s=1): v, f, c = part; return (v * s) @ np.asarray(R).T + np.asarray(at, np.float32), f, c
rs = np.random.RandomState(11)
def tuft(k, n=16, h=0.1, sp=0.1, w=0.008):  # short blades
    P = []
    for i in range(n): a, b = rs.uniform(0, 6.283), rs.uniform(0, 1); r = sp * rs.uniform() ** 0.5; L = h * rs.uniform(0.6, 1.25); v, f, c = leaf(L, w * rs.uniform(0.8, 1.3), 0.1, rs.uniform(0.2, 0.7), 2); c = c * np.linspace(0.55, 1.15, len(c)); P.append(put((v, f, c * rs.uniform(0.85, 1.12)), ry(np.degrees(a)) @ rx(-rs.uniform(35, 82)), (np.sin(a * 3) * r, 0, np.cos(a * 3) * r)))
    return many(P)
def fern(L=0.75, n=9):
    P = []
    for i in range(n):
        a = i * 360 / n + rs.uniform(-14, 14); l_ = L * rs.uniform(0.75, 1.1); m = 13
        for j in range(1, m + 1):
            t = j / m; x, y, z = 0, np.sin(t * 2.1) * l_ * 0.42, t * l_ * 0.95; q = l_ * 0.30 * np.sin(np.pi * min(1, t * 0.85 + 0.12)) ** 0.8; 
            for s in (1, -1): P.append(put(leaf(q, q * 0.16, 0.1, 0.25, 2), ry(a) @ ry(s * (72 - 28 * t)) , ry(a) @ V(0, y, z)))
    return many(P)
def broad(n=6, L=0.6, w=0.24):
    P = []
    for i in range(n): a = i * 360 / n + rs.uniform(-20, 20); e = rs.uniform(18, 48); P.append(put(leaf(L * rs.uniform(0.7, 1.15), w * rs.uniform(0.8, 1.1), 0.35, 0.45, 6), ry(a) @ rx(-e), ry(a) @ V(0, 0.06, 0.05)))
    return many(P)
def reed(n=16, L=0.95): return many([put((lambda q: (q[0], q[1], q[2] * np.linspace(0.6, 1.1, len(q[2]))))(leaf(L * rs.uniform(0.6, 1.15), 0.016, 0.1, rs.uniform(0.05, 0.35), 4)), ry(rs.uniform(0, 360)) @ rx(-rs.uniform(62, 86)), (rs.normal() * 0.09, 0, rs.normal() * 0.09)) for _ in range(n)])
def crown(n, r, L=0.2, w=0.075, flat=0.62):  # a cloud of leaves
    P = []; lf = leaf(L, w, 0.3, 0.35, 2)
    for i in range(n): d = nrm(rs.normal(size=3)); q = r * rs.uniform(0.55, 1) ** 0.5; p = d * q * V(1, flat, 1); k = 0.62 + 0.42 * (d[1] * 0.5 + 0.5) + rs.uniform(-0.1, 0.1); P.append(put((lf[0], lf[1], lf[2] * k), aim(nrm(d + V(0, 0.9, 0) + rs.normal(size=3) * 0.4)) @ ry(rs.uniform(0, 360)), p, rs.uniform(0.75, 1.25)))
    return many(P)
def pad(r=0.2, n=14): a = np.linspace(0.25, 6.05, n); v = np.concatenate([[[0, 0.004, 0]], np.stack([np.sin(a) * r, 0.014 + 0 * a, np.cos(a) * r], 1)]).astype(np.float32); f = np.array([(0, i, i + 1, 0) for i in range(1, n)], np.int32); f[:, 3] = f[:, 2]; return v, np.array([(0, i, i + 1) for i in range(1, n)], np.int32), np.concatenate([[1.1], np.where(np.arange(n) % 2, 0.95, 1.05)]).astype(np.float32)
def coll_of(name, items, mat):  # items: list of (v, f, c)
    c = hidden(name)
    for i, (v, f, col) in enumerate(items): meshobj(f'{name}{i:02d}', v, f, col if np.ndim(col) == 2 else np.repeat(np.asarray(col)[:, None], 3, 1), None, mat, coll=c)
    return c
def props(names, mat, folder='props'):
    c = hidden(names[0])
    for i, k in enumerate(names): o = fort(f'{R_}/{folder}/{k}.npz', mat, coll=c); o.name = f'{i:02d}{k}'
    return c
def yaw(n): r = np.zeros((n, 3), np.float32); r[:, 2] = rs.uniform(0, 6.283, n); return r
def at(x, z): return ground(np.atleast_1d(np.float32(x)), np.atleast_1d(np.float32(z)))[0]
def tile(name, mat, x, z, turn=0, y=None, folder='props', s=1.0): o = fort(f'{R_}/{folder}/{name}.npz', mat, (x, z), turn); o.location[2] = float(at(x, z)[0]) if y is None else y; o.scale = (s, s, s); return o
