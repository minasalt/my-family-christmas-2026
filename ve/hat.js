// Đổ bóng dạng hạt: mỗi hình đủ lớn được phủ thêm một lớp hạt tối (dưới, phải) và một lớp hạt sáng (trên, trái).
const NS = 'http://www.w3.org/2000/svg';
const toRGB = c => { const x = document.createElement('canvas').getContext('2d'); x.fillStyle = c; const h = x.fillStyle; return [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); };
const mixc = (a, b, t) => `rgb(${toRGB(a).map((v, i) => Math.round(v + (toRGB(b)[i] - v) * t)).join()})`;
const lum = c => { const [r, g, b] = toRGB(c); return (r * .3 + g * .59 + b * .11) / 255; };
const shade = c => { const l = lum(c), [r, g, b] = toRGB(c); if (l > .86) return mixc(c, '#dd8a5c', .5); if (g > r && g >= b) return mixc(c, '#03251f', .62); return mixc(c, r > b ? '#4a0420' : '#0c0f3a', .55); };
const shine = c => { const l = lum(c), [r, g, b] = toRGB(c); if (l > .86) return '#ffffff'; if (l < .17) return mixc(c, '#8d6a94', .55); return b > r && b > g ? mixc(c, '#d5e2ff', .6) : mixc(c, g > r ? '#d9f59a' : '#ffe08a', .6); };
let gid = 0;
function grainify(svg, freq, min) {
  const defs = document.createElementNS(NS, 'defs'); svg.prepend(defs);
  const root = svg.getCTM ? Math.hypot(svg.getScreenCTM().a, svg.getScreenCTM().b) : 1, made = new Set();
  const need = k => { const id = 'hat' + String(k).replace('.', '_'); if (made.has(id)) return id; made.add(id); defs.insertAdjacentHTML('beforeend', `<filter id="${id}" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="${(freq * k).toFixed(3)}" numOctaves="2" seed="7" result="n"/><feColorMatrix in="n" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 3.2 0 0 0 -1.1" result="na"/><feComposite in="SourceAlpha" in2="na" operator="arithmetic" k2="1" k3="1" k4="-1" result="s"/><feComponentTransfer in="s" result="sp"><feFuncA type="linear" slope="5"/></feComponentTransfer><feComponentTransfer in="SourceGraphic" result="full"><feFuncA type="linear" slope="400"/></feComponentTransfer><feComposite in="full" in2="sp" operator="in"/></filter>`); return id; };
  for (const el of [...svg.querySelectorAll('path,circle,ellipse,rect')]) {
    if (el.closest('defs,clipPath')) continue;
    if (el.dataset.g) { // quầng sáng bằng hạt
      const f = need(1); defs.insertAdjacentHTML('beforeend', `<radialGradient id="g${gid}"><stop offset="0" stop-color="${el.dataset.g}" stop-opacity="${el.dataset.o || .9}"/><stop offset="1" stop-color="${el.dataset.g}" stop-opacity="0"/></radialGradient>`);
      el.setAttribute('fill', `url(#g${gid++})`); el.setAttribute('filter', `url(#${f})`); continue;
    }
    if (el.dataset.n) continue;
    const c = getComputedStyle(el).fill; if (!c.startsWith('rgb')) continue;
    const b = el.getBBox(); if (Math.min(b.width, b.height) < min) continue;
    const dark = el.dataset.d || shade(c), light = el.dataset.l || shine(c);
    const m = el.getScreenCTM(), id = need(Math.max(.3, Math.round(Math.sqrt(Math.abs(m.a * m.d - m.b * m.c)) / root * 10) / 10));
    const add = (def) => { const k = el.cloneNode(); k.setAttribute('fill', `url(#g${gid})`); k.setAttribute('stroke', 'none'); k.setAttribute('filter', `url(#${id})`); defs.insertAdjacentHTML('beforeend', def); gid++; last.after(k); last = k; };
    let last = el;
    add(`<linearGradient id="g${gid}" x1=".25" y1=".1" x2=".95" y2="1"><stop offset=".36" stop-color="${dark}" stop-opacity="0"/><stop offset="1" stop-color="${dark}" stop-opacity=".9"/></linearGradient>`);
    add(`<radialGradient id="g${gid}" cx=".26" cy=".2" r=".56"><stop offset="0" stop-color="${light}" stop-opacity=".92"/><stop offset="1" stop-color="${light}" stop-opacity="0"/></radialGradient>`);
  }
}
function draw(body, box, w, freq, min) {
  const [, , bw, bh] = box; const o = document.getElementById('o');
  o.innerHTML = `<svg xmlns="${NS}" viewBox="${box.join(' ')}" width="${w}" height="${Math.round(w * bh / bw)}" style="display:block">${body}</svg>`;
  grainify(o.firstChild, freq, min);
}
