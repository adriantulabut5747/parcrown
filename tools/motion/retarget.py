# Turns captured human motion (the DeepMimic set that ships with PyBullet, zlib/MIT) into small joint tables for our own round-headed people.
# python3 -I tools/motion/retarget.py <folder with humanoid3d_*.txt> src/gfx/clips.js
import json, sys, math
import numpy as np
SRC, OUT = sys.argv[1], sys.argv[2]
def qm(a, b):
    w, x, y, z = a; W, X, Y, Z = b; return np.array([w*W-x*X-y*Y-z*Z, w*X+x*W+y*Z-z*Y, w*Y-x*Z+y*W+z*X, w*Z+x*Y-y*X+z*W])
def inv(a): return np.array([a[0], -a[1], -a[2], -a[3]])
def conv(q): return np.array([q[0], -q[3], q[2], q[1]])          # their X forward, Z right  ->  our Z forward, X left
def rot(q):
    w, x, y, z = q / np.linalg.norm(q); return np.array([[1-2*(y*y+z*z), 2*(x*y-z*w), 2*(x*z+y*w)], [2*(x*y+z*w), 1-2*(x*x+z*z), 2*(y*z-x*w)], [2*(x*z-y*w), 2*(y*z+x*w), 1-2*(x*x+y*y)]])
def eul(q):                                                        # XYZ order, degrees, as three.js reads it
    m = rot(q); y = math.asin(max(-1, min(1, m[0, 2]))); return np.degrees([math.atan2(-m[1, 2], m[2, 2]), y, math.atan2(-m[0, 1], m[0, 0])])
NAMES = ['hips', 'chest', 'neck', 'legR', 'shinR', 'footR', 'armR', 'foreR', 'legL', 'shinL', 'footL', 'armL', 'foreL']
def load(name): return np.array(json.loads(open(f'{SRC}/humanoid3d_{name}.txt', 'rb').read())['Frames'], float)
def clip(name, n, a=0, b=None, loop=True, yaw=True):
    F = load(name)[a:b]; T = np.concatenate([[0], np.cumsum(F[:-1, 0])]); P = F[:, 1:]; R = []
    root = [conv(p[3:7]) for p in P]
    # heading of the whole walk is taken out
    f0 = rot(root[0]) @ np.array([0, 0, 1.0]); h = math.atan2(f0[0], f0[2]); qh = np.array([math.cos(-h/2), 0, math.sin(-h/2), 0])
    for p, r in zip(P, root):
        k = 7; row = []
        def q4():
            nonlocal k; v = conv(p[k:k+4]); k += 4; return eul(v)
        def q1():
            nonlocal k; v = p[k]; k += 1; return np.array([-math.degrees(v), 0, 0])
        row.append(eul(qm(qh, r) if yaw else qm(qh, r))); row += [q4(), q4(), q4(), q1(), q4(), q4(), q1(), q4(), q1(), q4(), q4(), q1()]; R.append(row)
    R = np.array(R); R = np.degrees(np.unwrap(np.radians(R), axis=0)); pos = P[:, :3].copy(); pos = np.stack([-pos[:, 2], pos[:, 1], pos[:, 0]], 1); c, s = math.cos(-h), math.sin(-h); pos = np.stack([pos[:, 0]*c + pos[:, 2]*s, pos[:, 1], -pos[:, 0]*s + pos[:, 2]*c], 1)
    # feet over the floor: thigh .42, shin .41 of a body with hips at .89
    def foot(i, a, b): return -(0.42*math.cos(math.radians(R[i, a, 0]+R[i, 0, 0])) + 0.41*math.cos(math.radians(R[i, a, 0]+R[i, b, 0]+R[i, 0, 0])))
    low = np.array([min(foot(i, 3, 4), foot(i, 8, 9)) for i in range(len(R))]) + pos[:, 1]; low -= np.percentile(low, 12); low = np.clip(low, 0, None) / 0.83
    t = np.linspace(0, T[-1], n, endpoint=not loop); I = lambda y: np.interp(t, T, y)
    E = np.stack([[I(R[:, j, a]) for a in range(3)] for j in range(len(NAMES))]); lift = I(low); side = I(pos[:, 0] - np.linspace(pos[0, 0], pos[-1, 0], len(pos))); side -= side.mean(); hy = I(pos[:, 1])
    if loop:                                                       # both gaits start with the left leg furthest ahead
        k = int(np.argmin(E[8, 0] - E[3, 0])); E = np.roll(E, -k, 2); lift = np.roll(lift, -k); side = np.roll(side, -k); hy = np.roll(hy, -k)
        for j in (0, 1, 2): E[j, 1] -= E[j, 1].mean(); E[j, 2] -= E[j, 2].mean()
    speed = np.hypot(*(pos[-1, [0, 2]] - pos[0, [0, 2]])) / T[-1]; print(name, len(F), 'frames', round(T[-1], 2), 's', round(speed, 2), 'm/s'); 
    for j, nm in enumerate(NAMES): print('  ', nm, *[f'{E[j,a].min():.0f}..{E[j,a].max():.0f}' for a in range(3)])
    print('   lift', lift.max().round(3), 'side', side.min().round(3), side.max().round(3))
    return dict(n=n, t=round(float(T[-1]), 3), e={nm: [int(round(v)) for v in E[j].T.reshape(-1)] for j, nm in enumerate(NAMES)}, lift=[int(round(v*1000)) for v in lift], side=[int(round(v*1000)) for v in side], hy=[int(round(v*1000)) for v in hy])
C = dict(walk=clip('walk', 24), run=clip('run', 24), dance=clip('dance_b', 72, 0, None, False), flip=clip('backflip', 40, 0, None, False))
if OUT != '-': open(OUT, 'w').write('// Captured human motion, retargeted for our people by tools/motion/retarget.py. Source: the DeepMimic motion set in PyBullet (zlib and MIT licences), see credits.txt.\n// Degrees, three numbers a frame for each joint; lift, side and hip height in thousandths of a leg.\nexport const CLIPS = ' + json.dumps(C, separators=(',', ':')) + ';\n')
