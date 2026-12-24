// Small helpers for building the screens.
export const $ = (s, r = document) => r.querySelector(s);
// h('button.btn.gold', { onclick }, 'text', node, [nodes])
export function h(sel, props, ...kids) {
  const [tag, ...cl] = sel.split('.'), e = document.createElement(tag || 'div'); if (cl.length) e.className = cl.join(' ');
  if (props && (props.nodeType || typeof props !== 'object' || Array.isArray(props))) { kids.unshift(props); props = null; }
  for (const k in props) { const v = props[k]; if (v === undefined || v === null || v === false) continue; if (k === 'style' && typeof v === 'object') { for (const q in v) if (q.startsWith('--')) e.style.setProperty(q, v[q]); else e.style[q] = v[q]; } else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'text') e.textContent = v; else if (k in e && k !== 'list') e[k] = v; else e.setAttribute(k, v === true ? '' : v); }
  add(e, kids); return e;
}
export function add(e, kids) { for (const k of kids.flat(3)) if (k !== undefined && k !== null && k !== false) e.append(k.nodeType ? k : document.createTextNode(k)); return e; }
export const clear = (e) => { while (e.firstChild) e.firstChild.remove(); return e; };
export const wait = (ms) => new Promise((r) => setTimeout(r, ms));
export const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
