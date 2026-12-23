import sys; sys.path.insert(0, __file__.rsplit('/', 1)[0])
from render import *
names = sys.argv[1].split(','); out = sys.argv[2]; tilt = float(sys.argv[3]) if len(sys.argv) > 3 else 55
clear(); cycles(24); sky('#9cc4e8', '#e8e2d2', '#4a4a3c', 0.9); sun((-0.55, 0.75, 0.35), 4.2, (1, 0.9, 0.74)); B, R = fortmat('b', '#2f7fe0'), fortmat('r', '#e0402f'); n = len(names)
g = meshobj('g', [(-40, 0, -40), (40, 0, -40), (40, 0, 40), (-40, 0, 40)], [(0, 3, 2, 1)]); m = bpy.data.materials.new('g'); nodes(m)[0]['Principled BSDF'].inputs['Base Color'].default_value = (*lin('#6f7a4c'), 1); g.data.materials.append(m)
for i, k in enumerate(names): x = (i - (n - 1) / 2) * 5; fort(f'work/forts/{k}.npz', B, (x, 0)); 
t = math.radians(tilt); W, H = 380 * n, 620; cam((0, 77 * math.sin(t) + 1.7, 77 * math.cos(t)), (0, 1.7, 0), math.degrees(2 * math.atan(8.1 / 2 / 77)), W, H); render(out)
