# My own noise: gradient noise, layered noise and cell noise for points in space.
import numpy as np
from numba import njit, prange

@njit(cache=True)
def _h(x, y, z, s):
    h = (x * 374761393 + y * 668265263 + z * 2147483647 + s * 1274126177) & 0xffffffff
    h = ((h ^ (h >> 13)) * 1274126177) & 0xffffffff
    h = ((h ^ (h >> 16)) * 2654435761) & 0xffffffff
    return (h ^ (h >> 15)) & 0xffffffff

@njit(cache=True)
def _g(h, x, y, z):
    h = h & 15
    u = x if h < 8 else y
    v = y if h < 4 else (x if h == 12 or h == 14 else z)
    return (u if h & 1 == 0 else -u) + (v if h & 2 == 0 else -v)

@njit(parallel=True, cache=True, fastmath=True)
def _perlin(P, s):
    n = P.shape[0]; out = np.empty(n, np.float32)
    for i in prange(n):
        x, y, z = P[i, 0], P[i, 1], P[i, 2]
        X, Y, Z = int(np.floor(x)), int(np.floor(y)), int(np.floor(z))
        x -= X; y -= Y; z -= Z
        u = x * x * x * (x * (x * 6 - 15) + 10); v = y * y * y * (y * (y * 6 - 15) + 10); w = z * z * z * (z * (z * 6 - 15) + 10)
        r = 0.0
        for a in range(2):
            for b in range(2):
                for c in range(2):
                    k = (u if a else 1 - u) * (v if b else 1 - v) * (w if c else 1 - w)
                    r += k * _g(_h(X + a, Y + b, Z + c, s), x - a, y - b, z - c)
        out[i] = r
    return out

def noise(P, f=1.0, s=0):
    f = np.asarray(f, np.float32)
    return _perlin(np.asarray(P, np.float32) * f, s)

def fbm(P, f=1.0, o=4, s=0, gain=0.5):
    r = 0; a = 1.0; t = 0
    for i in range(o):
        r = r + a * noise(P, np.asarray(f) * 2.03 ** i, s + i * 17); t += a; a *= gain
    return r / t

def ridge(P, f=1.0, o=4, s=0):
    r = 0; a = 1.0; t = 0
    for i in range(o):
        r = r + a * (1 - 2 * np.abs(noise(P, np.asarray(f) * 2.03 ** i, s + i * 17))); t += a; a *= 0.5
    return r / t

@njit(parallel=True, cache=True, fastmath=True)
def _cells(P, s, jit):
    n = P.shape[0]; f1 = np.empty(n, np.float32); f2 = np.empty(n, np.float32); idn = np.empty(n, np.float32)
    for i in prange(n):
        x, y, z = P[i, 0], P[i, 1], P[i, 2]
        X, Y, Z = int(np.floor(x)), int(np.floor(y)), int(np.floor(z))
        a = 9.0; b = 9.0; d = 0
        for u in range(-1, 2):
            for v in range(-1, 2):
                for w in range(-1, 2):
                    h = _h(X + u, Y + v, Z + w, s)
                    px = X + u + 0.5 + jit * ((h & 1023) / 1023.0 - 0.5); py = Y + v + 0.5 + jit * (((h >> 10) & 1023) / 1023.0 - 0.5); pz = Z + w + 0.5 + jit * (((h >> 20) & 1023) / 1023.0 - 0.5)
                    q = np.sqrt((px - x) ** 2 + (py - y) ** 2 + (pz - z) ** 2)
                    if q < a: b = a; a = q; d = h
                    elif q < b: b = q
        f1[i] = a; f2[i] = b; idn[i] = (_h(d & 65535, d >> 16, 7, s) & 65535) / 65535.0
    return f1, f2, idn

def cells(P, f=1.0, s=0, jit=1.0):  # nearest, second nearest, a random number per cell
    return _cells(np.asarray(P, np.float32) * np.asarray(f, np.float32), s, jit)
