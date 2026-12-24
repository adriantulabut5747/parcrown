# Paints an arena. python3 arena.py NAME PASS [scale] [samples] ; PASS: sun | sky | data | patch:K (one tower in a later state)
# The game later lays this picture down as the ground and lights live things to match, so light from the sun and from the sky are kept apart.
import json, sys, os, time; sys.path.insert(0, __file__.rsplit('/', 1)[0])
from render import *; from sdf import *; from noise import noise, fbm, ridge, cells
NAME, PASS = sys.argv[1], sys.argv[2]; SC = float(sys.argv[3]) if len(sys.argv) > 3 else 1.0; SPP = int(sys.argv[4]) if len(sys.argv) > 4 else 48
TILT, DIST = 55.0, 90.0; FW, FV0, FV1 = 11.8, -24.6, 24.6         # half width, lowest and highest line of the frame, in tiles across the middle
W, H = 1200, int(round(1200 * (FV1 - FV0) / (2 * FW))); t0 = time.time(); A = os.path.dirname(os.path.abspath(__file__)); R_ = A + '/../../work'
exec(open(f'{A}/{NAME}.py').read())                                # gives: ground(x, z) -> h, col, rough ; plant(scene) ; LIGHT
clear(); LIGHT(PASS)
def grid(x0, x1, z0, z1, st):
    xs = np.arange(x0, x1 + st / 2, st, np.float32); zs = np.arange(z0, z1 + st / 2, st, np.float32); X, Zz = np.meshgrid(xs, zs); n, m = X.shape; h, col, ro = ground(X.ravel(), Zz.ravel()); i = np.arange(n * m, dtype=np.int32).reshape(n, m); f = np.stack([i[:-1, :-1], i[1:, :-1], i[1:, 1:], i[:-1, 1:]], -1).reshape(-1, 4)
    dat = np.zeros((n * m, 4), np.float32); dat[:, 0] = ro; return np.stack([X.ravel(), h, Zz.ravel()], 1), f, col, dat
GM = fortmat('ground'); st = 0.03 if SC < 0.7 or PASS == 'hero' else 0.0215
meshobj('ground', *grid(-13.2, 13.2, -33, 30.5, st), GM)
def hidden(name):  # a collection that is only ever copied from
    c = bpy.data.collections.new(name); return c
def scatter(coll, P, rot, scl, idx, name='s', wind=0):  # lay copies of what is in a collection
    if not len(P): return
    me = bpy.data.meshes.new(name); P = np.asarray(P, np.float32); w = np.stack([P[:, 0], -P[:, 2], P[:, 1]], 1); me.vertices.add(len(P)); me.vertices.foreach_set('co', w.ravel())
    a = me.attributes.new('rot', 'FLOAT_VECTOR', 'POINT'); a.data.foreach_set('vector', np.asarray(rot, np.float32).ravel()); a = me.attributes.new('scl', 'FLOAT', 'POINT'); a.data.foreach_set('value', np.asarray(scl, np.float32)); a = me.attributes.new('idx', 'INT', 'POINT'); a.data.foreach_set('value', np.asarray(idx, np.int32))
    o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o); o.pass_index = wind
    for q in coll.objects: q.pass_index = wind  # copies carry the number of what they are copied from
    ng = bpy.data.node_groups.new(name, 'GeometryNodeTree'); ng.interface.new_socket('Geometry', in_out='INPUT', socket_type='NodeSocketGeometry'); ng.interface.new_socket('Geometry', in_out='OUTPUT', socket_type='NodeSocketGeometry'); n, l = ng.nodes, ng.links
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
print('ground', round(time.time() - t0)); plant(); print('planted', round(time.time() - t0))
BLUE, RED = fortmat('blue', TEAM[0]), fortmat('red', TEAM[1]); PLACES = [('king', 0, 13, 180, BLUE), ('left', -5.5, 9.5, 180, BLUE), ('right', 5.5, 9.5, 180, BLUE), ('king', 0, -13, 0, RED), ('left', 5.5, -9.5, 0, RED), ('right', -5.5, -9.5, 0, RED)]
def towers(st): return [tile(k + str(st[i]), m, x, z, r, 0.0, 'forts') for i, (k, x, z, r, m) in enumerate(PLACES)]
t = math.radians(TILT); s = bpy.context.scene; hv = max(-FV0, FV1); c = cam((0, DIST * math.sin(t), DIST * math.cos(t)), (0, 0, 0), math.degrees(2 * math.atan((FV1 - FV0) / 2 / DIST)), W, H, SC); os.makedirs(f'{R_}/arena', exist_ok=True)
def go(out, st, border=None):
    T = towers(st)
    if border: s.render.use_border = True; s.render.use_crop_to_border = True; s.render.border_min_x, s.render.border_max_x, s.render.border_min_y, s.render.border_max_y = border
    render(f'{R_}/{os.environ.get("PRE", "arena")}/{out}', True)
    for o in T: me_ = o.data; bpy.data.objects.remove(o); bpy.data.meshes.remove(me_)
if PASS == 'hero':  # the same place seen by someone standing in it: python3 arena.py NAME hero scale samples view
    HX = json.load(open('tools/art/hero_views.json')); vs = eval(sys.argv[5]) if len(sys.argv) > 5 else [HX[NAME]]; cycles(SPP, True); sc_ = bpy.context.scene
    wm = bpy.data.materials.new('water'); n, l = nodes(wm); b = n['Principled BSDF']; b.inputs['Base Color'].default_value = (*lin(dict(rootwater='#2f5a50', larchfall='#33505a', lanternrow='#0e2036')[NAME]), 1); b.inputs['Roughness'].default_value = 0.07; b.inputs['IOR'].default_value = 1.33; nz = n.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 2.6; nz.inputs['Detail'].default_value = 4; bp = n.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = 0.22; bp.inputs['Distance'].default_value = 0.12; tc = n.new('ShaderNodeNewGeometry'); l.new(tc.outputs['Position'], nz.inputs['Vector']); l.new(nz.outputs[0], bp.inputs['Height']); l.new(bp.outputs[0], b.inputs['Normal'])
    bpy.ops.mesh.primitive_plane_add(size=1, location=(0, 0, -0.34)); wp = bpy.context.object; wp.scale = (26.4, 6, 1); wp.data.materials.append(wm)
    sc_.render.film_transparent = True; sc_.render.image_settings.color_mode = 'RGBA'
    for n_, v in enumerate(vs):  # place to stand, place to look at, how wide, how far off is sharp, how soft the rest
        c = cam(*v[:3], 860, 1864, SC); c.data.dof.use_dof = len(v) > 3 and v[4] > 0; c.data.dof.focus_distance = v[3] if len(v) > 3 else 10; c.data.dof.aperture_fstop = 1.0; c.data.lens_unit = 'MILLIMETERS'
        if c.data.dof.use_dof: c.data.dof.aperture_fstop = v[4]
        PL = PLACES; PLACES = [(a, b, d, e, BLUE) for a, b, d, e, f in PL if math.hypot(b - v[0][0], d - v[0][2]) > 5]; go(f'{NAME}_hero{n_ if len(vs) > 1 else ""}.exr', [0] * len(PLACES)); PLACES = PL
    print('done', round(time.time() - t0)); sys.exit()
if PASS == 'data':
    cycles(1, False, 0); s.cycles.use_adaptive_sampling = False; s.cycles.pixel_filter_type = 'BOX'; s.cycles.filter_width = 0.01; vl = s.view_layers[0]; vl.use_pass_position = True; vl.use_pass_object_index = True; s.render.image_settings.media_type = 'MULTI_LAYER_IMAGE' if hasattr(s.render.image_settings, 'media_type') else s.render.image_settings.file_format
    import itertools
    for q in range(3):
        T = towers([q] * 6); s.render.filepath = os.path.abspath(f'{R_}/{os.environ.get("PRE", "arena")}/{NAME}_data{q}.exr'); s.render.image_settings.file_format = 'OPEN_EXR_MULTILAYER'; bpy.ops.render.render(write_still=True)
        for o in T: me_ = o.data; bpy.data.objects.remove(o); bpy.data.meshes.remove(me_)
else:
    for o in bpy.data.objects:  # the game pours the water itself: the picture holds the wet rock behind it
        if o.name.startswith('fall'): o.hide_render = True
    cycles(SPP, True); q = int(sys.argv[5]) if len(sys.argv) > 5 else 0
    if q == 0 and os.environ.get('PATCH'): go(f'{NAME}_{PASS}P.exr', [0] * 6, tuple(map(float, os.environ['PATCH'].split(','))))  # one small window (x0,x1,y0,y1 from the bottom left), blended in by compose.py
    elif q == 0 and os.environ.get('TOP'): go(f'{NAME}_{PASS}T.exr', [0] * 6, (0, 1, float(os.environ['TOP']), 1))  # only the far end, laid over the rest by compose.py
    elif q == 0: go(f'{NAME}_{PASS}0.exr', [0] * 6)
    else:
        import json
        for i, b in enumerate(json.load(open(f'{R_}/arena/{NAME}_boxes.json'))):
            if str(i) not in os.environ.get('REG', '012345'): continue
            st_ = [0] * 6; st_[i] = q; go(f'{NAME}_{PASS}{q}_{i}.exr', st_, b)
print('done', round(time.time() - t0))
