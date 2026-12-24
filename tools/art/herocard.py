# Puts each hand card together: a lit backdrop, the portrait stepping out of its metal frame, the shadows between them, and the ink drop with its cost. python3 herocard.py [names] ; LO=1 uses the small test renders
import sys, os, json, subprocess, math, numpy as np, OpenEXR; from PIL import Image, ImageDraw, ImageFont; from scipy.ndimage import gaussian_filter as G, zoom, map_coordinates as MC
R = os.path.dirname(os.path.abspath(__file__)) + '/../../'; LO = os.environ.get('LO'); H_ = R + ('work/lo/' if LO else 'work/cards/full/'); F_ = R + ('work/lo/frames/' if LO else 'work/frames/'); O = R + 'work/cards/hero/'; os.makedirs(O, exist_ok=True)
W, H = 640, 860; X0, Y0, X1, Y1 = 40, 130, 600, 830; T = 50; FONT = '/home/user/fonts/ttf/eczar-800.ttf'
SPEC = json.loads(subprocess.check_output(['node', '-e', "import('" + R + "tools/art/herospec.mjs').then(m=>console.log(JSON.stringify(m.SPEC)))"])); CARDS = json.loads(subprocess.check_output(['node', '-e', "import('" + R + "src/cards.js').then(m=>{let C=m.CARDS||m.default,o={};for(let k in C)o[k]=[C[k].cost,C[k].rare];console.log(JSON.stringify(o))})"]))
ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1)); hx = lambda h: np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], np.float32) / 255; yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); rs = np.random.default_rng
def exr(p):
    I = np.nan_to_num({q.name(): list(q.channels.values())[0].pixels for q in OpenEXR.File(p).parts}.get('ViewLayer.Combined', list(OpenEXR.File(p).parts[0].channels.values())[0].pixels)).astype(np.float32); return I if I.shape[1] == W else np.stack([zoom(I[..., k], (H / I.shape[0], W / I.shape[1]), order=1) for k in range(4)], -1) if I.shape[0] / I.shape[1] > 1.3 else I
def tone(I, ex=1.0, sat=1.0, con=0.0):  # light to picture, premultiplied in and out
    a = np.clip(I[..., 3:], 0, 1); c = np.maximum(I[..., :3], 0) / np.maximum(a, 1e-4) * ex; c = (c * (2.51 * c + .03)) / (c * (2.43 * c + .59) + .14); c = np.clip(c, 0, 1) ** (1 / 2.2); g = (c * [.3, .59, .11]).sum(-1, keepdims=True); c = np.clip(g + (c - g) * sat, 0, 1); c = c + con * (c * c * (3 - 2 * c) - c); return np.clip(c, 0, 1), a
def over(b, c, a): return b * (1 - a) + c * a
def mask():  # the window inside the metal, and the whole card, both with round corners
    def rr(x0, y0, x1, y1, r): qx = np.abs(xx + .5 - (x0 + x1) / 2) - (x1 - x0) / 2 + r; qy = np.abs(yy + .5 - (y0 + y1) / 2) - (y1 - y0) / 2 + r; return np.clip(.5 - (np.hypot(np.maximum(qx, 0), np.maximum(qy, 0)) + np.minimum(np.maximum(qx, qy), 0) - r), 0, 1)
    return rr(X0 + T - 10, Y0 + T - 10, X1 - T + 10, Y1 - T + 10, 14)[..., None], rr(X0, Y0, X1, Y1, 52)[..., None]
WIN, CARD = mask(); _P = {}
def puff(kind, i, x, y, s, rot=0, flip=0):  # one simulated cloud laid at x, y with size s; gives light and cover
    a = _P.setdefault(kind, np.load(R + f'work/sim/{kind}.npy'))[i]; c, n = math.cos(rot), math.sin(rot); dx, dy = (xx - x) / s * 128, (yy - y) / s * 128; u = (dx * c + dy * n) * (-1 if flip else 1) + 63.5; v = -dx * n + dy * c + 63.5; f = lambda k: MC(a[..., k], [v, u], order=1, cval=0, prefilter=False); e = np.clip((1 - np.maximum(np.abs(u / 63.5 - 1), np.abs(v / 63.5 - 1))) * 5, 0, 1); return f(0), f(2) * e, f(1)
def fbm(s, seed, o=5):
    r = rs(seed); n = 0; a = .5
    for k in range(o): q = 2 ** k; g = r.random((int(H / s * q) + 4, int(W / s * q) + 4)).astype(np.float32); n = n + a * MC(g, [yy / s * q + 1, xx / s * q + 1], order=1, prefilter=False); a *= .5
    return n
def back(c, S):  # two colours of light from behind, the card's own painting far out of focus, and slow shafts
    hi, lo = hx(S['bg'][0]), hx(S['bg'][1]); cx, cy = S.get('at', (W / 2, 390)); d = np.hypot((xx - cx) / 330, (yy - cy) / 430); k = ss(0, 1.12, d)[..., None]; b = hi * (1 - k) + lo * k; b = b * (1 - .45 * ss(.75, 1.5, d)[..., None])
    p = np.asarray(Image.open(R + f'work/cards/done/{c}.png').convert('RGB').resize((700, 875)), np.float32)[:H, 30:670] / 255; p = np.stack([G(p[..., j], 15) for j in range(3)], -1); g = p.mean(-1, keepdims=True); b = b * np.clip(.62 + .85 * g / max(g.mean(), .12) * .45, .5, 1.45) * .8 + .2 * p * (hi * .7 + .3)
    an = np.arctan2(yy - cy - 60, xx - cx); r = rs(sum(map(ord, c))); ray = sum(np.maximum(0, np.cos((an + r.random() * 6.3) * n)) ** 3 * w for n, w in ((3, .5), (5, .6), (8, .45), (13, .25))); ray = G(ray, 3); b = b + (hi * .75 + .25) * (ray * .16 * ss(0, .5, d) * (1 - ss(.9, 1.6, d)))[..., None]
    for _ in range(26):  # specks of light out of focus
        x, y, q, w = r.random() * W, 170 + r.random() * 560, 2 + r.random() ** 3 * 13, .10 + r.random() * .22; b = over(b, hi * .4 + .6, (np.clip((q - np.hypot(xx - x, yy - y)) / (1.2 + q * .12), 0, 1) * w)[..., None])
    return np.clip(b, 0, 1)
def clouds(I, L, front=True):  # clouds round the feet: [kind, frame, x, y, size, colour, dark, strength]
    for kind, i, x, y, s, c, dk, w, *q in L:
        l, a, h = puff(kind, i, x, y, s, *(q or (0,))); t = np.clip(l, 0, 1.2)[..., None]; col = hx(dk) * (1 - np.clip(t, 0, 1)) + hx(c) * np.clip(t, 0, 1.15)
        if kind in ('fire',): col = np.clip(hx(dk) + np.stack([h * 3.2, h * 1.7, h * .7], -1), 0, 1)
        I = over(I, np.clip(col, 0, 1), (np.clip(a * w, 0, 1))[..., None])
    return I
def bolt(p, q, seed, amp=.16, n=7):
    r = rs(seed); P = np.array([p, q], float)
    for k in range(n): m = (P[1:] + P[:-1]) / 2; d = P[1:] - P[:-1]; m = m + np.stack([-d[:, 1], d[:, 0]], 1) * (r.random((len(m), 1)) - .5) * 2 * amp * (1.25 if k < 2 else 1); Q = np.empty((len(P) * 2 - 1, 2)); Q[::2] = P; Q[1::2] = m; P = Q
    return P
def strokes(L, k=3):  # lines that thin out toward their end
    im = Image.new('L', (W * k, H * k)); d = ImageDraw.Draw(im)
    for P, w0, w1 in L:
        n = len(P); w = [w0 + (w1 - w0) * (i / n) for i in range(n)]
        for i in range(n - 1): d.line([tuple(P[i] * k), tuple(P[i + 1] * k)], fill=255, width=max(1, int(w[i] * k))); e = w[i] * k / 2; d.ellipse([P[i][0] * k - e, P[i][1] * k - e, P[i][0] * k + e, P[i][1] * k + e], fill=255)
    return np.asarray(im.resize((W, H), Image.LANCZOS), np.float32) / 255
def storm():  # no creature here: three bolts out of a lit cloud, onto the ground
    r = rs(4); L = []; hits = [(320, 760), (172, 640), (474, 668)]; top = [(338, 170), (236, 190), (430, 178)]
    for j, (a, b) in enumerate(zip(top, hits)):
        P = bolt(a, b, 11 + j * 7, .15); L.append((P, 25 if j == 0 else 15, 9 if j == 0 else 6))
        for m in range(5 if j == 0 else 3): i = int(len(P) * (.18 + .14 * m + r.random() * .06)); s = 1 if (m + j) % 2 else -1; e = P[i] + np.array([s * (70 + r.random() * 80), 80 + r.random() * 90]) * (1 if j == 0 else .62); B = bolt(P[i], e, 90 + j * 9 + m, .2, 6); L.append((B, 8 if j == 0 else 5, 1.2)); i2 = int(len(B) * .5); L.append((bolt(B[i2], B[i2] + np.array([s * 40, 62]), 200 + j * 9 + m, .22, 5), 3.5, .8))
    m = strokes(L); b = back('storm', {'bg': ['#6a86ff', '#0d1040'], 'at': (320, 400)}) * .72; g1, g2, g3 = G(m, 5), G(m, 16), G(m, 46); b = b + hx('#6f8cff') * (g3 * 1.5)[..., None] + hx('#5fb4ff') * (g2 * 1.0)[..., None]
    b = clouds(b, [('boom', 14, 150, 250, 420, '#8d9cf0', '#161a52', 1.0), ('boom', 12, 500, 240, 430, '#8a98ee', '#141848', 1.0, .6), ('boom', 16, 330, 215, 460, '#b9c6ff', '#1c2262', 1.0, .2, 1), ('puff', 14, 60, 330, 260, '#6d7cd8', '#12163f', .8), ('puff', 13, 590, 330, 260, '#6d7cd8', '#12163f', .8)])
    for x, y in hits: d = np.hypot((xx - x) / 120, (yy - y) / 34); b = b + hx('#9fd0ff') * (np.exp(-d * d) * .9)[..., None]; q = np.hypot((xx - x) / 78, (yy - y) / 24); b = b + (np.exp(-((q - 1) / .10) ** 2) * .5)[..., None] * hx('#dff0ff')
    b = b + hx('#58a8ff') * (g1 * 1.5 + g2 * .8)[..., None]; b = over(np.clip(b, 0, 1), np.ones(3), np.clip(m * 1.15, 0, 1)[..., None])
    sp = [(P := np.array([x, y - 4.]), P + np.array([math.cos(t), -abs(math.sin(t)) * .9]) * (26 + r.random() * 70)) for x, y in hits for t in r.random(9) * math.pi]; k = strokes([(np.linspace(a + (e - a) * .35, e, 6), 4, 1) for a, e in sp]); b = b + hx('#8fc4ff') * (G(k, 4) * 1.4)[..., None]; return over(np.clip(b, 0, 1), np.ones(3), k[..., None]), m
def runs(v):  # the rows, in groups, where the figure crosses a side of the frame
    e = np.flatnonzero(np.diff(np.concatenate([[0], v.astype(int), [0]]))); return list(zip(e[::2], e[1::2]))
def pops(a, S):  # which parts step out over the metal: all that rises over the top, and at the sides only what is whole in the upper part and not cut by the picture's edge
    M = np.zeros((H, W), np.float32); M[:Y0 + T + 5, :] = 1; lim = S.get('pop', 470)
    for side in (0, 1):
        sl = slice(0, X0 + T + 4) if side == 0 else slice(X1 - T - 4, W); edge = a[:, 0:2].max(1) if side == 0 else a[:, -2:].max(1)
        for r0, r1 in runs(a[:, sl].max(1) > .04):
            if r1 < lim and edge[r0:r1].max() < .05 and side not in S.get('trim', []): M[r0:r1, sl] = 1; M[r0:r1, X0 + T:X0 + T + 34] = 1 if side == 0 else M[r0:r1, X0 + T:X0 + T + 34]; M[r0:r1, X1 - T - 34:X1 - T] = 1 if side else M[r0:r1, X1 - T - 34:X1 - T]
            elif edge[r0:r1].max() >= .05 or side in S.get('trim', []): M[:Y0 + T + 5, sl] = 0
    M[:Y0 + T + 5, X0 + T + 4:X1 - T - 4] = 1; return M[..., None]
def place(f, a, q):  # moves or sizes a finished portrait a little: right, down, size
    if not q: return f, a
    dx, dy, k = q; v, u = (yy - 480 - dy) / k + 480, (xx - 320 - dx) / k + 320; p = [MC(np.pad((f * a if j < 3 else a)[..., j % 3 if j < 3 else 0], 1), [v + 1, u + 1], order=1, cval=0, prefilter=False) for j in range(4)]; A = np.clip(p[3], 0, 1)[..., None]; return np.clip(np.stack(p[:3], -1) / np.maximum(A, 1e-4), 0, 1), A
def shade(I, c, k): return I * (1 - np.clip(c, 0, 1)[..., None] * k)
def make(c):
    cost, rare = CARDS[c]; fr, fa = tone(exr(F_ + f'frame{rare}.exr'), 1.12, 1.06, .25); S = SPEC.get('h_' + c, {})
    if c == 'storm': I, m = storm(); a = np.zeros((H, W, 1), np.float32); f = I
    else:
        I = back(c, S); f, a = tone(exr(H_ + f'h_{c}.exr'), S.get('ex', .98), S.get('sat', 1.12), .22); f, a = place(f, a, S.get('place')); A = a[..., 0]; I = clouds(I, S.get('behind', [])); I = I + (hx(S['bg'][0]) * .5 + .5) * (np.clip(G(A, 34) - A * 1.0, 0, 1) * .42)[..., None]; I = shade(I, G(np.roll(A, (12, 6), (0, 1)), 9), .52); I = shade(I, G(np.roll(fa[..., 0], (10, 3), (0, 1)), 9), .72); I = over(I, f, a)
    I = clouds(I, S.get('front', [])); I = shade(I, ss(620, 860, yy), .42)
    s = fa[..., 0].copy(); s[:Y0 + T + 6] *= 0 if a.any() else 1; s[Y0:Y0 + 200] *= ss(0, 160, yy[:200] - 40);  I = shade(I, G(np.roll(s, (4, 3), (0, 1)), 9), .6); I = shade(I, G(s, 2.5), .35); out = np.zeros((H, W, 4), np.float32); al = np.maximum(WIN, fa); col = over(I, fr, fa)
    if a.any():
        if 'cut' in S: x0, x1, y1 = S['cut']; a = a.copy(); a[:y1, x0:x1] = 0  # a stray bit that shows apart from the rest
        if 'tip' in S: x, y, w = S['tip']; a = a * np.where(abs(xx - x) < w * 2, np.clip((yy - y - (xx - x + w) * 2.2) + .5, 0, 1), 1)[..., None]  # a blade that left the picture gets its point back
        M = pops(a[..., 0], S); pa = a * M; sh = G(np.roll(pa[..., 0], (11, 5), (0, 1)), 7) * (1 - pa[..., 0]); col = shade(col, sh * fa[..., 0], .62); col = over(col, f, pa); al = np.maximum(al, pa)
    d, da = tone(exr(F_ + 'drop.exr'), 1.1, 1.12, .2); dw = 176; dh = round(dw * d.shape[0] / d.shape[1]); D = np.asarray(Image.fromarray((np.concatenate([d, da], -1) * 255).astype('u1')).resize((dw, dh), Image.LANCZOS), np.float32) / 255; Q = np.zeros((H, W, 4), np.float32); px, py = 4, 44; Q[py:py + dh, px:px + dw] = D
    t = Image.new('L', (W * 2, H * 2)); ImageDraw.Draw(t).text(((px + dw / 2 - 1) * 2, (py + dh * .625) * 2), str(cost), 255, ImageFont.truetype(FONT, 236), 'mm', stroke_width=2, stroke_fill=255); n = np.asarray(t.resize((W, H), Image.LANCZOS), np.float32) / 255
    qa = Q[..., 3:]; col = shade(col, G(np.roll(qa[..., 0], (9, 4), (0, 1)), 8) * (1 - qa[..., 0]), .6); col = over(col, Q[..., :3], qa); al = np.maximum(al, qa); col = shade(col, G(np.roll(n, 4, 0), 3.5) * qa[..., 0], .75); col = shade(col, np.clip(G(n, 2.2) * 2.2, 0, 1) * qa[..., 0], .55); nc = hx('#ffffff') * (1 - ss(0, 1, (yy - py - dh * .5) / 70))[..., None] + hx('#d5e6ff') * ss(0, 1, (yy - py - dh * .5) / 70)[..., None]; col = over(col, nc, n[..., None])
    out[..., :3] = np.clip(col, 0, 1); out[..., 3:] = al; s = np.clip(G(np.roll(np.pad(al[..., 0], ((0, 0), (0, 0))), (12, 0), (0, 1)), 9) * .62, 0, 1)[..., None]; s[-3:] = 0; A = al + (1 - al) * s; out[..., :3] = np.clip(col, 0, 1) * al / np.maximum(A, 1e-4); out[..., 3:] = A; Image.fromarray((out * 255 + .5).astype('u1')).save(O + c + '.png'); print('HERO', c, flush=True)
def cardback():  # the back: deep blue enamel with rays, a crown over the river, in the gold frame
    fr, fa = tone(exr(F_ + 'frame2.exr'), 1.12, 1.06, .25); d = np.hypot((xx - 320) / 300, (yy - 470) / 380); an = np.arctan2(yy - 480, xx - 320); I = hx('#2f63c8') * (1 - ss(0, 1.1, d)[..., None]) + hx('#081640') * ss(0, 1.1, d)[..., None]; I = I * (.80 + .30 * ss(-.15, .15, np.cos(an * 12)) + .10 * fbm(40, 3))[..., None]
    k = Image.open(R + 'work/ui/crown_gold.png').convert('RGBA'); k = k.resize((300, round(300 * k.size[1] / k.size[0])), Image.LANCZOS); K = np.zeros((H, W, 4), np.float32); q = np.asarray(k, np.float32) / 255; y0 = 450 - q.shape[0] // 2; K[y0:y0 + q.shape[0], 170:470] = q; I = I + hx('#7fb0ff') * (np.exp(-(d / .42) ** 2) * .55)[..., None]; I = shade(I, G(np.roll(K[..., 3], (16, 6), (0, 1)), 12), .7); I = over(I, K[..., :3], K[..., 3:])
    for j, (y, w) in enumerate(((600, 150), (636, 110), (670, 64))): u = np.abs(yy - y - 9 * np.sin((xx - 320) / 26 + j)) - 6; m = np.clip(.5 - u, 0, 1) * np.clip((w - np.abs(xx - 320)) / 14, 0, 1); I = shade(I, G(np.roll(m, 4, 0), 3), .6); I = over(I, hx('#ffcf6a') * (1 - .3 * ss(-6, 6, yy - y))[..., None], m[..., None])
    I = shade(I, G(np.roll(fa[..., 0], (10, 3), (0, 1)), 9), .8); al = np.maximum(WIN, fa); col = over(np.clip(I, 0, 1), fr, fa); s = np.clip(G(np.roll(al[..., 0], (12, 0), (0, 1)), 9) * .62, 0, 1)[..., None]; s[-3:] = 0; A = al + (1 - al) * s; Image.fromarray((np.concatenate([col * al / np.maximum(A, 1e-4), A], -1) * 255 + .5).astype('u1')).save(O + 'back.png')
if __name__ == '__main__':
    if len(sys.argv) < 2 or 'back' in sys.argv[1]: cardback()
    for c in (sys.argv[1].split(',') if len(sys.argv) > 1 else CARDS):
        if c != 'back' and (c == 'storm' or os.path.exists(H_ + f'h_{c}.exr')): make(c)
