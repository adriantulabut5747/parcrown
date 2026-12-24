# Paints the card pictures: python3 cards.py card[,card] [samples] [scale]. Figures come posed from posed.mjs; every card gets a place of its own.
import sys, os, json, time; sys.path.insert(0, __file__.rsplit('/', 1)[0])
from render import *; from sdf import *; from noise import noise, fbm, ridge, cells
from coat import coat; import mathutils
A = os.path.dirname(os.path.abspath(__file__)); R_ = A + '/../../work'; P_ = R_ + '/cards/posed'; exec(open(f'{A}/flora.py').read()); H3 = lambda s: hexc(s)
NAMES = sys.argv[1].split(','); SPP = int(sys.argv[2]) if len(sys.argv) > 2 else 64; SC = float(sys.argv[3]) if len(sys.argv) > 3 else 1.0; W, H = 512, 640
KIND = 'jungle'
def ground(x, z):  # the floor of each place
    x = np.asarray(x, np.float32); z = np.asarray(z, np.float32); n = len(x); P = np.stack([x, 0 * x, z], 1).astype(np.float32); f1, f2, f3, gr = fbm(P, .45, 4, 41), fbm(P, 1.8, 4, 42), noise(P, 9, 43), noise(P, 26, 44); r = np.hypot(x, z); h = .06 * f1 + .03 * f2 + .006 * f3 + .05 * np.maximum(0, r - 2.2); ro = np.full(n, .95, np.float32); K = KIND
    soil = mix(H3('#5b4830'), H3('#80694a'), m1(ss(-.4, .5, f2))) * (1 + .14 * m1(gr)); grass = mix(H3('#4c6131'), H3('#6c7d42'), m1(ss(-.4, .4, f1))) * (1 + .12 * m1(f3))
    if K in ('jungle', 'canopy', 'nightwood', 'yard', 'field', 'banners', 'garden'): t = ss(-.12, .25, f2 + .5 * f1 + (.25 if K in ('field', 'yard') else 0) - .9 * ss(1.3, .3, np.abs(x + .3 * np.sin(z)))); col = mix(soil, grass, m1(t)); h = h + .02 * t
    elif K in ('path', 'slope', 'burrow'): a_, b_, cc = cells(P + .05 * f2[:, None], 6, 47); peb = ss(.2, .4, b_ - a_) * (cc > .8); dirt = mix(H3('#96794f'), H3('#b59a6c'), m1(ss(-.4, .5, f2))) * (1 + .12 * m1(gr)); dirt = mix(dirt, H3('#b8a98c') * m1(.7 + .4 * cc), m1(peb * .8)); col = mix(dirt, grass, m1(ss(1.4, 2.3, np.abs(x) + .8 * f1))); h = h + .03 * peb; h = h + (.0 if K != 'slope' else .16 * (-z)) ; 
    elif K == 'peak': a = ridge(P, .9, 5, 54); rock = mix(H3('#6d6a68'), H3('#a09a90'), m1(np.clip(a, 0, 1))) * (1 + .12 * m1(gr)); sn = ss(.02, .20, f1 + .4 * f2 - .6 * ss(5.2, 3.4, r)); fr = np.abs(cells(P * (1, 1, 1) + .12 * f2[:, None], 1.6, 48)[0] - cells(P + .12 * f2[:, None], 1.6, 48)[1]); rock = rock * (.45 + .55 * m1(ss(.0, .10, fr))); lich = ss(.18, .5, fbm(P, 2.6, 3, 49)); rock = mix(rock, H3('#8d8a5a'), m1(.45 * lich)); h = h - .05 * ss(.10, .0, fr) * (1 - sn); col = mix(rock, H3('#eef3f6'), m1(sn)); h = h + .22 * a * (1 - sn) + .10 * sn - .5 * ss(-1.5, -5, z); ro = mix(ro, .6, sn); h = h - .30 * ss(.9, 3.0, z)
    elif K in ('court', 'temple', 'stormfort'): a_, b_, cc = cells(P * V(1, 1, 1.1) + .08 * np.stack([f2, 0 * x, f1], 1), 1.5, 53); ed = b_ - a_; j = ss(.02, .09, ed); st = mix(H3('#7d7362'), H3('#a89c86'), m1(cc)) * (1 + .15 * m1(ridge(P, 3.5, 4, 54)) + .08 * m1(gr)); 
    if K == 'temple': st = mix(st, H3('#c0a062'), m1(np.full(n, .35)))
    if K in ('court', 'temple', 'stormfort'): col = mix(mix(soil, grass, m1(ss(-.3, .3, f2))) * .7, st, m1(j)); h = .05 * f1 * 0 + j * (.05 + .03 * (cc - .5)) + .01 * f2; ro = mix(.95, .72 if K != 'stormfort' else .28, j) * np.ones(n, np.float32)
    elif K == 'roof': u = z / .34; row = np.floor(u); v = x / .30 + .5 * (row % 2); c = np.modf(np.abs(np.sin(row * 12.9 + np.floor(v) * 78.2)) * 4375.5)[0]; fv, fu = np.modf(v + 100)[0] - .5, np.modf(u + 100)[0]; round_ = np.sqrt(np.maximum(0, .25 - fv * fv)) * 2; h = .07 * round_ + .07 * fu; col = mix(H3('#2c3a42'), H3('#4c5e66'), m1(c)) * m1(.55 + .5 * round_) * (1 + .1 * m1(gr)); mo = ss(.15, .5, f2); col = mix(col, H3('#4f6242'), m1(mo * .5)); ro = np.full(n, .5, np.float32)
    elif K == 'workshop': v = x / .42; c = np.modf(np.abs(np.sin(np.floor(v) * 12.9)) * 4375.5)[0]; fv = np.abs(np.modf(v + 100)[0] - .5); wg = noise(P * V(9, 1, .8), 1.5, 7); col = mix(H3('#3b2a1d'), H3('#644831'), m1(np.clip(c + .3 * wg, 0, 1))) * (1 + .12 * m1(gr)); g = ss(.5, .46, fv); col = col * m1(.25 + .75 * g); h = .012 * g + .01 * wg; ro = np.full(n, .6, np.float32)
    elif K == 'cinder':  # a bed of burnt coal and clinker, still red in the gaps near the furnace
        a = ridge(P, 1.1, 4, 54); a_, b_, cc = cells(P * V(1, 1, 1.15) + .07 * np.stack([f2, 0 * x, f1], 1), 4.2, 47); a2, b2, c2 = cells(P + .05 * f2[:, None], 9.5, 61); lump = ss(.0, .32, b_ - a_); fine = ss(.0, .30, b2 - a2); near = ss(2.1, .8, r) * ss(-.15, .35, f1 + .5 * f2)
        col = mix(H3('#0e0c0c'), mix(H3('#1d1a19'), H3('#37312e'), m1(cc)), m1(lump)) * (1 + .16 * m1(gr)) * m1(.7 + .3 * fine); ashy = ss(.0, .45, f2) * lump; col = mix(col, H3('#6f665f'), m1(.22 * ashy)); h = h * .5 + .05 * a + .085 * lump * (.35 + .8 * cc) + .018 * fine * (c2 - .2)
        g_ = (1 - lump) ** 5 * near; GLOW[:] = [g_ * .55]; col = mix(col, H3('#ff6a1c'), m1(np.clip(g_, 0, 1))) * m1(1 - .72 * ss(.7, 2.0, z)); h = h - .22 * ss(1.0, 2.8, z); ro = np.full(n, .82, np.float32)
    elif K == 'litter': a_, b_, cc = cells(P + .1 * f2[:, None], 8, 47); col = mix(mix(H3('#33241a'), H3('#5a3f26'), m1(cc)), H3('#3c4426'), m1(ss(.1, .5, f2) * .5)) * (1 + .3 * m1(gr)); h = h + .03 * (cc - .5)
    elif K == 'river': col = mix(H3('#6d6a4e'), H3('#a59a78'), m1(ss(-.4, .5, f2))); h = -.55 + .25 * f1 + 1.1 * ss(2.6, 4.4, np.abs(x)) + 1.0 * ss(-4.5, -7.5, z); col = mix(col, grass, m1(ss(-.05, .2, h)))
    return h.astype(np.float32), np.clip(col, .003, 1).astype(np.float32), ro.astype(np.float32)
GLOW = []; TEAM = '#2f7df0'
def figure(n, f):
    v = np.fromfile(f'{P_}/{f}.v', np.float32).reshape(-1, 6); uv = np.fromfile(f'{P_}/{f}.uv', np.float32).reshape(-1, 2); i = np.fromfile(f'{P_}/{f}.i', np.uint32).astype(np.int32).reshape(-1, 3); o = meshobj(f, v[:, :3], i); me = o.data; ul = me.uv_layers.new(name='uv'); lv = np.empty(len(me.loops), np.int32); me.loops.foreach_get('vertex_index', lv); q = uv.copy(); q[:, 1] = 1 - q[:, 1]; ul.data.foreach_set('uv', q[lv].ravel()); N = np.stack([v[:, 3], -v[:, 5], v[:, 4]], 1); N /= np.maximum(1e-6, np.linalg.norm(N, axis=1, keepdims=True)); me.normals_split_custom_set_from_vertices(N.tolist())
    if SMOOTH:  # close portraits: weld the seams and round the outline, keeping the baked shading
        _, w = np.unique(np.round(v[:, :3] * 2e4).astype(np.int64), axis=0, return_inverse=True); w = w.ravel(); P = np.zeros((w.max() + 1, 3), np.float32); P[w] = v[:, :3]; j = w[i]; ok = (j[:, 0] != j[:, 1]) & (j[:, 1] != j[:, 2]) & (j[:, 0] != j[:, 2]); first = np.zeros(len(j), bool); first[np.unique(np.sort(j, 1), axis=0, return_index=True)[1]] = True; ok &= first; i2 = i[ok]; bpy.data.objects.remove(o); o = meshobj(f, P, j[ok].astype(np.int32)); me = o.data; ul = me.uv_layers.new(name='uv'); ul.data.foreach_set('uv', q[i2.ravel()].ravel()); me.normals_split_custom_set(N[i2.ravel()].tolist())
        sb = o.modifiers.new('s', 'SUBSURF'); sb.levels = sb.render_levels = 2; sb.use_custom_normals = True; sb.boundary_smooth = 'PRESERVE_CORNERS'
    m = bpy.data.materials.get('u_' + n)
    if not m:
        m = bpy.data.materials.new('u_' + n); nn, l = nodes(m); b = nn['Principled BSDF']
        def im(k, srgb): t = nn.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(f'{P_}/{n}_{k}.png'); t.image.colorspace_settings.name = 'sRGB' if srgb else 'Non-Color'; return t
        a, no, r = im('a', 1), im('n', 0), im('r', 0); sp = nn.new('ShaderNodeSeparateColor'); l.new(r.outputs[0], sp.inputs[0]); s2 = nn.new('ShaderNodeSeparateColor'); l.new(a.outputs[0], s2.inputs[0]); tm = nn.new('ShaderNodeMix'); tm.data_type = 'RGBA'; tm.blend_type = 'MULTIPLY'; tm.inputs['Factor'].default_value = 1; vl = nn.new('ShaderNodeMath'); vl.operation = 'MULTIPLY'; vl.inputs[1].default_value = 1.6; l.new(s2.outputs[0], vl.inputs[0]); tm.inputs[6].default_value = (*lin(TEAM), 1); l.new(vl.outputs[0], tm.inputs[7]); mx = nn.new('ShaderNodeMix'); mx.data_type = 'RGBA'; l.new(sp.outputs[2], mx.inputs['Factor']); l.new(a.outputs[0], mx.inputs[6]); l.new(tm.outputs[2], mx.inputs[7]); l.new(mx.outputs[2], b.inputs['Base Color']); l.new(sp.outputs[0], b.inputs['Roughness'])
        def ramp(a0, a1, b0, b1): q = nn.new('ShaderNodeMapRange'); q.inputs[1].default_value = a0; q.inputs[2].default_value = a1; q.inputs[3].default_value = b0; q.inputs[4].default_value = b1; l.new(sp.outputs[1], q.inputs[0]); return q
        lt = nn.new('ShaderNodeMath'); lt.operation = 'LESS_THAN'; lt.inputs[1].default_value = .49; l.new(sp.outputs[1], lt.inputs[0]); mr = ramp(0, .47, 0, 1); mm = nn.new('ShaderNodeMath'); mm.operation = 'MULTIPLY'; l.new(mr.outputs[0], mm.inputs[0]); l.new(lt.outputs[0], mm.inputs[1]); l.new(mm.outputs[0], b.inputs['Metallic']); ge = ramp(.5, 1, 0, 6); l.new(ge.outputs[0], b.inputs['Emission Strength']); l.new(mx.outputs[2], b.inputs['Emission Color']); nm = nn.new('ShaderNodeNormalMap'); nm.inputs['Strength'].default_value = 1; l.new(no.outputs[0], nm.inputs['Color']); l.new(nm.outputs[0], b.inputs['Normal']); b.inputs['Subsurface Weight'].default_value = .06; b.inputs['Subsurface Radius'].default_value = (.05, .02, .01)
    me.materials.append(m); return o
def area(pos, power, col, size=1.6, look=(0, .8, 0)): l = bpy.data.lights.new('a', 'AREA'); l.energy = power; l.color = col; l.size = size; o = bpy.data.objects.new('a', l); bpy.context.scene.collection.objects.link(o); o.location = Z(pos); o.rotation_euler = (Vector(Z(look)) - o.location).to_track_quat('-Z', 'Y').to_euler(); return o
def spread(c, n, k, box, scl, name, avoid=1.1, ymul=1, cam_=None):
    x = rs.uniform(box[0], box[1], n); z = rs.uniform(box[2], box[3], n); r = np.hypot(x, z * .9); q = r > avoid
    if CAMC is not None: d = np.array(CAMC); t = np.clip((z - 0) / d[2], 0, 1); q &= ~((np.abs(x - d[0] * t) < .55 + .5 * (1 - t)) & (z > 0))
    x, z = x[q], z[q]; scatter(c, np.stack([x, at(x, z) - .02, z], 1), yaw(len(x)), rs.uniform(scl[0], scl[1], len(x)), rs.randint(0, k, len(x)), name)
CAMC = None
def place(kind):
    S = fortmat('props'); GR = leafmat('grass', ('#46602f', '#62793e', '#788849'), .9, .3); LF = leafmat('leaf', ('#2f5a28', '#4f8036', '#7da544'), .8, .45); DL = leafmat('dark', ('#1f4420', '#3a6832', '#5c8842'), .7, .4, .45); AU = leafmat('autumn', ('#8a4a1c', '#c07a2c', '#d9a23c'), 1.2, .4)
    tf = lambda n, s, a=.8: spread(coll_of('tufts', [tuft(i, 22, .16, .14, .011) for i in range(7)], GR), n, 7, (-6, 6, -8, 3.4), s, 'grass', a); fn = lambda n, box, s=(.7, 1.3), a=1.5: spread(coll_of('fern', [fern(.7 + .12 * i, 8 + i) for i in range(4)], LF), n, 4, box, s, 'ferns', a); br = lambda n, box, s=(.7, 1.4), a=1.6: spread(coll_of('broad', [broad(6 + i, .55 + .1 * i) for i in range(4)], DL), n, 4, box, s, 'broads', a); rk = lambda n, box, s=(.3, .9), a=1.6: spread(props([f'rock{i}' for i in range(5)], S), n, 5, box, s, 'rocks', a)
    def trees(P, mat=None, k=300, lf=1.0):
        tr = props(['tree0', 'tree1', 'tree2'], S); P = np.array(P, np.float32); y = at(P[:, 0], P[:, 1]) - .1; Rz = yaw(len(P)); Ii = np.arange(len(P)) % 3; scatter(tr, np.stack([P[:, 0], y, P[:, 1]], 1), Rz, P[:, 2], Ii, 'trees'); cr = coll_of('crown', [crown(k, 1.0, .24, .09) for _ in range(4)], mat or LF); C, Sx = [], []
        for p, r, s, i, yy in zip(P, Rz, P[:, 2], Ii, y):
            for q in np.load(f'{R_}/props/tree{i}.npz')['tips']:
                for _ in range(2): C.append(V(p[0], yy, p[1]) + (ry(np.degrees(r[2])) @ q) * s + rs.normal(size=3) * .4); Sx.append(s * rs.uniform(.8, 1.3) * lf)
        scatter(cr, np.array(C, np.float32), yaw(len(C)), Sx, rs.randint(0, 4, len(C)), 'crowns')
    def bank(z, n, y0, y1, mat=DL, w=9, s=(.9, 1.8)): c = coll_of('bk', [crown(320, 1.0, .26, .1) for _ in range(3)], mat); x = rs.uniform(-w, w, n); y = rs.uniform(y0, y1, n); scatter(c, np.stack([x, y, z + rs.uniform(-1.2, 1.2, n)], 1), yaw(n), rs.uniform(*s, n), rs.randint(0, 3, n), 'bank')
    def water(y=-.02, col=(.05, .16, .13)):
        n = 260; xs, zs = np.linspace(-9, 9, n, dtype=np.float32), np.linspace(-11, 5, n, dtype=np.float32); X, Q = np.meshgrid(xs, zs); p = np.stack([X.ravel(), 0 * X.ravel(), Q.ravel()], 1); r = np.hypot(p[:, 0], p[:, 2] - .2); hh = .022 * fbm(p * V(1, 1, 1.8), 1.6, 4, 9) + .035 * np.sin(r * 9.5) * np.exp(-r * .8); i = np.arange(n * n, dtype=np.int32).reshape(n, n); f = np.stack([i[:-1, :-1], i[1:, :-1], i[1:, 1:], i[:-1, 1:]], -1).reshape(-1, 4); m = bpy.data.materials.new('water'); b = nodes(m)[0]['Principled BSDF']; b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Roughness'].default_value = .06; b.inputs['Transmission Weight'].default_value = .55; b.inputs['IOR'].default_value = 1.33; meshobj('water', np.stack([p[:, 0], y + hh, p[:, 2]], 1), f, None, None, m)
    J = [(-3.4, -4.2, .62), (3.6, -4.8, .6), (-1.6, -7.5, .66), (1.9, -8.2, .7), (-5.6, -7.6, .7), (5.6, -8, .7)]
    if kind == 'jungle': tf(1400, (.8, 1.6)); fn(60, (-4.5, 4.5, -5, 1.6)); br(40, (-4.5, 4.5, -6, .6)); rk(12, (-4, 4, -5, 1)); trees(J); bank(-9.5, 50, .5, 5.5); spread(props(['shroom'], S), 16, 1, (-3, 3, -2.4, 1.4), (.4, .8), 'sh', .95)
    elif kind == 'canopy': tf(700, (.8, 1.5)); fn(40, (-4.5, 4.5, -4, 1.6)); trees([(-2.3, -2.2, .6), (3.0, -3.0, .62), (-.6, -6, .6), (4.8, -6.5, .7), (-4.8, -5.5, .7)], LF); bank(-8.5, 60, .5, 6.5, LF); bank(-1.5, 7, 2.75, 3.1, DL, 3.2, (.35, .6))
    elif kind == 'burrow': tf(1500, (.8, 1.7), 1.2); rk(9, (-4, 4, -5, 1)); bank(-11, 30, -.4, 1.2, LF, 10); trees([(-5.4, -9.5, .6), (5.2, -9, .55)])
    elif kind == 'nightwood': tf(900, (.8, 1.6)); fn(70, (-4, 4, -4.5, 1.7), (.7, 1.4), 1.2); trees([(-2.1, -2.6, .62), (2.5, -3.4, .62), (-.3, -6.4, .7), (-4.6, -5, .7), (4.9, -6, .7)], DL); bank(-8.5, 34, 1, 6, DL)
    elif kind == 'path': tf(1500, (.8, 1.7), .5); fn(24, (-5, 5, -5, 1)); trees([(-3.8, -5, .62), (4.0, -5.6, .62), (-5.6, -9, .7), (5.6, -10, .7)], AU); bank(-11.5, 26, .2, 2.4, AU, 10)
    elif kind == 'river': water(); fn(40, (-6, 6, -8, -3), (.8, 1.5), 3); br(34, (-6, 6, -8, -3), (.8, 1.6), 3); trees([(-4.4, -6.2, .7), (4.6, -6.6, .7), (.6, -9, .75)]); bank(-9.5, 46, .4, 5, DL); rk(10, (-4, 4, -4, .5), (.3, .7), 1.8)
    elif kind == 'peak': rk(16, (-5, 5, -5, 1.6), (.4, 1.5), 1.5); [tile(f'cliff{i % 2}', S, x, z, r, y, s=s) for i, (x, z, r, y, s) in enumerate([(-7, -11, 10, -2.2, 1.3), (6.8, -13, -12, -3, 1.5), (0, -19, 0, -3.5, 1.7)])]
    elif kind == 'temple': [tile(k, S, x, z, r, .0, s=s) for k, x, z, r, s in (('statue_snapper', -2.7, -2.3, 34, .8), ('statue_parrot', 2.8, -2.5, -30, .8))]; fn(24, (-4.5, 4.5, -5, 0), (.6, 1.1), 2); bank(-8.5, 26, 2, 6, LF)
    elif kind == 'roof': [tile('left0', S, x, z, r, y, 'forts', s) for x, z, r, y, s in ((-3.7, -6.2, 20, -2.4, 1.2), (4.4, -8.6, -14, -2.6, 1.3))]; bank(-10, 22, -.8, 1, DL, 10)
    elif kind == 'garden': tf(1000, (.7, 1.3)); PK = leafmat('pink', ('#c8606a', '#e79a98', '#f7d2c8'), 1.4, .5); trees([(-2.7, -2.7, .55), (3.1, -3.4, .58), (.4, -6.4, .62), (-5, -6, .62), (5.2, -7, .62)], PK, 260); bank(-8.6, 22, .2, 3.6, PK); [tile(f'kerb{i % 4}', S, x, -2.9, 0) for i, x in enumerate((-3.1, -1.05, 1.0, 3.05))]
    elif kind == 'court': tile('right0', S, -2.9, -5.4, 18, 0, 'forts', 1.0); tile('left0', S, 3.6, -6.4, -20, 0, 'forts', 1.0); [tile(f'kerb{i % 4}', S, x, -2.7, 0) for i, x in enumerate((-3.2, 3.2))]; bank(-10.5, 20, 1, 5, DL)
    elif kind == 'yard': tf(1600, (.8, 1.6), .7); fn(12, (-5, 5, -5, 0)); trees([(-3.8, -6, .62), (4.6, -7, .66)], LF); bank(-10.5, 24, .4, 3, LF, 10); fence(S)
    elif kind == 'banners': tf(1300, (.7, 1.4), .7); tile('king0', S, .4, -8.4, 0, 0, 'forts', 1.1); bank(-12, 18, .4, 3.6, DL, 10); flagsets()
    elif kind == 'field': tf(2000, (.8, 1.7), 1.0); fn(16, (-5, 5, -5, 1.2), (.6, 1), 1.9); rk(8, (-4, 4, -4, 1)); trees([(-4.8, -7, .6), (5, -9, .66)], LF); bank(-12, 22, -.2, 1.5, LF, 10)
    elif kind == 'workshop': wall(S)
    elif kind == 'cinder': rk(20, (-5, 5, -6, 1.6), (.4, 1.2), 1.6); [tile(f'cliff{i % 2}', S, x, z, r, y, s=1.1) for i, (x, z, r, y) in enumerate([(-5.2, -5.5, 30, -.6), (5.2, -6, -30, -.6), (0, -9.5, 0, -.8)])]
    elif kind == 'litter': fn(20, (-3.4, 3.4, -3, 1.2), (.6, 1.0), 1.5); br(14, (-3.4, 3.4, -3.4, .6), (.6, 1.1), 1.6); FA = leafmat('fallen', ('#4a2a15', '#7c451b', '#94652c', '#5c4023', '#a27c3c'), 1.6, .22, .52); c = coll_of('fl', [fallen(i % 3, 40 + i) for i in range(18)], FA); n = 6200; x, z = rs.uniform(-3.4, 3.4, n), rs.uniform(-4.2, 2.2, n); up = rs.uniform(0, 1, n) ** 3; r = np.stack([rs.normal(0, .16 + .5 * up, n), rs.uniform(0, 6.3, n) * 0 + rs.normal(0, .16 + .5 * up, n), rs.uniform(0, 6.3, n)], 1); y = at(x, z) + .008 + .035 * rs.uniform(0, 1, n) + .05 * up; scatter(c, np.stack([x, y, z], 1), r, rs.uniform(.75, 1.3, n) * 1.15, rs.randint(0, 18, n), 'fallen'); trees([(-1.9, -2.7, .6), (2.3, -3.6, .6)], DL); bank(-6.5, 24, .4, 4, DL)
    elif kind == 'slope': tf(1300, (.8, 1.6), 1.2); rk(12, (-4, 4, -5, 1.2), (.3, .8), 1.7); [tile(f'kerb{i % 4}', S, sx * 2.3, z, 90) for i, (sx, z) in enumerate(((-1, -3), (1, -3.4), (-1, -5.4), (1, -5.8)))]; trees([(-4, -6, .62), (4.2, -7, .62)], LF); bank(-10.5, 26, 1.4, 4.4, LF, 10)
    elif kind == 'stormfort': tile('left0', S, 0, 0, 8, 0, 'forts', 1.15); fn(20, (-5, 5, -5, 2), (.7, 1.2), 2.6); trees([(-4, -4.6, .75), (4.6, -5, .75)], DL); bank(-9.5, 22, .4, 4, DL)
def fence(S):
    v, f, c = [], [], []; o = 0
    def box(p, s, k, r=0):
        nonlocal o; q = np.array([(x, y, z) for x in (-1, 1) for y in (-1, 1) for z in (-1, 1)], np.float32) * np.array(s) / 2; q = q @ np.asarray(rz(r)).T + np.array(p); q += rs.normal(size=q.shape) * .012; v.append(q); f.append(np.array([(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)]) + o); c.append(np.repeat(H3(k)[None], 8, 0) * rs.uniform(.75, 1.15)); o += 8
    for i in range(9): x = -4 + i; box((x, .55, -1.9), (.15, 1.2, .13), '#7d5c3a', rs.uniform(-4, 4))
    for i in range(8):
        for y in (.38, .82): box((-3.5 + i, y + rs.uniform(-.03, .03), -1.81), (1.06, .12, .06), '#8e6b45', rs.uniform(-3, 3))
    d = np.zeros((o, 4), np.float32); d[:, 0] = .85; m = meshobj('fence', np.concatenate(v), np.concatenate(f), np.concatenate(c).astype(np.float32), d, S, False); b = m.modifiers.new('b', 'BEVEL'); b.width = .014; b.segments = 2
FLAG = lambda: '#a3211c' if TEAM != '#2f7df0' else '#1f5fc8'
def flagsets():
    for x, z, h, col, ph in ((-1.75, -1.5, 3.1, FLAG(), 0), (1.7, -2.1, 3.3, FLAG(), 2), (-3.4, -3.6, 3.3, '#c8973c', 4), (3.6, -4.2, 3.4, '#c8973c', 1)):
        n, m_ = 170, 300; u, v = np.meshgrid(np.linspace(0, 1, n), np.linspace(0, 1, m_)); X = x + (u - .5) * 1.05; tail = .22 * (np.abs(u - .5) * 2) * ss(.7, 1, v); Y = h - v * 1.9 + tail * -1; Zz = z + .10 * (1 + np.sin(v * 5 + u * 3 + ph)) * v + .05 * np.sin(u * 9 + ph); i = np.arange(n * m_, dtype=np.int32).reshape(m_, n); f = np.stack([i[:-1, :-1], i[1:, :-1], i[1:, 1:], i[:-1, 1:]], -1).reshape(-1, 4); c = np.repeat(H3(col)[None], n * m_, 0).copy(); U_, V_ = (u - .5).ravel() * 1.05, (v.ravel() - .40) * 1.9; ed = np.minimum(np.minimum(u, 1 - u) * 1.05, np.minimum(v * 1.9, (1 - v) * 1.9)).ravel(); go, ge = H3('#e0b34a'), H3('#f4cf6c'); mx = lambda c, k, w: c + (k - c) * w[:, None]
        weave = 1 + .05 * np.sin(U_ * 420) * np.sin(V_ * 420); fold = .86 + .14 * np.sin(v.ravel() * 5 + u.ravel() * 9 + ph); c = c * (weave * fold)[:, None]
        r_ = np.hypot(U_, V_); cy = V_ + .015; sp = np.abs(((U_ + .165) / .0825) % 2 - 1); top = -.085 + .125 * (1 - sp) + .03 * (np.abs(U_) / .165); crown = np.minimum(np.minimum(cy - top, .105 - cy), .165 - np.abs(U_) - .25 * np.clip(cy, -.1, .1) * -1 * .3)  # a three-pointed crown
        ball = np.min([np.hypot(U_ - q, cy - w) for q, w in ((0, -.115), (-.165, -.085), (.165, -.085))], 0); band_ = np.abs(cy - .062) - .008; dots = np.min([np.hypot(U_ - q, cy - .02) for q in (-.09, 0, .09)], 0)
        w = np.maximum.reduce([ss(.055, .049, ed), ss(.007, .001, np.abs(ed - .085) - .003), ss(.017, .012, np.abs(r_ - .272)), ss(.004, .0, np.abs(r_ - .305) - .003), ss(-.002, .003, crown), ss(.026, .021, ball)]); dk = np.maximum(ss(.003, -.002, band_), ss(.017, .012, dots)) * ss(-.002, .003, crown)
        c = mx(mx(c, ge * weave[:, None], w), c * .5 if False else H3(col) * .7, dk).clip(0, 1); d = np.zeros((n * m_, 4), np.float32); d[:, 0] = .8; mt = fortmat('cloth' + str(ph)); meshobj('flag', np.stack([X.ravel(), Y.ravel(), Zz.ravel()], 1), f, c.astype(np.float32), d, mt)
        for (p, s) in (((x, h / 2, z - .1), (.035, h)),): bpy.ops.mesh.primitive_cylinder_add(radius=s[0], depth=s[1], location=Z(p)); bpy.context.object.data.materials.append(bpy.data.materials.get('wood') or solid('wood', '#6a4a2c', .7))
        bpy.ops.mesh.primitive_cylinder_add(radius=.028, depth=1.2, location=Z((x, h, z)), rotation=(0, math.pi / 2, 0)); bpy.context.object.data.materials.append(bpy.data.materials.get('gold') or solid('gold', '#d9a63c', .28, 1))
def solid(n, c, r, m=0): q = bpy.data.materials.new(n); b = nodes(q)[0]['Principled BSDF']; b.inputs['Base Color'].default_value = (*lin(c), 1); b.inputs['Roughness'].default_value = r; b.inputs['Metallic'].default_value = m; return q
def wall(S):  # the workshop: planks, shelves, big brass wheels
    KW = solid('wood2', '#4a3320', .75)
    bpy.ops.mesh.primitive_cube_add(size=1, location=Z((0, 2, -2.9)), scale=(12, .1, 8)); bpy.context.object.data.materials.append(solid('behind', '#120c07', .9))
    for i in range(16): x = -4 + i * .52; bpy.ops.mesh.primitive_cube_add(size=1, location=Z((x, 2, -2.6 + rs.uniform(-.03, .03))), scale=(.5, .08, 4.4)); bpy.context.object.data.materials.append(solid(f'pl{i}', ('#4a3320', '#5a3f27', '#3e2b1b')[i % 3], .75))
    G, I = solid('brass', '#c8963c', .3, 1), solid('iron', '#4c4a48', .45, 1)
    for x, y, r, n, m in ((-1.35, 1.9, .82, 16, G), (.0, 2.65, .52, 11, I), (1.45, 1.75, .98, 19, G), (2.6, 2.9, .6, 12, I), (-2.5, 3.0, .55, 11, G)): gear(x, y, -2.35 + rs.uniform(0, .12), r, n, m)
def gear(x, y, z, r, n, m, t=.12):
    a = np.linspace(0, 2 * np.pi, n * 8, endpoint=False); k = np.arange(n * 8) % 8; R = np.where((k > 1) & (k < 6), r, r * .84); o = np.stack([np.cos(a) * R, np.sin(a) * R], 1); i_ = np.stack([np.cos(a), np.sin(a)], 1) * r * .66; h_ = np.stack([np.cos(a), np.sin(a)], 1) * r * .2; N = len(a); v, f = [], []
    def ringm(A, B):
        s = len(v); [v.extend([(*p, zz) for p in q]) for q in (A, B) for zz in (t / 2, -t / 2)]; 
        for j in range(N): q = (j + 1) % N; a0, a1, b0, b1 = s, s + N, s + 2 * N, s + 3 * N; f.extend([(a0 + j, a0 + q, b0 + q, b0 + j), (a1 + q, a1 + j, b1 + j, b1 + q), (a1 + j, a1 + q, a0 + q, a0 + j), (b0 + j, b0 + q, b1 + q, b1 + j)])
    ringm(o, i_); ringm(h_, h_ * .45); 
    for s in range(5): th = s * 2 * np.pi / 5; d = np.array([np.cos(th), np.sin(th)]); p = np.array([-d[1], d[0]]) * r * .07; q = len(v); v.extend([(*(d * rr + sg * p), zz) for rr in (r * .17, r * .7) for sg in (1, -1) for zz in (t * .35, -t * .35)]); f.extend([(q, q + 2, q + 6, q + 4), (q + 1, q + 5, q + 7, q + 3), (q, q + 4, q + 5, q + 1), (q + 2, q + 3, q + 7, q + 6)])
    ob = meshobj('gear', np.array(v, np.float32) + np.array([x, y, z], np.float32), np.array(f, np.int32), None, None, m, False); b = ob.modifiers.new('b', 'BEVEL'); b.width = .012; b.segments = 2
def netmesh(c, r):  # a thrown net closing round the bird: two-strand rope, knots where they cross, lead weights on the rim
    M_ = solid('rope', '#cda86a', .85); K_ = solid('knot', '#a87f48', .9); n = 11; rs = np.random.RandomState(4)
    def p(u, v):
        q = max(abs(u), abs(v)); a = (math.atan2(v, u) if q > 1e-6 else 0) + .30; f = q * 1.98; w = 1 + .05 * math.sin(a * 3 + 1) + .035 * math.sin(a * 5 + f * 3); R = r * .60 * w; fl = max(0, q - .78) ** 2 * 5.5
        sag = .018 * math.sin(u * 19) * math.sin(v * 19); return np.array([c[0] + math.cos(a) * (R * math.sin(f) * 1.10 + fl * r * .5 - sag), c[1] + .06 + R * math.cos(f) * .98 - fl * .10 - sag - .05 * math.sin(a * 5 + 1) * q ** 4, c[2] + math.sin(a) * (R * math.sin(f) * .95 + fl * r * .5)])
    def rope(P, rad, m):
        P = np.array(P); T_ = np.gradient(P, axis=0); T_ /= np.linalg.norm(T_, axis=1)[:, None] + 1e-9; s = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]); A = np.cross(T_, [.13, .97, .21]); A /= np.linalg.norm(A, axis=1)[:, None] + 1e-9; B = np.cross(T_, A)
        for k in range(3):
            h = s * (2.1 / rad / 6) * 2 + k * 2.0944; Q = P + (A * np.cos(h)[:, None] + B * np.sin(h)[:, None]) * rad * .55; cu = bpy.data.curves.new('r', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = rad * .62; cu.bevel_resolution = 2; sp = cu.splines.new('POLY'); sp.points.add(len(Q) - 1); sp.points.foreach_set('co', np.stack([Q[:, 0], -Q[:, 2], Q[:, 1], np.ones(len(Q))], 1).astype(np.float32).ravel()); o = bpy.data.objects.new('r', cu); bpy.context.scene.collection.objects.link(o); cu.materials.append(m)
    def ball(q, R, m): bpy.ops.mesh.primitive_uv_sphere_add(radius=R, location=Z(q), segments=20, ring_count=12); bpy.context.object.data.materials.append(m); bpy.ops.object.shade_smooth(); return bpy.context.object
    for d in range(2):
        for i in range(n):
            t = i / (n - 1) * 2 - 1; L = [s / 130 - 1 for s in range(261)]; rope([p(t, s) if d else p(s, t) for s in L], .0135 if abs(t) < .99 else .021, M_)
    for i in range(n):
        for j in range(n): o = ball(p(i / (n - 1) * 2 - 1, j / (n - 1) * 2 - 1), .026, K_); o.scale = (1.15, .8, 1); o.rotation_euler = tuple(rs.uniform(0, 3, 3))
    pb = bpy.data.materials.get('lead') or solid('lead', '#6c6a66', .38, 1)
    for k in range(16): a = k / 16 * 6.283; u, v = math.cos(a), math.sin(a); m = max(abs(u), abs(v)); q = p(u / m, v / m); q[1] -= .05; o = ball(q, .058, pb); o.scale = (.82, .82, 1.25)
def frame(J, cp):  # looks at the first figure and picks the lens so it fills the card; the others count by half
    cp = V(*cp); B = []
    for n_, f_ in J['files']: v = np.fromfile(f'{P_}/{f_}.v', np.float32).reshape(-1, 6)[:, :3]; B.append(v[::7])
    m = B[0]; k = J.get('with', .45); cl = (m.min(0) + m.max(0)) / 2; P = [m] + [cl + (b - cl) * (1 if J.get('all') else k) for b in B[1:]]; P = np.concatenate(P)
    if 'near' in J: dd = np.linalg.norm(P - cp, axis=1); P = P[dd < np.quantile(dd, J['near'])]; cl = (P.min(0) + P.max(0)) / 2
    if 'crop' in J: P = P[(P[:, 1] > J['crop'][0]) & (P[:, 1] < J['crop'][1])]; cl = (P.min(0) + P.max(0)) / 2
    for _ in range(4):
        d = cl - cp; L = np.linalg.norm(d); d = d / L; r = np.cross(d, (0, 1, 0)); r = r / np.linalg.norm(r); u = np.cross(r, d); q = P - cp; z = q @ d; x, y = (q @ r) / z, (q @ u) / z; cx, cy = (np.percentile(x, 1) + np.percentile(x, 99)) / 2, (np.percentile(y, .5) + np.percentile(y, 99.5)) / 2; cl = cl + r * cx * L + u * (cy - J.get('up', 0)) * L
    hy = (np.percentile(y, 99.5) - np.percentile(y, .5)) / 2; hx = (np.percentile(x, 99) - np.percentile(x, 1)) / 2; h = max(hy / J.get('fy', .80), hx / (J.get('fx_', .92) * W / H)); zm = (m - cp) @ d; return tuple(cl), math.degrees(2 * math.atan(h * J.get('zoom', 1))), float(np.percentile(zm, 22))
def hero(c, J):  # the figure of a hand card alone, lit like a studio portrait: warm key, cool fill, two hard lights from behind in the colour of its card
    clear(); GLOW.clear(); cp = J['cam'][0]; k = J.get('light', {}); sky(k.get('top', '#8fb0cc'), k.get('hor', '#e8dcc4'), k.get('low', '#2a2622'), k.get('env', .42)); L = np.array(cp); D = float(np.linalg.norm(L - (0, .8, 0))) / 4.2
    for q_, (n_, f_) in enumerate(J['files']):
        figure(n_, f_)
        if os.environ.get('HAIR', '1') == '1': coat(n_, f_, P_, f'{P_}/{n_}_a.png', J['u'][q_][6] if len(J['u'][q_]) > 6 else 1, .55 if q_ else 1)
    if 'net' in J: netmesh(J['net'][:3], J['net'][3])
    cl, fov, foc = frame(J, cp); q = k.get('k', 1); rc = lin(k.get('rim', '#cfe6ff')); at_ = tuple(cl); s_ = k.get('side', -1); z0 = cl[2]
    area((s_ * 2.6, cl[1] + 2.5, z0 + 3.0), 250 * q * k.get('key', 1), lin(k.get('keyc', '#ffe3ba')), 1.5, at_); o_ = area((-s_ * 3.0, cl[1] + .3, z0 + 2.6), 62 * q, lin(k.get('fill', '#9cc4e6')), 2.6, at_)
    for x_, p_ in ((-s_ * 2.0, 470), (s_ * 2.2, 290)): o_ = area((x_, cl[1] + 1.5, z0 - 2.3), p_ * q * k.get('rk', 1), rc, .9, at_)
    o_ = area((0, cl[1] - 1.7, z0 + 1.6), 26 * q, rc, 2.0, at_)
    if c == 'h_furnace': area((.2, .8, 1.2), 60, lin('#ff7a2a'), .5, (0, 0, 3))
    cm = cam(cp, cl, fov, W, H, SC); bpy.context.view_layer.update(); cm.matrix_world = cm.matrix_world @ mathutils.Matrix.Rotation(math.radians(J.get('roll', 0)), 4, 'Z'); cycles(SPP, True, 4); sc = bpy.context.scene; sc.render.film_transparent = True; vl = sc.view_layers[0]; vl.use_pass_z = True
    sc.render.image_settings.media_type = 'MULTI_LAYER_IMAGE' if hasattr(sc.render.image_settings, 'media_type') else sc.render.image_settings.file_format; sc.render.filepath = os.path.abspath(f'{R_}/cards/{c}.exr'); sc.render.image_settings.file_format = 'OPEN_EXR_MULTILAYER'; bpy.ops.render.render(write_still=True)
def scene(c):
    global KIND, CAMC, rs, W, H, TEAM, SMOOTH; J = json.load(open(f'{P_}/{c}.json')); W, H = J.get('size', (512, 640)); TEAM = J.get('team', '#2f7df0'); clear(); rs = np.random.RandomState(sum(map(ord, c)) * 7); globals()['rs'] = rs; KIND = J['set']; SMOOTH = J.get('smooth', 0); (cp, cl, fov, foc) = J['cam']; CAMC = cp; GLOW.clear()
    t, h, g, p = J['sky']; sky(t, h[:7], g, p); s = J['sun']; sun(s[:3], s[3], lin(s[4]), 2.0)
    if J.get('hero'): return hero(c, J)
    if 'key' in J: k = J['key']; area(k[:3], k[3], lin(k[4]), 1.8)
    n = 330; xs, zs = np.linspace(-9, 9, n, dtype=np.float32), np.linspace(-14, max(4.2, cp[2] + .6), n, dtype=np.float32); X, Q = np.meshgrid(xs, zs); hh, col, ro = ground(X.ravel(), Q.ravel()); i = np.arange(n * n, dtype=np.int32).reshape(n, n); f = np.stack([i[:-1, :-1], i[1:, :-1], i[1:, 1:], i[:-1, 1:]], -1).reshape(-1, 4); d = np.zeros((n * n, 4), np.float32); d[:, 0] = ro
    if GLOW: d[:, 3] = GLOW[0] * .8
    meshobj('ground', np.stack([X.ravel(), hh, Q.ravel()], 1), f, col, d, fortmat('ground')); place(KIND)
    for q_, (n_, f_) in enumerate(J['files']):
        figure(n_, f_)
        if os.environ.get('HAIR', '1') == '1': coat(n_, f_, P_, f'{P_}/{n_}_a.png', J['u'][q_][6] if len(J['u'][q_]) > 6 else 1, .55 if q_ and not J.get('raw') else 1)
    if 'net' in J: q = np.fromfile(f"{P_}/{J['files'][0][1]}.v", np.float32).reshape(-1, 6)[:, :3]; print('BIRD', q.min(0), q.max(0)); netmesh(J['net'][:3], J['net'][3])
    if c == 'furnace': area((.2, .8, 1.2), 60, lin('#ff7a2a'), .5, (0, 0, 3)); area((0, 2.4, 0), 40, lin('#ff8a3a'), .6, (0, 0, -3))
    if J['files'] and not J.get('raw'): cl, fov, foc = frame(J, cp)
    if s[2] > -.1 and 'key' not in J: sg = -1 if s[0] > 0 else 1; o_ = area((sg * 2.3, 2.7, -2.3), 150, lin(J.get('rim', '#cfe6ff')), 1.3, (0, .9, 0)); o_.visible_glossy = c != 'croc'
    if c == 'masked': o_ = area((-.5, 1.7, 7.4), 160, lin('#dcecff'), 3.2, (-.3, 1.0, 0)); o_.visible_diffuse = False; o_.visible_transmission = False
    json.dump({'foc': foc, 'fov': fov, 'to': [float(q) for q in cl]}, open(f'{R_}/cards/{c}.cam.json', 'w'))
    cm = cam(cp, cl, fov, W, H, SC); bpy.context.view_layer.update(); cm.matrix_world = cm.matrix_world @ mathutils.Matrix.Rotation(math.radians(J.get('roll', 0)), 4, 'Z'); cm.data.dof.use_dof = True; cm.data.dof.focus_distance = foc; cm.data.dof.aperture_fstop = {'stormfort': 2.4, 'field': 1.2}.get(KIND, 1.25); cycles(SPP, True, 5); sc = bpy.context.scene; vl = sc.view_layers[0]; vl.use_pass_z = True; vl.use_pass_mist = True
    w = sc.world.mist_settings; w.start = foc + .6; w.depth = 3 * J['haze'][2]; w.falloff = 'LINEAR'; sc.render.image_settings.media_type = 'MULTI_LAYER_IMAGE' if hasattr(sc.render.image_settings, 'media_type') else sc.render.image_settings.file_format; sc.render.filepath = os.path.abspath(f'{R_}/cards/{c}.exr'); sc.render.image_settings.file_format = 'OPEN_EXR_MULTILAYER'; bpy.ops.render.render(write_still=True)
for c in NAMES:
    t0 = time.time()
    try: scene(c); print('CARD', c, round(time.time() - t0, 1), flush=True)
    except Exception as e: import traceback; traceback.print_exc(); print('CARD', c, 'FAILED', e, flush=True)
