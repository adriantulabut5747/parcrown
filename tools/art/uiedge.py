# Tidies the soft shadows of the interface pieces at the edge of their pictures: python3 uiedge.py work/ui/*.png
import sys; import numpy as np; from PIL import Image
for p in sys.argv[1:]:
    im = Image.open(p)
    if im.mode != 'RGBA' or '_look' in p or 'inkfill' in p or 'table' in p: continue
    a = np.array(im).astype(np.float32); A = a[..., 3]; h, w = A.shape; so = A > 250
    if not so.any(): continue
    top = np.where(so.any(0), so.argmax(0), h); y = np.arange(h)[:, None]; A = np.where(y < top - 2, 0, A) if top.min() < 24 else A  # nothing throws a shadow upwards
    yy, xx = np.nonzero(so); m = [yy.min(), h - 1 - yy.max(), xx.min(), w - 1 - xx.max()]; x = np.arange(w)[None]; k = np.ones_like(A)
    for d, g in ((h - 1 - y, m[1]), (x, m[2]), (w - 1 - x, m[3])):
        if g > 1: t = np.clip(d / min(g, 9), 0, 1); k = k * (t * t * (3 - 2 * t))
    a[..., 3] = np.where(so, A, A * k); Image.fromarray((a + .5).astype(np.uint8)).save(p)
