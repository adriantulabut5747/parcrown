import sys; sys.path.insert(0, __file__.rsplit('/', 1)[0])
from render import *
N = sys.argv[1].split(','); out = sys.argv[2]; cols = int(sys.argv[3]) if len(sys.argv) > 3 else 6; gap = float(sys.argv[4]) if len(sys.argv) > 4 else 4
clear(); cycles(16); sky('#9cc4e8', '#e8e2d2', '#4a4a3c', 0.9); sun((-0.6, 0.7, 0.3), 4.2, (1, 0.9, 0.74)); B = fortmat('b'); rows = -(-len(N) // cols)
g = meshobj('g', [(-60, 0, -60), (60, 0, -60), (60, 0, 60), (-60, 0, 60)], [(0, 3, 2, 1)]); m = bpy.data.materials.new('g'); nodes(m)[0]['Principled BSDF'].inputs['Base Color'].default_value = (*lin('#6f7a4c'), 1); g.data.materials.append(m)
for i, k in enumerate(N): fort(f'work/props/{k}.npz', B, ((i % cols - (cols - 1) / 2) * gap, (i // cols - (rows - 1) / 2) * gap * 1.25))
t = math.radians(55); H = rows * gap * 1.05; W = cols * gap; cam((0, 90 * math.sin(t) + .6, 90 * math.cos(t)), (0, .6, 0), math.degrees(2 * math.atan(H / 2 / 90)), 1400, int(1400 * H / W)); render(out)
