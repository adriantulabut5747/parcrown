// Where files come from in the browser.
import list from 'files:list';
export const url = (p) => `assets/${p}?v=${list[p] || 0}`, has = (p) => !!list[p];
const get = async (p, how) => { for (let i = 0; ; i++) { try { const r = await fetch(url(p)); if (!r.ok) throw new Error(`${p} ${r.status}`); return await r[how](); } catch (e) { if (i > 2) throw e; await new Promise((q) => setTimeout(q, 500 * 2 ** i)); } } };
async function pixels(p) {
  const b = await get(p, 'blob'); let im; try { im = await createImageBitmap(b, { colorSpaceConversion: 'none', premultiplyAlpha: 'none' }); } catch { im = await new Promise((ok, no) => { const i = new Image(), u = URL.createObjectURL(b); i.onload = () => { URL.revokeObjectURL(u); ok(i); }; i.onerror = no; i.src = u; }); }
  const w = im.width, h = im.height, c = typeof OffscreenCanvas !== 'undefined' ? new OffscreenCanvas(w, h) : Object.assign(document.createElement('canvas'), { width: w, height: h }), g = c.getContext('2d', { willReadFrequently: true, alpha: false }) || c.getContext('2d'); g.drawImage(im, 0, 0); const d = g.getImageData(0, 0, w, h); im.close?.(); c.width = c.height = 1; return d;
}
// Counts what is still on its way, for the loading bar.
export const going = { all: 0, done: 0, on: null };
const track = (p) => { going.all++; const f = () => { going.done++; going.on?.(going.done, going.all); }; p.then(f, f); return p; };
export const io = { buf: (p) => track(get(p, 'arrayBuffer')), pixels: (p) => track(pixels(p)), json: (p) => track(get(p, 'json')), warn: (e) => console.warn(String(e)) };
const pics = {}; export const picture = (p) => pics[p] || (pics[p] = new Promise((ok) => { const i = new Image(); i.onload = i.onerror = () => ok(i); i.src = url(p); }));
