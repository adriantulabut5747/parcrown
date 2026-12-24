# The players: strings, horns, pipe, harp, voices and drums.
from syn import *
def brass(f, d, r, v=1.0, n=3):  # horns: the louder, the brighter
    t = T(d + .12); a = env(d + .12, (0, 0), (.035, .85), (.09, 1), (d * .8, .82), (d, .7), (d + .12, 0)); o = np.zeros(len(t)); b = (a ** 1.4) * (.55 + .75 * v)
    for q in range(n):
        g = f * (1 + (q - (n - 1) / 2) * .0032 + r.uniform(-.0008, .0008)); vib = 1 + .0032 * np.sin(TAU * 5.1 * t + q) * np.clip(t * 2 - .5, 0, 1); ph = np.cumsum(g * vib * (1 - .028 * np.exp(-t / .022))) / SR * TAU
        for h in range(1, 15):
            if f * h > 13000: break
            o += np.sin(h * ph + q * 1.7 * h) * np.exp(-((h * f) / (420 + 2300 * b)) ** 1.05) * (1.0 if h > 1 else .8) / n
    return (o * a + .02 * bp(N(d + .12, r), 800, 4000) * a) * .5
def strings(f, d, r, v=.7, n=5, short=False):  # a small section
    L = d + (.05 if short else .22); t = T(L); at = .012 if short else .13; a = env(L, (0, 0), (at, 1), (max(at + .01, d * .7), .55 if short else .9), (d, .25 if short else .75), (L, 0)); o = np.zeros(len(t))
    for q in range(n):
        g = f * 2 ** (r.uniform(-7, 7) / 1200); vib = 1 + .0036 * np.sin(TAU * r.uniform(5.2, 6.2) * t + r.uniform(0, 6)) * np.clip(t * 3 - .2, 0, 1); p = (np.cumsum(g * vib) / SR + r.uniform()) % 1; dt = g / SR; s = 2 * p - 1; s = s - np.where(p < dt, 2 * p / dt - (p / dt) ** 2 - 1, np.where(p > 1 - dt, ((p - 1) / dt) ** 2 + 2 * (p - 1) / dt + 1, 0)); o += s / n
    o = o + .10 * hp(N(L, r), 1500) * (np.exp(-t / .03) if short else .15); y = lp(o, 1300 + 4200 * v, 1); y = .55 * y + .5 * bp(y, 230, 420, 1) + .45 * bp(y, 900, 1500, 1) + .3 * bp(y, 2300, 3400, 1); return y * a * .6
def flute(f, d, r, v=.8): L = d + .08; t = T(L); a = env(L, (0, 0), (.045, .9), (d * .7, 1), (d, .8), (L, 0)); vb = np.clip(t * 2.2 - .35, 0, 1); ph = np.cumsum(f * (1 + .0045 * np.sin(TAU * 5.0 * t) * vb) * (1 - .02 * np.exp(-t / .02))) / SR * TAU; br = 1 + .18 * np.sin(TAU * 5.0 * t + .6) * vb; o = np.sin(ph) + .34 * v * np.sin(2 * ph + .4) + .13 * v * np.sin(3 * ph) + .04 * np.sin(4 * ph); return (o * br + .16 * svf(N(L, r), f * 2, 3) + .05 * hp(N(L, r), 3000) * np.exp(-t / .05)) * a * .42
def harp(f, d, r, v=.7): return pluck(f, d, r, .5 + .4 * v, 2.2, .3, 3000 + 3500 * v) * .6
def lute(f, d, r, v=.7): x = pluck(f, d, r, .62 + .3 * v, 1.0, .14, 5200); return (x + .5 * bp(x, 180, 340, 1) + .25 * wood(f * 2, r, d, .3)[:len(x)] * .2) * .55
def choir(f, d, r, v=.7, vow='a', n=6):
    L = d + .3; t = T(L); a = env(L, (0, 0), (.16, .9), (d * .8, 1), (L, 0)); s = np.zeros(len(t))
    for q in range(n): g = f * 2 ** (r.uniform(-11, 11) / 1200) * (1 + .005 * np.sin(TAU * r.uniform(4.6, 5.8) * t + r.uniform(0, 6))); s += glottis(g, r) / n
    s += .02 * N(L, r); F = VOW[vow]; k = 1.0 if f < 260 else 1.12; o = sum(g * svf(s, np.full(len(s), fc * k), q) for fc, g, q in zip(F, (1, .7, .28, .16), (5, 7, 8, 8))); return o * a * .8
def taiko(r, f=64, d=1.0, v=1.0): t = T(d); return (sweep(f * (.92 + .75 * np.exp(-t / .028))) * ex(d, .20, .001) + .35 * sweep(f * 1.6 * (1 + .3 * np.exp(-t / .02))) * ex(d, .09) + .5 * bp(N(d, r), 160, 900) * ex(d, .03) + .28 * v * bp(N(d, r), 1500, 6000) * ex(d, .008)) * .9
def frame(r, v=1.0, f=150): t = T(.32); return sweep(f * (.9 + .5 * np.exp(-t / .015))) * ex(.32, .06) * .7 + .4 * bp(N(.32, r), 500, 3200) * ex(.32, .018) * v
def rim(r, f=900): return wood(f, r, .12, .7) * .5
def shaker(r, v=1.0): return bp(N(.09, r), 4500, 12000) * env(.09, (0, 0), (.02, 1), (.09, 0)) * .28 * v
def cymbal(r, d=2.4, v=1.0): return hp(modes(d, r.uniform(2200, 12500, 40), r.uniform(.3, 1.1, 40), r.uniform(.3, 1, 40), r, .01) * .05 + N(d, r) * ex(d, .5, .012) * .22, 3200) * v
def bell(f, d, r, v=.7): return modes(d, f * np.array([1, 2.0, 2.76, 5.4, 8.9]), np.array([.9, .5, .4, .2, .1]), [1, .2, .35, .16, .07], r) * .4 * v
def bass(f, d, r, v=.7): return strings(f, d, r, v * .5, 3) * 1.2 + .4 * np.pad(sweep(np.full(int(d * SR), f)) * ex(d, d * .8, .03), (0, int((d + .22) * SR) - int(d * SR)))

for _n in 'brass strings flute harp lute choir taiko frame rim shaker cymbal bell bass'.split(): globals()[_n] = snd_(globals()[_n])
