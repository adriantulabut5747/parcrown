# The part of the picture each tower can change: itself, its rubble, its shade.
import json, math, numpy as np
D, T, FW, FV = 90.0, math.radians(55), 11.8, 24.6
def proj(p): x, y, z = p; r = (x, y - D * math.sin(T), z - D * math.cos(T)); zc = -r[1] * math.sin(T) - r[2] * math.cos(T); return r[0] / zc * D, (r[1] * math.cos(T) - r[2] * math.sin(T)) / zc * D
def boxes(sun=(-0.62, 0.72, 0.30)):
    out = []; kx, kz = -sun[0] / sun[1], -sun[2] / sun[1]
    for x, z, k in ((0, 13, 1), (-5.5, 9.5, 0), (5.5, 9.5, 0), (0, -13, 1), (5.5, -9.5, 0), (-5.5, -9.5, 0)):
        r, h = (2.75, 5.4) if k else (2.0, 3.6); P = [proj((x + a * r, y, z + b * r)) for a in (-1, 1) for b in (-1, 1) for y in (0, h)] + [proj((x + a * r * 0.8 + kx * h * 0.95, 0, z + b * r * 0.8 + kz * h * 0.95)) for a in (-1, 1) for b in (-1, 1)]; P = np.array(P); lo, hi = P.min(0) - 0.15, P.max(0) + 0.15
        q = lambda v, n: round(v * n / 4) * 4 / n
        out.append([max(0, q((lo[0] / FW + 1) / 2, 1200)), min(1, q((hi[0] / FW + 1) / 2, 1200)), max(0, q((lo[1] / FV + 1) / 2, 2502)), min(1, q((hi[1] / FV + 1) / 2, 2502))])
    return out
SUNS = dict(rootwater=(-0.62, 0.72, 0.30), larchfall=(-0.55, 0.62, 0.36), lanternrow=(-0.42, 0.80, -0.30))
if __name__ == '__main__': import os, sys; n = sys.argv[1]; b = boxes(SUNS[n]); p = os.path.dirname(os.path.abspath(__file__)) + f'/../../work/arena/{n}_boxes.json'; json.dump(b, open(p, 'w')); print(b)
