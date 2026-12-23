# Shared Blender helpers for the big stills.
import bpy, numpy as np, math, os, sys
from mathutils import Matrix, Vector
def clear(): bpy.ops.wm.read_factory_settings(use_empty=True)
def Z(p): return (p[0], -p[2], p[1])                 # game (x, y up, z) to Blender (x, -z, y)
def nodes(mat): mat.use_nodes = True; return mat.node_tree.nodes, mat.node_tree.links
def fortmat(name='fort', team='#2f7fe0', wet=0.0):
    m = bpy.data.materials.new(name); n, l = nodes(m); b = n['Principled BSDF']; a = n.new('ShaderNodeAttribute'); a.attribute_name = 'col'; d = n.new('ShaderNodeAttribute'); d.attribute_name = 'dat'; s = n.new('ShaderNodeSeparateColor'); l.new(d.outputs['Color'], s.inputs[0])
    tc = n.new('ShaderNodeRGB'); tc.outputs[0].default_value = (*lin(team), 1); mul = n.new('ShaderNodeMix'); mul.data_type = 'RGBA'; mul.blend_type = 'MULTIPLY'; mul.inputs['Factor'].default_value = 1; l.new(a.outputs['Color'], mul.inputs[6]); l.new(tc.outputs[0], mul.inputs[7]); g = n.new('ShaderNodeMix'); g.data_type = 'RGBA'; l.new(s.outputs['Blue'], g.inputs['Factor']); l.new(a.outputs['Color'], g.inputs[6]); l.new(mul.outputs[2], g.inputs[7]); l.new(g.outputs[2], b.inputs['Base Color'])
    l.new(s.outputs['Red'], b.inputs['Roughness']); l.new(s.outputs['Green'], b.inputs['Metallic']); em = n.new('ShaderNodeMath'); em.operation = 'MULTIPLY'; em.inputs[1].default_value = 9; l.new(d.outputs['Alpha'], em.inputs[0]); l.new(em.outputs[0], b.inputs['Emission Strength']); l.new(a.outputs['Color'], b.inputs['Emission Color']); return m
def m1(x): return np.asarray(x)[..., None]
def lin(h):
    h = h.lstrip('#'); c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]; return [((x + 0.055) / 1.055) ** 2.4 if x > 0.04045 else x / 12.92 for x in c]
def meshobj(name, v, f, col=None, dat=None, mat=None, smooth=True, coll=None):
    me = bpy.data.meshes.new(name); v = np.asarray(v, np.float32); f = np.asarray(f, np.int32); w = np.stack([v[:, 0], -v[:, 2], v[:, 1]], 1); k = f.shape[1]
    me.vertices.add(len(w)); me.vertices.foreach_set('co', w.ravel()); me.loops.add(f.size); me.loops.foreach_set('vertex_index', f.ravel()); me.polygons.add(len(f)); me.polygons.foreach_set('loop_start', np.arange(0, f.size, k, dtype=np.int32)); me.polygons.foreach_set('loop_total', np.full(len(f), k, np.int32))
    if col is not None: a = me.color_attributes.new('col', 'FLOAT_COLOR', 'POINT'); a.data.foreach_set('color', np.concatenate([col, np.ones((len(col), 1), np.float32)], 1).astype(np.float32).ravel())
    if dat is not None: a = me.color_attributes.new('dat', 'FLOAT_COLOR', 'POINT'); a.data.foreach_set('color', dat.astype(np.float32).ravel())
    me.update(); me.validate()
    if smooth: me.polygons.foreach_set('use_smooth', np.ones(len(f), bool))
    if mat: me.materials.append(mat)
    o = bpy.data.objects.new(name, me); (coll or bpy.context.scene.collection).objects.link(o); return o
def fort(path, mat, at=(0, 0), turn=0, coll=None):
    d = np.load(path); a = d['a']; o = meshobj(os.path.basename(path)[:-4], d['v'], d['f'], a[:, :3], a[:, 3:7][:, [0, 1, 2, 3]], mat, coll=coll); o.location = Z((at[0], 0, at[1])); o.rotation_euler[2] = math.radians(turn); return o
def cam(pos, look, fov, w, h, scale=1.0, orthov=None):
    c = bpy.data.cameras.new('c'); o = bpy.data.objects.new('c', c); bpy.context.scene.collection.objects.link(o); o.location = Z(pos); d = Vector(Z(look)) - o.location; o.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler(); c.sensor_fit = 'VERTICAL'; c.angle_y = math.radians(fov); c.clip_end = 400
    s = bpy.context.scene; s.camera = o; s.render.resolution_x = w; s.render.resolution_y = h; s.render.resolution_percentage = int(100 * scale); return o
def sun(dirn, power, col, ang=1.2, group=None):
    l = bpy.data.lights.new('sun', 'SUN'); l.energy = power; l.color = col; l.angle = math.radians(ang); o = bpy.data.objects.new('sun', l); bpy.context.scene.collection.objects.link(o); o.rotation_euler = (-Vector(Z(dirn))).to_track_quat('-Z', 'Y').to_euler(); return o
def cycles(samples, denoise=True, bounces=5, threads=0):
    s = bpy.context.scene; s.render.engine = 'CYCLES'; c = s.cycles; c.device = 'CPU'; c.samples = samples; c.use_adaptive_sampling = True; c.adaptive_threshold = 0.03; c.use_denoising = denoise; c.max_bounces = bounces; c.diffuse_bounces = 3; c.glossy_bounces = 3; c.transparent_max_bounces = 12; c.caustics_reflective = c.caustics_refractive = False; c.sample_clamp_indirect = 6
    s.render.threads_mode = 'FIXED' if threads else 'AUTO'; s.render.threads = threads or 4; s.view_settings.view_transform = 'Standard'; s.view_settings.look = 'None'; s.render.use_persistent_data = False
def sky(top, hor, gnd, power=1.0):
    w = bpy.data.worlds.new('w'); bpy.context.scene.world = w; n, l = nodes(w); bg = n['Background']; g = n.new('ShaderNodeNewGeometry'); s = n.new('ShaderNodeSeparateXYZ'); l.new(g.outputs['Incoming'], s.inputs[0]); mr = n.new('ShaderNodeMapRange'); mr.inputs['From Min'].default_value = 1; mr.inputs['From Max'].default_value = -1; l.new(s.outputs['Z'], mr.inputs['Value']); r = n.new('ShaderNodeValToRGB'); l.new(mr.outputs[0], r.inputs[0]); e = r.color_ramp.elements; e[0].position = 0.42; e[0].color = (*lin(gnd), 1); e[1].position = 1; e[1].color = (*lin(top), 1); x = e.new(0.52); x.color = (*lin(hor), 1); l.new(r.outputs[0], bg.inputs[0]); bg.inputs[1].default_value = power; return w
def render(path, exr=False):
    s = bpy.context.scene; s.render.filepath = os.path.abspath(path); s.render.image_settings.file_format = 'OPEN_EXR' if exr else 'PNG'; bpy.ops.render.render(write_still=True)
