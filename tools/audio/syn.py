# The sound bench: strings, skins, metal, stone, water, breath and voices, all worked out from nothing but arithmetic.
import numpy as np, math; from numba import njit; from scipy.signal import butter, sosfilt, fftconvolve
SR = 44100; TAU = 2 * np.pi
class W(np.ndarray):  # a sound that can be added to a longer or shorter one
    def __add__(s, o):
        if isinstance(o, np.ndarray) and o.ndim == 1 and len(o) != len(s): a, b = (s, o) if len(s) > len(o) else (o, s); q = np.array(a, float); q[:len(b)] += np.asarray(b); return q.view(W)
        return np.asarray(s).__add__(np.asarray(o) if isinstance(o, np.ndarray) else o).view(W)
    __radd__ = __add__
def snd_(f): return lambda *a, **k: np.asarray(f(*a, **k)).view(W)
def T(d): return np.arange(int(d * SR)) / SR
def N(d, r): return r.standard_normal(int(d * SR))
def filt(x, kind, f, o=2): return sosfilt(butter(o, np.clip(np.atleast_1d(f) / (SR / 2), 1e-4, .98) if kind != 'band' else np.clip(np.array(f) / (SR / 2), 1e-4, .98), kind if kind != 'band' else 'bandpass', output='sos') if 1 else 0, x)
lp = lambda x, f, o=2: sosfilt(butter(o, min(f / (SR / 2), .98), 'low', output='sos'), x)
hp = lambda x, f, o=2: sosfilt(butter(o, min(f / (SR / 2), .98), 'high', output='sos'), x)
bp = lambda x, a, b, o=2: sosfilt(butter(o, [a / (SR / 2), min(b / (SR / 2), .98)], 'band', output='sos'), x)
def ex(d, k, a=.001):  # quick rise, then dies away: k is the time to a third
    t = T(d); return np.minimum(t / max(a, 1e-5), 1) * np.exp(-np.maximum(t - a, 0) / k) * np.minimum(1, (d - t) / .01)
def env(d, *p):  # through given points (time, level)
    t = T(d); a = np.array(p, float); return np.interp(t, a[:, 0], a[:, 1])
def mix(d, *L):  # each: (start, signal, gain)
    o = np.zeros(int(d * SR))
    for a, x, g in L:
        i = int(a * SR); m = min(len(x), len(o) - i)
        if m > 0: o[i:i + m] += x[:m] * g
    return o
def sweep(f): return np.sin(TAU * np.cumsum(f) / SR)
def modes(d, F, D, A, r=None, soft=0):  # a struck body: many tones, each with its own length
    t = T(d); o = np.zeros(len(t))
    for f, k, a in zip(F, D, A):
        if f < SR * .46: o += a * np.exp(-t / k) * np.sin(TAU * f * t + (r.uniform(0, 6.28) if r is not None else 0))
    return o * np.minimum(1, t / (.0004 + soft)) * np.minimum(1, (d - t) / .008)
@njit(cache=True)
def _svf(x, fc, q):
    a = b = 0.0; n = len(x); L = np.empty(n); B = np.empty(n)
    for i in range(n):
        g = math.tan(math.pi * min(fc[i], 20000.0) / 44100.0); k = 1 / q; h = 1 / (1 + g * (g + k)); v3 = x[i] - b; v1 = h * a + g * h * v3; v2 = b + g * h * a + g * g * h * v3; a = 2 * v1 - a; b = 2 * v2 - b; L[i] = v2; B[i] = v1 * k
    return L, B
def svf(x, fc, q=2., band=True): fc = np.broadcast_to(np.asarray(fc, float), x.shape).astype(np.float64).copy(); L, B = _svf(np.asarray(x, np.float64), fc, q); return B if band else L
@njit(cache=True)
def _ks(n, p, damp, br, ex):
    m = int(p) + 2; buf = np.zeros(m); k = min(len(ex), m); buf[:k] = ex[:k]; o = np.empty(n); w = k % m; lpz = 0.0; D = p - .5
    for i in range(n):
        r = i - D; 
        if r < 0: v = ex[i] if i < len(ex) else 0.0; o[i] = v; continue
        j = int(math.floor(r)); f = r - j; a = o[j]; b = o[j + 1] if j + 1 < i else a; s = a + (b - a) * f; lpz = br * s + (1 - br) * lpz; o[i] = lpz * damp + (ex[i] if i < len(ex) else 0.0)
    return o
def pluck(f, d, r, bright=.6, ring=1.6, pick=.22, tone=5200):  # a string pulled and let go
    p = SR / f; n = int(d * SR); e = r.standard_normal(int(p) + 1); e = lp(e, tone, 1); k = int(p * pick); e = e - .8 * np.concatenate([np.zeros(k), e[:-k]]) if k else e; e /= np.abs(e).max() + 1e-9; br = .35 + .6 * bright; o = _ks(n, p + .5 - (1 - br) / br, .001 ** (1 / (f * ring)), br, e); return o * np.minimum(1, (d - T(d)[:n]) / .02)
VOW = dict(a=(760, 1220, 2550, 3500), o=(480, 860, 2450, 3300), u=(330, 720, 2300, 3200), e=(520, 1800, 2600, 3500), i=(300, 2250, 3000, 3700), A=(660, 1650, 2450, 3400), n=(280, 1300, 2300, 3200))
def glottis(f0, r, rough=0.0, tilt=1.0):  # the buzz of a throat
    f = f0 * (1 + .012 * lp(r.standard_normal(len(f0)), 30, 1) * 6); ph = np.cumsum(f) / SR; p = ph % 1; s = np.where(p < .42, .5 * (1 - np.cos(np.pi * p / .42)), np.where(p < .58, np.cos(np.pi * (p - .42) / .32), 0)); s = np.diff(s, prepend=0) * SR / f0 / 6
    if rough: c = np.floor(ph); s = s * (1 + rough * np.sin(ph * np.pi) * .8 + rough * .6 * (np.sin(c * 12.9898) * 43758.5 % 1 - .5))
    return s
def voice(d, f0, vows, r, breath=.05, rough=0.0, size=1.0, amp=None):  # f0: points in time; vows: (time, letter) points; size above 1 is a smaller body
    t = T(d); f = env(d, *f0); s = glottis(f, r, rough) + breath * r.standard_normal(len(t)); o = np.zeros(len(t)); vt = [q[0] for q in vows]
    for k, (g, bw) in enumerate(((1, 9), (.8, 11), (.42, 13), (.25, 13))): fc = np.interp(t, vt, [VOW[q[1]][k] for q in vows]) * size; o += g * svf(s, lp(np.concatenate([[fc[0]] * 1, fc[1:]]), 40, 1) * 0 + fc, bw / 2)
    a = env(d, *amp) if amp else ex(d, d * .4, .015); return o * a
def rev(x, t60=.5, wet=.2, r=None, bright=5000, pre=.008):
    r = r or np.random.default_rng(3); n = int(t60 * 1.2 * SR); ir = r.standard_normal(n) * np.exp(-6.9 * np.arange(n) / SR / t60); ir = lp(hp(ir, 220, 1), bright, 1); ir /= np.sqrt((ir ** 2).sum()); y = fftconvolve(x, ir); o = np.zeros(len(x) + n + int(pre * SR)); o[:len(x)] += x; k = int(pre * SR); o[k:k + len(y)] += y[:len(o) - k] * wet; return o
def sat(x, g=1.0): return np.tanh(x * g) / np.tanh(g)
def norm(x, p=.9): return x * p / (np.abs(x).max() + 1e-9)
# Materials
def thud(w, r, f=95, d=.45): t = T(d); return sweep(f * (.45 + .9 * np.exp(-t / .03))) * ex(d, .10 * w, .002) + .5 * lp(N(d, r), 320) * ex(d, .05 * w) * 2 + .25 * bp(N(d, r), 700, 2600) * ex(d, .012)
def grit(d, r, n=60, lo=700, hi=5200, fall=.12):  # loose bits: many tiny knocks
    o = np.zeros(int(d * SR) + 900); 
    for _ in range(n): a = min(r.exponential(fall), d * .92); f = math.exp(r.uniform(math.log(lo), math.log(hi))); k = r.uniform(.0015, .007); m = int(k * 7 * SR); t = np.arange(m) / SR; i = int(a * SR); q = (r.uniform(.2, 1) ** 2 * np.exp(-a / fall * .6)) * np.exp(-t / k) * np.sin(TAU * f * t * (1 - .1 * t / k)); m = min(m, len(o) - i); o[i:i + m] += q[:m]
    return o[:int(d * SR)]
def wood(f, r, d=.3, k=1.0, soft=0): F = f * np.array([1, 2.32, 3.87, 5.6, 7.9, 10.4]) * r.uniform(.97, 1.03, 6); return modes(d, F, np.array([.055, .036, .022, .014, .009, .006]) * k, [1, .7, .5, .32, .22, .14], r, soft) + .35 * bp(N(d, r), f * 2, min(f * 16, 15000)) * ex(d, .006)
def metal(f, r, d=.9, k=1.0, n=13, bright=1.0): F = f * np.cumprod(np.concatenate([[1], r.uniform(1.13, 1.52, n - 1)])); D = k * .42 / (1 + np.arange(n) * .32) * r.uniform(.7, 1.3, n); A = np.exp(-np.arange(n) * .17 / bright) * r.uniform(.5, 1, n); return modes(d, F, D, A, r) + .3 * hp(N(d, r), 3500) * ex(d, .004)
def stone(r, d=.3, f=340, w=1.0): return modes(d, f * np.array([1, 1.71, 2.6, 3.9, 5.7, 8.1]) * r.uniform(.92, 1.08, 6), np.array([.03, .022, .016, .011, .007, .005]) * w, [1, .85, .7, .55, .4, .28], r) + .7 * lp(N(d, r), 2600) * ex(d, .012 * w) + .35 * grit(d, r, 16, 900, 4200, .05)
def whoosh(d, r, f0, f1, q=1.4, peak=.45, air=.25): t = T(d); u = t / d; c = np.where(u < peak, f0 + (f1 - f0) * (u / peak) ** 1.5, f1 + (f0 * .8 - f1) * np.maximum((u - peak) / (1 - peak), 0) ** .7); a = np.where(u < peak, (u / peak) ** 2.2, np.clip(1 - (u - peak) / (1 - peak), 0, 1) ** 1.8); x = N(d, r); return (svf(x, c, q) + air * svf(x, np.minimum(c * 2.6, 15000), 1.0)) * a
def bubbles(d, r, n=26, lo=380, hi=1700, spread=.5):
    o = np.zeros(int(d * SR) + 4000)
    for _ in range(n): a = r.uniform(0, 1) ** 1.5 * spread * d; f = math.exp(r.uniform(math.log(lo), math.log(hi))); k = r.uniform(.012, .045) * (700 / f) ** .4; m = int(k * 5 * SR); t = np.arange(m) / SR; i = int(a * SR); q = r.uniform(.2, 1) * np.exp(-t / k) * np.sin(TAU * f * (t + t * t * r.uniform(2, 9))) * np.minimum(1, t / .002); m = min(m, len(o) - i); o[i:i + m] += q[:m]
    return o[:int(d * SR)]
def splash(d, r, w=1.0): t = T(d); x = N(d, r); return bp(x, 500, 7000, 1) * ex(d, .07 * w, .004) * .9 + svf(x, 900 + 2600 * np.exp(-t / .12), .8) * ex(d, .20 * w, .03) + .7 * bubbles(d, r, int(22 * w), 320, 1500, .7) + .5 * sweep(70 + 90 * np.exp(-t / .03)) * ex(d, .06 * w)
def flap(d, r, n, f=620, a=1.0): return mix(d, *[(i * d / n + r.uniform(0, .01), lp(N(.09, r), f) * np.sin(np.linspace(0, np.pi, int(.09 * SR))) ** 1.5, a * r.uniform(.7, 1)) for i in range(n)])
def shine(r, f=1568, d=1.2, notes=(0, 4, 7, 12, 16), gap=.05, k=.5): return mix(d + .3, *[(i * gap, modes(d, f * 2 ** (n / 12) * np.array([1, 2.76, 5.4, 8.9]), np.array([k, k * .5, k * .25, k * .12]), [1, .32, .16, .06], r), .6 * (1 - i * .05)) for i, n in enumerate(notes)])
def twang(f, r, d=.35): return pluck(f, d, r, .8, .28, .1, 9000) + .6 * wood(f * 2.6, r, .2, .8)
def blade(r, d=.5, f=2300): return svf(N(d, r), env(d, (0, 2400), (.07, 7200), (d, 5200)), 3) * env(d, (0, 0), (.03, 1), (.10, .5), (d, 0)) * .8 + modes(d, f * np.array([1, 1.51, 2.14, 2.83, 3.77]) * r.uniform(.98, 1.02), np.array([.22, .18, .14, .10, .07]), [.3, .34, .28, .22, .15], r, .012)
def flesh(r, w=1.0, d=.28): t = T(d); return sweep(150 * (.5 + .8 * np.exp(-t / .02))) * ex(d, .045 * w, .001) + .9 * lp(N(d, r), 1100) * ex(d, .022 * w) + .35 * bp(N(d, r), 1500, 4500) * ex(d, .008)

for _n in 'mix modes pluck voice rev thud grit wood metal stone whoosh bubbles splash flap shine twang blade flesh'.split(): globals()[_n] = snd_(globals()[_n])
