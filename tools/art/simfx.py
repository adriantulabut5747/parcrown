# Dust, smoke, fire and spray, really simulated: a small fluid solver (pressure solved exactly with cosine transforms, sharp advection,
# curling kept alive) and a ray marcher that lights the smoke from the arena's sun and looks at it from the game's own camera.
# Blender's own smoke solver does not start inside its Python module, so this one does the same job.
# python3 tools/art/simfx.py dust,boom  ->  work/sim/<name>.npy  (24 frames, size, size, [light, heat, thickness])
import numpy as np, sys, os, math, time
from numba import njit, prange
from scipy.fft import dctn, idctn
F = np.float32; OUT = 'work/sim'; os.makedirs(OUT, exist_ok=True)

@njit(parallel=True, fastmath=True, cache=True)
def samp(q, X, Y, Z, out):  # trilinear
    a, b, c = q.shape
    for i in prange(X.shape[0]):
        for j in range(X.shape[1]):
            for k in range(X.shape[2]):
                x = min(max(X[i, j, k], 0.), a - 1.001); y = min(max(Y[i, j, k], 0.), b - 1.001); z = min(max(Z[i, j, k], 0.), c - 1.001)
                x0 = int(x); y0 = int(y); z0 = int(z); u = x - x0; v = y - y0; w = z - z0
                out[i, j, k] = ((q[x0, y0, z0] * (1 - u) + q[x0 + 1, y0, z0] * u) * (1 - v) + (q[x0, y0 + 1, z0] * (1 - u) + q[x0 + 1, y0 + 1, z0] * u) * v) * (1 - w) + ((q[x0, y0, z0 + 1] * (1 - u) + q[x0 + 1, y0, z0 + 1] * u) * (1 - v) + (q[x0, y0 + 1, z0 + 1] * (1 - u) + q[x0 + 1, y0 + 1, z0 + 1] * u) * v) * w

@njit(parallel=True, fastmath=True, cache=True)
def clampn(q, X, Y, Z, r):  # keep a sharpened value inside what was round the point it came from
    a, b, c = q.shape
    for i in prange(a):
        for j in range(b):
            for k in range(c):
                x0 = int(min(max(X[i, j, k], 0.), a - 1.001)); y0 = int(min(max(Y[i, j, k], 0.), b - 1.001)); z0 = int(min(max(Z[i, j, k], 0.), c - 1.001)); lo = 1e9; hi = -1e9
                for p in range(2):
                    for s in range(2):
                        for t in range(2):
                            w = q[x0 + p, y0 + s, z0 + t]; lo = min(lo, w); hi = max(hi, w)
                r[i, j, k] = min(max(r[i, j, k], lo), hi)

class Fluid:
    def __init__(s, n, cell, conf=.3, seed=1):
        s.n = n; s.h = cell; s.conf = conf; s.v = [np.zeros(n, F) for _ in range(3)]; s.d = np.zeros(n, F); s.T = np.zeros(n, F); s.fuel = np.zeros(n, F)
        s.G = np.meshgrid(*[np.arange(k, dtype=F) for k in n], indexing='ij'); s.rng = np.random.default_rng(seed)
        w = [2 * np.cos(np.pi * np.arange(k) / k) - 2 for k in n]; s.lam = (w[0][:, None, None] + w[1][None, :, None] + w[2][None, None, :]).astype(F); s.lam[0, 0, 0] = 1
        # open sides and top: the field is damped near them, only the ground is a wall
        e = [np.minimum(np.arange(k), k - 1 - np.arange(k)) / (k * .07) for k in n]; e[2] = (n[2] - 1 - np.arange(n[2])) / (n[2] * .10); s.edge = np.clip(np.minimum(np.minimum(e[0][:, None, None], e[1][None, :, None]), e[2][None, None, :]), 0, 1).astype(F)
        from scipy.ndimage import gaussian_filter as gf
        def nz(w): q = gf(s.rng.standard_normal(n).astype(F), w, mode='wrap'); return q / q.std()
        s.nz = [nz(2.2) * .55 + nz(5.) * .8 for _ in range(4)]; s.turb = 0.; s.jit = 0.
        s.P = [((s.G[i] + .5) - (n[i] / 2 if i < 2 else 0)) * cell for i in range(3)]
    def adv(s, q, dt, sharp=True):
        k = dt / s.h; B = [s.G[i] - s.v[i] * k for i in range(3)]; o = np.empty(s.n, F); samp(q, *B, o)
        if sharp: A = [s.G[i] + s.v[i] * k for i in range(3)]; r = np.empty(s.n, F); samp(o, *A, r); o = o + .5 * (q - r); clampn(q, *B, o)
        return o
    def step(s, dt, buoy=0., weight=0., cool=1., fade=0., grav=0., drag=0.):
        v = s.v; h = s.h
        nv = [s.adv(q, dt) for q in v]; d = s.adv(s.d, dt); T = s.adv(s.T, dt); fu = s.adv(s.fuel, dt) if s.fuel.any() else s.fuel
        s.v = v = nv
        burn = np.minimum(fu, dt * 5.0 * (T > .25)); fu = fu - burn; T = T + burn * 2.2; d = d + burn * .85; s.expand = burn * 3.2 / dt * .12
        s.d = d * math.exp(-fade * dt); s.T = T * math.exp(-cool * dt); s.fuel = fu
        v[2] += dt * (buoy * s.T - weight * s.d - grav * np.minimum(s.d, 1))
        if s.turb: # small gusts that travel with the smoke
            sh = [int(x) for x in s.rng.integers(0, 24, 3)]; on = np.clip(s.d * 3, 0, 1) * s.turb * dt
            for i in range(3): v[i] += on * np.roll(s.nz[i], sh, (0, 1, 2))
        g = [np.gradient(q, h) for q in v]; w = [g[2][1] - g[1][2], g[0][2] - g[2][0], g[1][0] - g[0][1]]; m = np.sqrt(w[0] ** 2 + w[1] ** 2 + w[2] ** 2) + 1e-5; N = np.gradient(m, h); l = np.sqrt(N[0] ** 2 + N[1] ** 2 + N[2] ** 2) + 1e-4; N = [q / l for q in N]; c = s.conf * h * dt * 6
        v[0] += c * (N[1] * w[2] - N[2] * w[1]); v[1] += c * (N[2] * w[0] - N[0] * w[2]); v[2] += c * (N[0] * w[1] - N[1] * w[0])
        if drag: k = math.exp(-drag * dt); v[0] *= k; v[1] *= k; v[2] *= k
        for q in v: q *= s.edge
        v[2][:, :, 0] = np.maximum(v[2][:, :, 0], 0)
        div = np.zeros(s.n, F); div[:-1] += v[0][1:] ; div[1:] -= v[0][:-1]; div[0] += v[0][0]; div[-1] -= v[0][-1]
        div[:, :-1] += v[1][:, 1:]; div[:, 1:] -= v[1][:, :-1]; div[:, 0] += v[1][:, 0]; div[:, -1] -= v[1][:, -1]
        div[:, :, :-1] += v[2][:, :, 1:]; div[:, :, 1:] -= v[2][:, :, :-1]; div[:, :, 0] += v[2][:, :, 0]; div[:, :, -1] -= v[2][:, :, -1]; div = div * .5 - s.expand * h
        P = dctn(div, type=2, workers=4) / s.lam; P[0, 0, 0] = 0; p = idctn(P, type=2, workers=4).astype(F); g = np.gradient(p)
        for i in range(3): v[i] -= g[i]
        v[2][:, :, 0] = 0
        for q in (s.d, s.T): q *= .2 + .8 * s.edge
    def add(s, c, r, vel=(0, 0, 0), d=1., T=0., fuel=0., out=0., sq=(1, 1, 1), k=1.):
        X, Y, Z = s.P; q = np.sqrt(((X - c[0]) / sq[0]) ** 2 + ((Y - c[1]) / sq[1]) ** 2 + ((Z - c[2]) / sq[2]) ** 2) / r; q = q * (1 + .22 * s.nz[3]); m = np.clip(1.25 - q, 0, 1) ** .7 * k; m[q > 1.25] = 0
        s.d = np.maximum(s.d, m * d); s.T = np.maximum(s.T, m * T); s.fuel = np.maximum(s.fuel, m * fuel); on = np.clip(m * 1.5, 0, 1); L = np.maximum(q * r, 1e-3)
        for i, p in enumerate((X - c[0], Y - c[1], Z - c[2])): s.v[i] += on * ((vel[i] + out * p / L) + s.nz[i] * s.jit - s.v[i])

@njit(parallel=True, fastmath=True, cache=True)
def shade(d, sun, h, dens, lit):  # how much of the sun gets to each cell
    a, b, c = d.shape; st = 1.6
    for i in prange(a):
        for j in range(b):
            for k in range(c):
                x = float(i); y = float(j); z = float(k); t = 0.
                for q in range(42):
                    x += sun[0] * st; y += sun[1] * st; z += sun[2] * st
                    if x < 0 or y < 0 or z < 0 or x >= a - 1 or y >= b - 1 or z >= c - 1: break
                    t += d[int(x), int(y), int(z)]
                    if t * dens * h * st > 6: break
                t *= dens * h * st; lit[i, j, k] = .72 * math.exp(-t) + .28 * math.exp(-t * .22)

@njit(parallel=True, fastmath=True, cache=True)
def march(d, T, lit, sky, N, ox, oy, scale, h, dens, el, cz, out):
    a, b, c = d.shape; se = math.sin(el); ce = math.cos(el); st = .7
    for py in prange(N):
        for px in range(N):
            u = ((px + .5) / N - .5) * scale + ox; w = (.5 - (py + .5) / N) * scale + oy
            # the camera looks from the front (-y), el above the ground
            X = u; Y = w * se; Z = w * ce + cz; L = 0.; H = 0.; tr = 1.; hz = 0.
            tmax = 9.; n = int(tmax * 2 / (st * h)); t = tmax
            for q in range(n):
                wx = X; wy = Y - ce * t; wz = Z + se * t; t -= st * h
                x = wx / h + a / 2 - .5; y = wy / h + b / 2 - .5; z = wz / h - .5
                if z < 0:
                    if se > 0: break
                if x < 0 or y < 0 or x >= a - 1.001 or y >= b - 1.001 or z >= c - 1.001 or z < 0: continue
                i = int(x); j = int(y); k = int(z); f = x - i; g = y - j; e = z - k
                q0 = ((d[i, j, k] * (1 - f) + d[i + 1, j, k] * f) * (1 - g) + (d[i, j + 1, k] * (1 - f) + d[i + 1, j + 1, k] * f) * g) * (1 - e) + ((d[i, j, k + 1] * (1 - f) + d[i + 1, j, k + 1] * f) * (1 - g) + (d[i, j + 1, k + 1] * (1 - f) + d[i + 1, j + 1, k + 1] * f) * g) * e
                hh = T[i, j, k]
                if q0 < .004 and hh < .02: continue
                al = 1 - math.exp(-q0 * dens * st * h); L += tr * al * (lit[i, j, k] * .92 + sky[i, j, k] * .34)
                H += tr * max(hh - .10, 0.) * st * h; tr *= 1 - al
                if tr < .01: break
            out[py, px, 0] = L; out[py, px, 1] = H; out[py, px, 2] = 1 - tr

SUN = np.array([-.60, .36, .72]); SUN /= np.linalg.norm(SUN)
def render(s, N, scale, oy, dens, cz=0., heat=1.6):
    d = np.clip(s.d - .015, 0, 3); lit = np.empty(s.n, F); sky = np.empty(s.n, F); shade(d, SUN, s.h, dens, lit); shade(d, np.array([0., -.1, .99]), s.h, dens * .7, sky); o = np.zeros((N * 2, N * 2, 3), F); march(d, s.T, lit, sky, N * 2, 0., oy, scale, s.h, dens, math.radians(55), cz, o); o = o.reshape(N, 2, N, 2, 3).mean((1, 3)); o[..., 1] = 1 - np.exp(-o[..., 1] * heat); e = np.minimum(np.arange(N), N - 1 - np.arange(N)) / (N * .10); e = np.clip(np.minimum(e[:, None], e[None, :]), 0, 1); e = (e * e * (3 - 2 * e)).astype(F)[..., None]; return o * e

def run(name, N=128, CNT=24):
    t0 = time.time(); R = np.random.default_rng(11); U = R.uniform; T = 2 * math.pi
    if name == 'dust':  # a heavy landing: thrown out along the ground in uneven tongues, slowed by the air, curling up at the rim
        s = Fluid((128, 128, 44), 4.8 / 128, .42); view = (5.0, .10, 5.); s.jit = 1.6; s.turb = 16; A = [(i / 34 * T * 5 + U(-.3, .3), U(4., 15.) , U(.12, .25), U(.2, 2.4)) for i in range(34)]
        def feed(t):
            if t < .10:
                for a, v, r, u in A: s.add((math.cos(a) * (.18 + r * 1.3), math.sin(a) * (.18 + r * 1.3), .12), r, (math.cos(a) * v, math.sin(a) * v, u), 1.0, .15)
        par = dict(buoy=1.4, cool=.8, fade=.8, drag=1.3); end, sub, pw = 1.15, 1 / 90, 1.45
    elif name == 'fall':  # a tower coming down: a big rolling skirt with a boiling top
        s = Fluid((132, 132, 72), 7.2 / 132, .5); view = (7.0, .5, 4.); s.jit = 2.; s.turb = 18; A = [(i / 36 * T * 5 + U(-.3, .3), U(4., 15.), U(.22, .50), U(.4, 6.)) for i in range(36)]
        def feed(t):
            if t < .26:
                for a, v, r, u in A: s.add((math.cos(a) * .7, math.sin(a) * .7, .25), r, (math.cos(a) * v, math.sin(a) * v, u), 1.1, .5)
        par = dict(buoy=2.4, cool=.9, fade=.75, drag=1.1); end, sub, pw = 2.1, 1 / 70, 1.3
    elif name == 'boom':
        s = Fluid((112, 112, 112), 4.4 / 112, .5); view = (4.6, .62, 8.); s.jit = 2.6; s.turb = 26; A = [(U(0, T), U(-.1, 1.4), U(3., 15.0), U(.16, .42)) for i in range(30)]
        def feed(t):
            if t < .07:
                for a, e, v, r in A: s.add((math.cos(a) * math.cos(e) * .28, math.sin(a) * math.cos(e) * .28, .40 + math.sin(e) * .28), r, (math.cos(a) * math.cos(e) * v, math.sin(a) * math.cos(e) * v, math.sin(e) * v), .35, 1.6, .9)
        par = dict(buoy=3.4, cool=2.5, fade=1.1, drag=1.3); end, sub, pw = 1.25, 1 / 90, 1.5
    elif name == 'puff':
        s = Fluid((104, 104, 112), 3.4 / 104, .5); view = (3.5, .62, 6.); s.jit = 1.5; s.turb = 16; A = [(U(0, T), U(.0, 1.4), U(1.5, 9.5), U(.17, .40)) for i in range(24)]
        def feed(t):
            if t < .09:
                for a, e, v, r in A: s.add((math.cos(a) * math.cos(e) * .26, math.sin(a) * math.cos(e) * .26, .45 + math.sin(e) * .3), r, (math.cos(a) * math.cos(e) * v, math.sin(a) * math.cos(e) * v, math.sin(e) * v), 1., .55)
        par = dict(buoy=2.6, cool=1.2, fade=1.25, drag=1.9); end, sub, pw = 1.2, 1 / 90, 1.3
    elif name == 'spray':  # water knocked up: thin, fast, pulled straight down again
        s = Fluid((104, 104, 92), 3.6 / 104, .25); view = (3.6, .55, 8.); s.jit = 1.6; s.turb = 12; A = [(U(0, T), U(1.2, 5.5), U(.08, .20), U(4.2, 11.)) for i in range(26)] + [(U(0, T), .3, .24, 9.)]
        def feed(t):
            if t < .11:
                for a, v, r, u in A: s.add((math.cos(a) * .30, math.sin(a) * .30, .10), r, (math.cos(a) * v, math.sin(a) * v, u), 1.2, 0)
        par = dict(buoy=0, cool=1, fade=1.9, grav=17., drag=.4); end, sub, pw = .85, 1 / 100, 1.15
    elif name == 'fire':  # a flame that can go round and round: the last frames melt into the first
        s = Fluid((80, 80, 116), 2.2 / 80, .55); view = (2.6, .62, 3.); s.jit = .8; s.turb = 22; W = [(U(0, T), U(.0, .22), U(1, 3), U(0, T)) for i in range(7)]
        def feed(t):
            for a, q, f, p in W: s.add((math.cos(a + t * f) * q, math.sin(a + t * f) * q, .16), .17, (math.sin(t * 9 * f + p) * 1.1, math.cos(t * 8 * f + p) * 1.1, 1.6), .16, 1.15, .20, k=.75 + .25 * math.sin(t * 11 * f + p))
        par = dict(buoy=8.5, cool=2.7, fade=2.6, drag=.5); end, sub, pw = 2.0, 1 / 90, 1.
    elif name == 'streak':  # kicked up behind something running to the right
        s = Fluid((128, 72, 56), 4.2 / 128, .45); view = (4.2, .2, 5.); s.jit = 1.6; s.turb = 16; A = [(U(-.22, .22), U(4., 26.), U(.10, .24), U(.4, 4.), U(-2.2, 2.2)) for i in range(26)]
        def feed(t):
            if t < .12:
                for y, v, r, u, w in A: s.add((1.45 - t * 2, y, .12), r, (-v, w, u), 1., .15)
        par = dict(buoy=1.1, cool=.8, fade=1.2, drag=1.8); end, sub, pw = 1.0, 1 / 90, 1.3
    fr = []; t = 0.; warm = .8 if name == 'fire' else 0.
    want = [warm + (end - warm if name == 'fire' else end) * ((i + (0 if name == 'fire' else .35)) / (CNT - (0 if name == 'fire' else .65) if name != 'fire' else CNT)) ** pw for i in range(CNT)]
    extra = 8 if name == 'fire' else 0
    if extra: dtf = want[1] - want[0]; want += [want[-1] + dtf * (i + 1) for i in range(extra)]
    for w in want:
        while t < w - 1e-6: dt = min(sub, w - t); feed(t); s.step(dt, **par); t += dt
        fr.append(render(s, N, view[0], view[1], view[2]))
    if extra:
        for i in range(extra): k = (i + 1) / (extra + 1); fr[i] = fr[CNT + i] * (1 - k) + fr[i] * k
        fr = fr[:CNT]
    o = np.array(fr, F)
    if name != 'fire':  # it always leaves: nothing is cut off at the end of the strip
        for i in range(CNT): k = max(0., (i / (CNT - 1) - .55) / .45); o[i, ..., :] *= (1 - k * k * (3 - 2 * k)) if i < CNT - 1 else 0.03
    np.save(f'{OUT}/{name}.npy', o); print(name, round(time.time() - t0, 1), 's', o.max((0, 1, 2)), flush=True); return o

def sheet(name, o):  # to look at
    from PIL import Image
    n = o.shape[1]; pal = dict(dust=(.80, .70, .52), fall=(.78, .74, .68), streak=(.8, .7, .52), boom=(.42, .38, .36), puff=(.82, .85, .9), spray=(.85, .95, 1.), fire=(.3, .28, .27))[name]; W = np.zeros((3 * n, 8 * n, 3), F) + np.array([.10, .17, .07], F)
    for i in range(24):
        a = o[i]; L = a[..., :1]; H = a[..., 1:2]; A = a[..., 2:3]; bb = np.concatenate([np.clip(H * 2.6, 0, 1), np.clip(H * 1.9 - .22, 0, 1) ** 1.3, np.clip(H * 1.6 - .75, 0, 1) ** 1.4], -1) * 1.6; y, x = divmod(i, 8); W[y * n:y * n + n, x * n:x * n + n] = W[y * n:y * n + n, x * n:x * n + n] * (1 - A) + L * np.array(pal, F) * 1.0 + bb * H ** .3
    Image.fromarray((np.clip(W, 0, 1) ** (1 / 2.2) * 255).astype(np.uint8)).save(f'{OUT}/{name}.png')
if __name__ == '__main__':
    for n in sys.argv[1].split(','): sheet(n, run(n))
