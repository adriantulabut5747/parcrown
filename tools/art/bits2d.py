# Light rays, the app icon and the QR code: python3 tools/art/bits2d.py
import numpy as np, os; from PIL import Image, ImageFilter
R = os.path.dirname(os.path.abspath(__file__)) + '/../../'; U = R + 'work/ui/'; rng = np.random.default_rng(5)
# Rays: uneven shafts of dusty light, thinning out, no two alike.
n = 720; y, x = np.mgrid[0:n, 0:n] / (n - 1) * 2 - 1; r = np.hypot(x, y); a = np.arctan2(y, x); t = (a / (2 * np.pi)) % 1; f = np.zeros(4096)
for _ in range(34): c = rng.random(); w = 10 ** rng.uniform(-2.35, -1.35); k = rng.uniform(.25, 1); d = np.abs((np.arange(4096) / 4096 - c + .5) % 1 - .5); f += k * np.exp(-(d / w) ** 2 * 2)
f = f / f.max(); i = t * 4096; i0 = i.astype(int) % 4096; g = f[i0] * (1 - i % 1) + f[(i0 + 1) % 4096] * (i % 1); s = (g ** 1.1) * np.clip(1 - r, 0, 1) ** 1.35; s += .55 * np.exp(-(r / .20) ** 2)
nz = np.array(Image.fromarray((rng.random((90, 90)) * 255).astype('u1')).resize((n, n), Image.BICUBIC)) / 255; s *= .72 + .5 * nz; s = np.clip(s, 0, 1); c = np.stack([np.full_like(s, 255), 214 + 34 * s, 140 + 90 * s], -1); Image.fromarray(np.dstack([c, s * 235]).clip(0, 255).astype('u1'), 'RGBA').save(U + 'rays.png')
# Icon: the blue crown on dark oak in a gold ring.
def icon(sz, round_=False):
    t = Image.open(U + 'table.png').convert('RGB').crop((120, 300, 700, 880)).resize((512, 512), Image.LANCZOS); v = np.hypot(*(np.mgrid[0:512, 0:512] / 511 * 2 - 1)); a = np.asarray(t).astype(float) * (1.25 - .75 * np.clip(v, 0, 1.3))[..., None]; im = Image.fromarray(a.clip(0, 255).astype('u1')).convert('RGBA')
    for p, w, dy in (('round_', 452, 0), ('crown_blue', 306, -6)): q = Image.open(U + p + '.png').convert('RGBA'); q = q.resize((w, int(q.height * w / q.width)), Image.LANCZOS); im.alpha_composite(q, ((512 - q.width) // 2, (512 - q.height) // 2 + dy))
    return im.convert('RGB').resize((sz, sz), Image.LANCZOS)
A = R + 'assets/ui/'; icon(64).save(A + 'icon64.webp', quality=90); icon(180).save(A + 'icon180.png'); icon(512).save(A + 'icon512.png', optimize=True); icon(192).save(A + 'icon192.png')
import segno; q = segno.make('https://adriantulabut5747.github.io/parcrown/', error='m'); q.save(A + 'qr.svg', border=0, dark='#1c130a', light=None, scale=8)
