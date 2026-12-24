// The page a computer gets: what the game is, and a code to open it on a phone.
import { $, h } from './dom.js'; import { url, has } from './files.js';
export function desk() {
  document.body.classList.add('desk'); $('#boot')?.remove(); $('#turn')?.remove();
  $('#app').append(h('div.deskpage', has('ui/hero.webp') && h('img.hero', { src: url('ui/hero.webp'), alt: '' }), h('div.dusk'), h('div.left', h('img.logo', { src: url('ui/logo.webp'), alt: 'Parcrown' }), h('p.big', 'Three towers, two bridges, one thumb.'), h('p', 'Parcrown is a one against one card and tower game made for a phone held upright. Point your phone’s camera at the code to play. It is free, and there is nothing to install.'), h('div.scan', h('img', { src: url('ui/qr.svg'), alt: 'QR code for adriantulabut5747.github.io/parcrown' }), h('div', h('b', 'Open it on your phone'), h('span', 'adriantulabut5747.github.io/parcrown'))))));
}
