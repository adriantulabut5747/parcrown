# Turns an arena's raw light into the pictures the game loads: colour, height of every point, and how it is lit and how it sways.
# python3 compose.py NAME [folder with the raw light] [out folder]
import sys, os, json, math; sys.path.insert(0, __file__.rsplit('/', 1)[0]); import numpy as np, tone
from PIL import Image; from scipy.ndimage import gaussian_filter as gf, median_filter as mf, zoom, maximum_filter as mx, minimum_filter as mn, label
A = os.path.dirname(os.path.abspath(__file__)); R = A + '/../../work'; NAME = sys.argv[1]; SRC = sys.argv[2] if len(sys.argv) > 2 else f'{R}/arena'; OUT = sys.argv[3] if len(sys.argv) > 3 else A + "/../../assets/a"
G = dict(ex=1.0, sat=1.02, con=1.0, haze=(0.30, 0.36, 0.33), hz=(-17.0, -31.0, 0.75), lift=(0, 0, 0)); g = f'{A}/{NAME}_grade.json'
if os.path.exists(g): G.update(json.load(open(g)))
BX = json.load(open(f'{R}/arena/{NAME}_boxes.json'))
def data(q): c = tone.exr(f'{SRC}/{NAME}_data{q}.exr'); P = lambda k: c['ViewLayer.Position.' + k].pixels.astype(np.float32); return P('X'), P('Z'), -P('Y'), c['ViewLayer.Object Index.X'].pixels
def ss(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def make(sun, sky, d):
    X, Y, Z, I = d; H, W = sky.shape[:2]
    if X.shape != (H, W): k = (H / X.shape[0], W / X.shape[1]); X, Y, Z, I = [zoom(a, k, order=0)[:H, :W] for a in (X, Y, Z, I)]
    tot = sun + sky; ratio = (sky @ [0.2126, 0.7152, 0.0722] + 1e-4) / (tot @ [0.2126, 0.7152, 0.0722] + 1e-4)
    f = ss(G['hz'][0], G['hz'][1], Z)[..., None] * G['hz'][2]; f = np.maximum(f, ss(-23.5, -32.6, Z)[..., None]); f = np.where(((np.abs(X) + np.abs(Y) + np.abs(Z)) < 1e-6)[..., None], 1.0, f); tot = tot * (1 - f) + np.float32(G['haze']) * f
    # The board is the stage: what lies around it is a little darker and quieter.
    out = np.maximum(ss(9.2, 12.5, np.abs(X)), np.maximum(ss(15.6, 19.5, Z), ss(15.8, 19, -Z)))[..., None]; l = (tot @ [0.2126, 0.7152, 0.0722])[..., None]; tot = tot * (1 - 0.30 * out) ; tot = tot + (l * (1 - 0.30 * out) - tot) * 0.18 * out
    tot = tot * np.float32(G.get('tint', (1, 1, 1)))
    if G.get('quiet'):  # a busy floor hides the troops: pull its light and dark patches towards one tone (point by point, so cut-out pieces still match)
        g = (ss(9.6, 9.0, np.abs(X)) * ss(16.2, 15.6, np.abs(Z)) * ss(0.12, 0.03, np.abs(Y)))[..., None]; l = (tot @ [0.2126, 0.7152, 0.0722])[..., None] + 1e-5
        if 'L0' not in G: G['L0'] = float(np.median(l[g > 0.9])); print('floor', G['L0'])
        lo = gf(l * g, (6, 6, 0)) / (gf(g, (6, 6, 0)) + 1e-4); fine = G.get('fine', 0); lo = np.where(g > 0.02, np.maximum(lo, 1e-4), l); k = (lo / G['L0']) ** (-G['quiet']) * (l / lo) ** (-max(fine, G['quiet'])); tot = tot * (1 + (k - 1) * g)
    c = tone.curve(tot, G['ex'], G['sat'], G['con'])
    if (I == 9).any():  # behind the falling water: wet rock (the pictures are made without the water, the map of points with it)
        lb, n = label(I == 9); big = np.argmax(np.bincount(lb.ravel())[1:]) + 1; m9 = mx(mn(mx(lb == big, 15), 15), 3); rs = np.random.RandomState(4); nz = lambda sy, sx: (lambda q: q / q.std())(gf(rs.normal(size=(H, W)).astype(np.float32), (sy, sx)))
        rows = np.nonzero(m9.any(1))[0]; al9 = np.zeros((H, W), np.float32); st = nz(150, 4.2); st2 = nz(46, 1.8); xx = np.arange(W); L = gf(np.array([np.nonzero(m9[y])[0][0] for y in rows], np.float32), 14); Rr = gf(np.array([np.nonzero(m9[y])[0][-1] for y in rows], np.float32), 14)
        for y, a, b in zip(rows, L, Rr): v = (y - rows[0]) / len(rows); hw = (b - a) / 2 * (0.86 + 0.14 * v); u = (xx - (a + b) / 2) / hw; al9[y] = np.clip((1.0 - np.abs(u)) * 2.6 + 0.30 * st[y] + 0.16 * st2[y], 0, 1) * min(1, v * 14 + 0.25)
        lo = np.zeros((H, W), bool); lo[rows[-max(3, len(rows) // 16):]] = 1; lo &= (I == 9) & (lb == big); 'fall' in G or G.update(fall=[round(float(v), 3) for v in (X[lo].mean(), Y[lo].mean(), Z[lo].mean(), (np.percentile(X[(I == 9) & (lb == big)], 95) - np.percentile(X[(I == 9) & (lb == big)], 5)) / 2)])  # where it lands
        al9 = gf(al9 * m9, 0.8); wet = gf(m9.astype(np.float32), (9, 16))[..., None]; c = c * (1 - 0.38 * np.clip(wet * 1.3, 0, 1) * np.float32([1.05, 0.98, 0.9]))
    w = np.where(I == 9, 0, np.where(I == 2, 0.40, np.where(I == 1, 0.22, 0))); w = np.where(I == 1, w * np.clip(Y / 0.5, 0.15, 1.6), w); w = gf(w, 1.2 * H / 2502 + 0.4); w = np.where(I == 9, 0, w); w = np.where(al9 > 0.02, 0.5 + 0.5 * al9, w) if (I == 9).any() else w; h = np.where(np.abs(Y) < 0.06, 0, Y); h = np.where(I == 1, np.minimum(h, 0.35), h)
    return c, h, np.clip(ratio, 0, 1), w
def enc(c, h, r, w, q, black=None):
    H, W = h.shape; h8 = np.clip((h + 1) / 7 * 255 + 0.5, 0, 255).astype(np.uint8); h8 = mf(h8, 3); hh, hw = H // 2, W // 2; half = lambda a: np.asarray(Image.fromarray(a.astype(np.float32)).resize((hw, hh), Image.BOX))
    c8 = (np.clip(c, 0, 1) * 255 + 0.5).astype(np.uint8); m = np.clip(np.concatenate([half(r), half(w)], 1) * 255 + 0.5, 0, 255).astype(np.uint8)
    if black is not None: c8[~black] = 0; h8[~black] = 0
    Image.fromarray(c8).save(f'{OUT}/{NAME}_c{q}.webp', quality=90, method=6); Image.fromarray(h8).save(f'{OUT}/{NAME}_h{q}.webp', lossless=True, method=6); Image.fromarray(m).save(f'{OUT}/{NAME}_m{q}.webp', quality=86, method=6)
def light0(p):
    a = tone.rgb(f'{SRC}/{NAME}_{p}0.exr'); t = f'{SRC}/{NAME}_{p}T.exr'
    if os.path.exists(t): b = tone.rgb(t)[:, :a.shape[1]]; n = len(b); k = np.clip((n - np.arange(n)) / 110.0, 0, 1)[:, None, None]; a[:n] = a[:n] * (1 - k) + b * k  # the far end was made again later
    t = f'{SRC}/{NAME}_{p}P.exr'
    if os.path.exists(t) and 'patch' in G: b = tone.rgb(t); H, W = a.shape[:2]; h, w = b.shape[:2]; x = round(G['patch'][0] * W); y = H - round(G['patch'][3] * H); yy, xx = np.mgrid[0:h, 0:w]; k = np.clip(np.minimum(np.minimum(xx, w - 1 - xx), np.minimum(yy, h - 1 - yy)) / 14.0, 0, 1)[..., None]; q = np.s_[y:y + h, x:x + w]; a[q] = a[q] * (1 - k) + b * k  # and one small window after that
    return a
os.makedirs(OUT, exist_ok=True); sun, sky = light0('sun'), light0('sky'); H, W = sky.shape[:2]; base = make(sun, sky, data(0)); enc(*base, 0); meta = dict(w=W, h=H, boxes=BX, states=1); 'fall' in G and meta.update(fall=G['fall'])
# Each broken tower on its own, cut out with its shadow. The kings' pieces overlap their neighbours', so they are kept in the empty middle of the picture.
free = (max(b[3] for b in BX[:3]) + min(b[2] for b in BX[3:])) / 2; FROM = [[b[0], b[2]] for b in BX]; hk = max(b[3] - b[2] for b in (BX[0], BX[3])); FROM[0] = [0.02, free - hk / 2]; FROM[3] = [0.98 - (BX[3][1] - BX[3][0]), free - hk / 2]; meta['from'] = FROM; H2 = H
if hk > min(b[2] for b in BX[3:]) - max(b[3] for b in BX[:3]) - 0.002: FROM[0][1] = FROM[3][1] = 1.0; H2 = H + 2 * math.ceil(hk * H / 2 + 1)  # no room there: a taller picture with the kings' pieces on top
D0 = data(0); TX = [0, -5.5, 5.5, 0, 5.5, -5.5]; full = lambda d: [zoom(a, (H / a.shape[0], W / a.shape[1]), order=0)[:H, :W] if a.shape != (H, W) else a for a in d]; D0 = full(D0)
for q in (1, 2):
    if not all(os.path.exists(f'{SRC}/{NAME}_{p}{q}_{i}.exr') for p in ('sun', 'sky') for i in range(6)): break
    M = np.zeros((H2, W), bool); DQ = full(data(q)); O = [np.zeros((H2, W, 3), np.float32)] + [np.zeros((H2, W), np.float32) for _ in range(3)]
    for i, b in enumerate(BX):
        a, e = tone.rgb(f'{SRC}/{NAME}_sun{q}_{i}.exr'), tone.rgb(f'{SRC}/{NAME}_sky{q}_{i}.exr'); h, w = a.shape[:2]; x = round(b[0] * W); y = H - round(b[3] * H); h = min(h, H - y); w = min(w, W - x); a, e = a[:h, :w], e[:h, :w]; bs, bk = sun[y:y + h, x:x + w], sky[y:y + h, x:x + w]
        df = np.abs(gf(a + e, (2, 2, 0)) - gf(bs + bk, (2, 2, 0))).max(-1) / (gf(bs + bk, (2, 2, 0)).max(-1) + 0.05); al = gf(mx((df > 0.10).astype(np.float32), 9), 3); yy, xx = np.mgrid[0:h, 0:w]; ed = np.minimum(np.minimum(xx, w - 1 - xx), np.minimum(yy, h - 1 - yy)); al = np.clip(al * 1.3, 0, 1) * np.clip(ed / 10, 0, 1); al = al[..., None]
        m = 24; Y0, Y1, X0, X1 = max(0, y - m), min(H, y + h + m), max(0, x - m), min(W, x + w + m); c = np.s_[Y0:Y1, X0:X1]; S, K = sun[c].copy(), sky[c].copy(); k = np.s_[y - Y0:y - Y0 + h, x - X0:x - X0 + w]; S[k] += (a - S[k]) * al; K[k] += (e - K[k]) * al
        own = lambda d: (np.abs(d[0][c] - TX[i]) < (3.15 if i in (0, 3) else 2.35)) & (np.abs(np.abs(d[2][c]) - (13 if i in (0, 3) else 9.5)) < 4.2); mine = own(D0) | own(DQ); d = [np.where(mine, u[c], v[c]) for u, v in zip(DQ, D0)]
        fx, fy = round(FROM[i][0] * W), H2 - round(FROM[i][1] * H) - (round(b[3] * H) - round(b[2] * H)); hh = round(b[3] * H) - round(b[2] * H); ww = min(w, W - fx); r = make(S, K, d)
        for o, v in zip(O, r): o[fy:fy + min(h, hh), fx:fx + ww] = v[k][:hh, :ww]
        M[fy:fy + min(h, hh), fx:fx + ww] = True
    enc(*O, q, M); meta['states'] = q + 1
json.dump(meta, open(f'{OUT}/{NAME}.json', 'w')); print(meta, [(f, os.path.getsize(f'{OUT}/{f}') // 1024) for f in sorted(os.listdir(OUT)) if f.startswith(NAME)])
