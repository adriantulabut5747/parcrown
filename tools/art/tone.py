import numpy as np, OpenEXR
def exr(p):
    o = {}
    for q in OpenEXR.File(p).parts: o.update(q.channels)
    return o
def rgb(p):
    c = exr(p)
    for k in ('RGB', 'RGBA', 'ViewLayer.Combined', 'Combined'):
        if k in c: return c[k].pixels[..., :3].astype(np.float32)
    raise Exception(list(c))
def curve(x, ex=1.0, sat=1.08, con=1.0):  # gentle film curve: soft shoulder, colours kept
    x = np.maximum(x * ex, 0); l = (x * [0.2126, 0.7152, 0.0722]).sum(-1, keepdims=True); x = np.maximum(l + (x - l) * sat, 0); pk = x.max(-1, keepdims=True); y = np.where(pk < 0.62, pk, 0.62 + 0.38 * (1 - np.exp(-(pk - 0.62) / 0.38))); x = x * y / np.maximum(pk, 1e-6); x = x + (y - x) * np.clip((pk - 1.0) * 0.35, 0, 0.8); s = np.where(x <= 0.0031308, x * 12.92, 1.055 * np.maximum(x, 1e-8) ** (1 / 2.4) - 0.055); return np.clip(s + con * 0.10 * (s - 0.5) * s * (1 - s) * 4, 0, 1)
