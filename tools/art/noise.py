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

@njit(parallel=True, cache=True, fastmath=True)
def _plume(A, U, V, s):  # feathers in overlapping rows: how far to the nearest column edge, how far along the feather (0 root, 1 tip), how far off its shaft, a random number per feather
    n = A.shape[0]; e = np.empty(n, np.float32); t = np.empty(n, np.float32); r = np.empty(n, np.float32); idn = np.empty(n, np.float32)
    for i in prange(n):
        x, y = U[i], V[i]; X, Y = int(np.floor(x)), int(np.floor(y)); a = 9.0; b = 9.0; d = 0; sx = 0.0
        for u in range(-1, 2):
            for v in range(-1, 2):
                h = _h(X + u, Y + v, 11, s); px = X + u + 0.5 + 0.62 * ((h & 1023) / 1023.0 - 0.5); py = Y + v + 0.5 + 0.62 * (((h >> 10) & 1023) / 1023.0 - 0.5); q = np.sqrt((px - x) ** 2 + (py - y) ** 2)
                if q < a: b = a; a = q; d = h
                elif q < b: b = q
        off = ((d >> 20) & 1023) / 1023.0; k = A[i] + off + 0.55 * a * a; f = np.floor(k); e[i] = b - a; t[i] = k - f; r[i] = a; idn[i] = (_h(d & 65535, int(f), 5, s) & 65535) / 65535.0
    return e, t, r, idn

def plume(P, flow, f, long, s=0):
    fl = np.asarray(flow, np.float32); fl = fl / np.linalg.norm(fl); u = np.cross(fl, (0.0, 1.0, 0.0) if abs(fl[1]) < 0.8 else (1.0, 0.0, 0.0)); u = u / np.linalg.norm(u); v = np.cross(fl, u); P = np.asarray(P, np.float32)
    return _plume((P @ fl * f / long).astype(np.float32), (P @ u * f).astype(np.float32), (P @ v * f).astype(np.float32), s)

@njit(parallel=True, cache=True, fastmath=True)
def _tufts(P, D, N, w, L, s):  # locks of fur laid over each other along the lie of the coat: height, how far along the lock (0 root, 1 tip), how far off its middle, a random number per lock
    n = P.shape[0]; H = np.full(n, 0.45, np.float32); T = np.full(n, 0.4, np.float32); U = np.zeros(n, np.float32); I = np.zeros(n, np.float32); g = w * 1.9; k = int(np.ceil(L / g)) + 1
    for i in prange(n):
        x, y, z = P[i, 0] / g, P[i, 1] / g, P[i, 2] / g; X, Y, Z = int(np.floor(x)), int(np.floor(y)), int(np.floor(z)); dx, dy, dz = D[i, 0], D[i, 1], D[i, 2]; nx, ny, nz = N[i, 0], N[i, 1], N[i, 2]
        bx = ny * dz - nz * dy; by = nz * dx - nx * dz; bz = nx * dy - ny * dx; best = -1.0; bt = 0.0; bu = 1.0; bi = 0
        for a in range(-k, k + 1):
            for b in range(-k, k + 1):
                for c in range(-k, k + 1):
                    h = _h(X + a, Y + b, Z + c, s)
                    rx = (x - (X + a + 0.5 + 0.9 * ((h & 1023) / 1023.0 - 0.5))) * g; ry = (y - (Y + b + 0.5 + 0.9 * (((h >> 10) & 1023) / 1023.0 - 0.5))) * g; rz = (z - (Z + c + 0.5 + 0.9 * (((h >> 20) & 1023) / 1023.0 - 0.5))) * g
                    if abs(rx * nx + ry * ny + rz * nz) > g * 0.8: continue
                    l = L * (0.7 + 0.6 * ((h >> 5) & 255) / 255.0); t = (rx * dx + ry * dy + rz * dz) / l
                    if t < 0.0 or t > 1.0: continue
                    q = (rx * bx + ry * by + rz * bz) / w + (((h >> 13) & 255) / 255.0 - 0.5) * 1.3 * t * t; hw = min(1.0, t * 5.0) * (1.0 - t * t * t) ** 0.8 * (0.75 + 0.5 * ((h >> 21) & 255) / 255.0) + 1e-4; u = q / hw
                    if abs(u) >= 1.0: continue
                    e = (0.35 + 0.65 * t) * (1.0 - u * u) ** 0.5 + 0.12 * ((h >> 8) & 255) / 255.0
                    if e > best: best = e; bt = t; bu = u; bi = h
        if best >= 0.0: H[i] = best; T[i] = bt; U[i] = bu; I[i] = (_h(bi & 65535, bi >> 16, 7, s) & 65535) / 65535.0
    return H, T, U, I

def tufts(P, D, N, w, L, s=0):
    f = lambda a: np.ascontiguousarray(a, np.float32); return _tufts(f(P), f(D), f(N), w, L, s)
