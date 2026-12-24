{
const $ = id => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const keep = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };

const times = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const pic = (name, w = 360, h = 360) => `<img src="img/ve/${name}.webp" width="${w}" height="${h}" alt="" loading="lazy">`;

// Biểu tượng và màu của từng thể loại
const KIND = {
  'Piano': '<path d="M3 6h18v12H3zM9 6v12M15 6v12"/><path d="M7.5 6h3v6h-3zM13.5 6h3v6h-3z" fill="currentColor"/>',
  'Nhảy': '<circle cx="14" cy="4" r="2"/><path d="m5 8 4 2 4-2 3 4 4-1M13 8l-1 6 4 3v5M12 14l-3 3-4 0"/>',
  'Ngâm thơ': '<path d="M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14"/>',
  'Múa': '<circle cx="12" cy="4" r="2"/><path d="M12 7v6M12 9C8 9 6 6 5 3M12 9c4 0 6-3 7-6M12 13c-2 2-5 4-7 4h14c-2 0-5-2-7-4zM10 17v5M14 17v5"/>',
  'Tạp kỹ': '<path d="M3 4c4 2 7 2 11 0v7c0 4-3 6-5.5 7C6 17 3 15 3 11zM6 8.5h1M10 8.5h1M6.5 12.5q2 2 4 0M17 8c1.5 0 3-.3 4-1v7c0 4-3 6-5.5 7-1.2-.4-2.4-1-3.4-2"/>'
};
const TINT = { 'Piano': 'var(--pink)', 'Nhảy': 'var(--lamp)', 'Ngâm thơ': 'var(--mint)', 'Múa': 'var(--sky)', 'Tạp kỹ': '#ffa86b' };
// Đồ vật trong nhà dùng cho trò chơi: tên tệp hình và tên gọi
const THINGS = { chau: 'Quả châu nhung đỏ', piano: 'Đàn piano', guitar: 'Đàn guitar', violin: 'Đàn violin', vong: 'Vòng hoa đỏ', thong: 'Cây thông', den: 'Đèn tường thắt nơ', qua_thong: 'Quả thông', vo: 'Chiếc vớ Noel', tuan_loc: 'Tuần lộc bông' };

// ---- Nội dung (sửa chữ ở đây) ----
const PARTY = new Date('2026-12-25T18:00:00+07:00');
const PREP = [
  ['qua', 'Quà trao đổi', 'Mỗi người chuẩn bị 1 món quà nhỏ để trao đổi cho nhau.'],
  ['vat-tuan-loc', 'Quà của các bé', 'Gia đình nào có con nhỏ thì mua quà theo lứa tuổi của các bé nhé.'],
  ['vay', 'Trang phục biểu diễn', 'Các bé mặc đẹp, lịch sự và phù hợp.']
];
const ACTS = [
  ['Beautiful in white', 'Piano', 'Bảo Nam'],
  ['Christmas Minuet', 'Piano', 'Quỳnh Thư'],
  ['Điệu nhảy Cancan', 'Piano', 'Bảo Nam'],
  ['For Elise', 'Piano', 'Phúc Long'],
  ['Hãy vui cùng thế giới', 'Piano', 'Quang Nhật'],
  ['Hòa nhịp Giáng sinh', 'Piano', 'Thảo Nguyên'],
  ['Jingle Bell', 'Piano', 'Thảo Ngân'],
  ['Mashup Christmas dance', 'Nhảy', 'Bảo Hân, Bảo Nhi'],
  ['Mùa Giáng sinh yêu thương', 'Ngâm thơ', 'An Chi'],
  ['Noel về', 'Múa', 'Bảo Hân, Bảo Nhi, Nhật Linh'],
  ['Silent night', 'Piano', 'Phúc Long'],
  ['Silent night', 'Piano', 'Quang Nhật'],
  ['We wish you a merry Christmas', 'Piano', 'Thảo Ngân'],
  ['Bí mật đêm Giáng sinh', 'Tạp kỹ', 'Gia đình Trường Trang']
];
const MAINS = ['Xôi đậu phộng', 'Chạo tôm', 'Chân gà sả tắc', 'Sụn gà chiên giòn', 'Gỏi cuốn', 'Hoành thánh chiên', 'Cá viên chiên', 'Trứng vịt lộn'];
const SWEETS = ['Chè đậu đen', 'Rau câu'];
const JURY = ['Ông Hữu', 'Bà Hằng', 'Ông Hưng', 'Bà Hiên', 'Ông Hinh', 'Bà Diễm'];
// Lời Chúa theo bản dịch đọc trong Thánh lễ tại Việt Nam
const VERSES = [
  ['Thầy để lại bình an cho các con, Thầy ban bình an của Thầy cho các con.', 'Tin Mừng theo Thánh Gioan 14, 27'],
  ['Và đây, Thầy ở cùng các con mọi ngày cho đến tận thế.', 'Tin Mừng theo Thánh Matthêu 28, 20'],
  ['Hôm nay Chúa Kitô, Đấng Cứu Thế, đã giáng sinh cho các ngươi.', 'Tin Mừng theo Thánh Luca 2, 11'],
  ['Không có việc gì mà Chúa không làm được.', 'Tin Mừng theo Thánh Luca 1, 37'],
  ['Phúc cho những ai ăn ở thuận hoà, vì họ sẽ được gọi là con Thiên Chúa.', 'Tin Mừng theo Thánh Matthêu 5, 9'],
  ['Và trên hết mọi sự, anh em hãy có đức yêu thương, đó là dây ràng buộc điều toàn thiện.', 'Thư Thánh Phaolô gửi tín hữu Côlôxê 3, 14']
];

// ---- Vẽ các danh sách ----
const nb = s => s.replace(/(Giáng|yêu|Hoành) (?=sinh|thương|thánh)/g, '$1\u00a0');
const names = w => w.split(', ').map(n => n.length < 12 ? n.replace(' ', '\u00a0') : n).join(', ');
$('prep').innerHTML = PREP.map(([a, t, d]) => `<li>${pic(a)}<div><h3>${t}</h3><p>${d}</p></div></li>`).join('');
$('acts').innerHTML = ACTS.map(([t, k, w], i) => `<li><b>${i + 1}</b><div><strong>${nb(t)}</strong><span>${names(w)}</span></div><em style="--c:${TINT[k]}"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${KIND[k]}</svg>${k}</em></li>`).join('');
$('jury').innerHTML = JURY.map(n => { const [a, b] = n.split(' '); return `<li>${a}<strong>${b}</strong></li>`; }).join('');
const dish = from => (n, i) => `<li>${pic('mon-' + (from + i), 480, 400)}${nb(n)}</li>`;
$('mains').innerHTML = MAINS.map(dish(1)).join('');
$('sweets').innerHTML = SWEETS.map(dish(9)).join('');
$('map2').href = document.querySelector('.hero .main').href;

// ---- Đếm ngược ----
const tick = () => {
  const ms = PARTY - Date.now(), m = Math.ceil(ms / 6e4), d = Math.floor(m / 1440), h = Math.floor(m % 1440 / 60);
  $('left').textContent = ms > 0 ? 'Còn ' + [d && d + ' ngày', h && h + ' giờ', m % 60 && m % 60 + ' phút'].filter(Boolean).join(' ') + ' nữa'
    : ms > -6 * 36e5 ? 'Tiệc đang vui, mời cả nhà vào!' : 'Cảm ơn cả nhà đã đến chung vui!';
};
tick(); setInterval(tick, 15e3);

// ---- Chữ to ----
const setBig = on => { document.documentElement.classList.toggle('big', on); $('big').setAttribute('aria-pressed', on); };
setBig(keep.get('chu-to') === '1');
$('big').onclick = () => { const on = $('big').getAttribute('aria-pressed') !== 'true'; setBig(on); keep.set('chu-to', on ? '1' : '0'); };

// ---- Chép địa chỉ ----
$('copy').onclick = async () => {
  try { await navigator.clipboard.writeText($('addr').textContent.replace(/\u00a0/g, ' ')); $('copied').textContent = 'Đã chép địa chỉ.'; }
  catch { getSelection().selectAllChildren($('addr')); $('copied').textContent = 'Nhấn giữ dòng địa chỉ để chép.'; }
};

// ---- Nhạc "Đêm thánh vô cùng", tiếng đàn tổng hợp ----
const SONG = 'G4 1.5 A4 .5 G4 1 E4 3 G4 1.5 A4 .5 G4 1 E4 3 D5 2 D5 1 B4 3 C5 2 C5 1 G4 3 A4 2 A4 1 C5 1.5 B4 .5 A4 1 G4 1.5 A4 .5 G4 1 E4 3 A4 2 A4 1 C5 1.5 B4 .5 A4 1 G4 1.5 A4 .5 G4 1 E4 3 D5 2 D5 1 F5 1.5 D5 .5 B4 1 C5 3 E5 3 C5 1 G4 1 E4 1 G4 1.5 F4 .5 D4 1 C4 6'.split(' ');
const CHORDS = 'C C C C G G C C F F C C F F C C G G C C C G C C'.split(' ');
const TRI = { C: ['C3', 'G3', 'E4'], G: ['G2', 'D3', 'F3'], F: ['F2', 'C3', 'A3'] };
const BEAT = .62;
const hz = n => 440 * 2 ** (('C D EF G A B'.indexOf(n[0]) - 9 + (n[1] - 4) * 12) / 12);
const MEL = []; for (let i = 0; i < SONG.length; i += 2) MEL.push([SONG[i], +SONG[i + 1]]);
let ac, out, loop;
const note = (n, t, len, vol, to) => {
  const f = hz(n), g = ac.createGain();
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .012); g.gain.exponentialRampToValueAtTime(vol * .35, t + .35); g.gain.exponentialRampToValueAtTime(.0004, t + len + 1.1);
  g.connect(to);
  [[1, 'triangle', 1], [2, 'sine', .28], [3, 'sine', .1]].forEach(([k, type, v]) => { const o = ac.createOscillator(), h = ac.createGain(); o.type = type; o.frequency.value = f * k; h.gain.value = v; o.connect(h).connect(g); o.start(t); o.stop(t + len + 1.2); });
};
const audio = () => { ac ??= new (window.AudioContext || window.webkitAudioContext)(); return ac.resume(); };
const playSong = () => {
  let t = ac.currentTime + .1; const t0 = t;
  MEL.forEach(([n, l]) => { note(n, t, l * BEAT, .2, out); t += l * BEAT; });
  CHORDS.forEach((c, b) => TRI[c].forEach((n, i) => note(n, t0 + (b * 3 + i) * BEAT, BEAT * 1.6, .07, out)));
  loop = setTimeout(playSong, (t - t0 + 1) * 1000);
};
const music = on => {
  clearTimeout(loop); $('music').setAttribute('aria-pressed', on); $('music').lastElementChild.textContent = on ? 'Tắt nhạc' : 'Bật nhạc';
  if (out) { const old = out; old.gain.linearRampToValueAtTime(0, ac.currentTime + .15); setTimeout(() => old.disconnect(), 300); out = null; }
  if (on) { out = ac.createGain(); out.gain.setValueAtTime(.9, ac.currentTime); out.connect(ac.destination); playSong(); }
};
$('music').onclick = async () => { const on = $('music').getAttribute('aria-pressed') !== 'true'; try { if (on) await audio(); music(on); } catch { $('music').hidden = true; } };
document.addEventListener('visibilitychange', () => { if (document.hidden && loop && out) music(false); });

// Sao và quả châu treo: chạm vào thì đung đưa và ngân từng nốt của bài hát. Chạm quả cầu thì tuyết rơi dày.
const HANG = [ // hình, vị trí, cỡ, độ dài dây, nhịp đung đưa, 'slim' chỉ trên điện thoại, 'wide' chỉ trên máy tính
  ['chau', 'left:-4.5vw', '15vw', '64vw', 5, 'slim'], ['chau', 'right:-4vw', '13.5vw', '74vw', 6, 'slim'],
  ['sao', 'left:31%', '3.4rem', '6.5rem', 5, 'wide'], ['chau', 'left:39%', '5rem', '4.6rem', 6, 'wide'], ['sao', 'left:47%', '2.6rem', '10rem', 4.5, 'wide'], ['chau', 'right:4%', '5.4rem', '11rem', 6, 'wide'], ['sao', 'right:12.5%', '3rem', '7rem', 5, 'wide'], ['sao', 'right:1.2%', '2.4rem', '8rem', 4, 'wide']
];
let step = 0;
const chime = async n => { try { await audio(); for (let i = 0; i < n; i++) note(MEL[step++ % MEL.length][0], ac.currentTime + .01 + i * .22, .8, .2, ac.destination); } catch {} };
$('hang').innerHTML = HANG.map(([p, x, s, d, t, c]) => `<b class="${c}" style="${x};--s:${s};--d:${d};--t:${t}s">${pic(p, 240, 240).replace(' loading="lazy"', '')}</b>`).join('');
$('hang').onclick = e => { const b = e.target.closest('b'); if (!b) return; b.classList.remove('hit'); void b.offsetWidth; b.classList.add('hit'); chime(1); };
$('hang').addEventListener('animationend', e => e.target.classList.remove('hit'));
let calmDown;
$('scene').onclick = () => { const c = $('scene').classList; c.remove('shake'); void $('scene').offsetWidth; c.add('shake'); clearTimeout(calmDown); calmDown = setTimeout(() => c.remove('shake'), 2600); chime(4); };

// ---- Trò chơi ----
const KEYS = Object.keys(THINGS);
const LEVELS = [['Dễ', 6], ['Vừa', 8], ['Khó', 10]];
let g = null, wait = 0;
const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const deal = lv => { const k = mix(KEYS).slice(0, LEVELS[lv][1]); return { lv, deck: mix([...k, ...k]), ok: [], open: [], n: 0 }; };

// Ô kính màu ghép tam giác như cửa sổ trong nhà
const glass = (c, r) => {
  const s = 100, nx = c * 4, ny = r * 4, W = c * s, H = r * s;
  const pt = Array.from({ length: ny + 1 }, (_, y) => Array.from({ length: nx + 1 }, (_, x) => [(x + (x % nx ? Math.random() * .7 - .35 : 0)) * W / nx, (y + (y % ny ? Math.random() * .7 - .35 : 0)) * H / ny]));
  const hue = [[214, 58, 52], [265, 45, 50], [345, 62, 48], [32, 85, 58], [62, 62, 62], [104, 42, 46], [168, 40, 44]];
  let o = '';
  const tri = (a, b, d) => {
    const x = (a[0] + b[0] + d[0]) / 3 / W, y = (a[1] + b[1] + d[1]) / 3 / H;
    const p = Math.min(5.99, Math.max(0, (x * .85 + y * .3 - .05) * 6 + Math.random() * .7 - .35)), i = Math.floor(p), [h, sa, l] = hue[Math.random() < p - i ? i + 1 : i];
    const lit = l + 14 - Math.hypot(x - .5, y - .45) * 30 + Math.random() * 16 - 8;
    o += `<path d="M${[a, b, d].map(q => q.map(v => v.toFixed(1))).join('L')}Z" fill="hsl(${h} ${sa}% ${lit.toFixed(0)}%)"/>`;
  };
  for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) {
    const a = pt[y][x], b = pt[y][x + 1], d = pt[y + 1][x], e = pt[y + 1][x + 1];
    (x + y) % 2 ? (tri(a, b, d), tri(b, e, d)) : (tri(a, b, e), tri(a, e, d));
  }
  return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><g stroke="#2a0f1c" stroke-width="2.6" stroke-linejoin="round">${o}</g></svg>`)}")`;
};
const wideNow = () => innerWidth >= 900;
const cols = lv => [wideNow() ? 4 : 3, 4, wideNow() ? 5 : 4][lv];
const low = s => s[0].toLowerCase() + s.slice(1);
const label = i => `Ô ${i + 1}` + (g.ok.includes(i) || g.open.includes(i) ? ': ' + THINGS[g.deck[i]] : ', chưa mở');
const paint = () => [...$('board').children].forEach((b, i) => {
  const ok = g.ok.includes(i), on = ok || g.open.includes(i);
  b.className = (on ? 'on ' : '') + (ok ? 'ok' : ''); b.setAttribute('aria-label', label(i));
  // hình chỉ được vẽ khi ô đang mở
  if (on && !b.lastElementChild.firstChild) b.lastElementChild.innerHTML = pic('vat-' + g.deck[i].replace('_', '-')).replace(' loading="lazy"', '');
});
const build = () => {
  const n = g.deck.length, c = cols(g.lv), r = n / c;
  $('board').style.setProperty('--c', c); $('board').style.setProperty('--r', r);
  const art = glass(c, r);
  $('board').innerHTML = times(n, i => `<button type="button" data-i="${i}"><i></i><span></span></button>`);
  [...$('board').children].forEach((b, i) => { const s = b.firstChild.style; s.backgroundImage = art; s.backgroundPosition = `${i % c / (c - 1) * 100}% ${Math.floor(i / c) / (r - 1) * 100}%`; });
  $('lv').querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-pressed', i === g.lv));
  paint();
};
const finish = focus => {
  const best = +keep.get('ky-luc-' + g.lv) || Infinity, rec = g.n < best;
  if (rec) keep.set('ky-luc-' + g.lv, g.n);
  $('score').textContent = `Bạn mở xong sau ${g.n} lượt` + (rec ? best < Infinity ? ', kỷ lục mới!' : '.' : `. Kỷ lục của máy này là ${best} lượt.`);
  g.v ??= Math.floor(Math.random() * VERSES.length);
  $('verse').textContent = VERSES[g.v][0]; $('ref').textContent = VERSES[g.v][1];
  $('win').hidden = false; if (focus) $('win').querySelector('h3').focus({ preventScroll: true });
};
const start = (s, lv = 0) => {
  clearTimeout(wait); g = s || deal(lv); g.open = []; $('win').hidden = true; build();
  $('say').textContent = g.ok.length ? `Đã tìm được ${g.ok.length / 2} cặp, chơi tiếp nào!` : 'Chạm vào một ô kính để bắt đầu.';
  if (g.ok.length === g.deck.length) finish();
};
$('lv').innerHTML = LEVELS.map(([t, n], i) => `<button type="button" id="lv${i}" data-lv="${i}">${t}<small>${n} cặp hình</small></button>`).join('');
$('lv').onclick = e => { const b = e.target.closest('button'); if (b) start(null, +b.dataset.lv); };
$('again').onclick = () => { start(null, g.lv); $('board').firstChild.focus({ preventScroll: true }); };
$('board').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  const i = +b.dataset.i;
  if (g.ok.includes(i) || g.open.includes(i)) return;
  if (g.open.length === 2) { clearTimeout(wait); g.open = []; }   // chạm nhanh thì đóng cặp cũ ngay
  g.open.push(i);
  const name = THINGS[g.deck[i]];
  if (g.open.length === 1) $('say').textContent = `${name}. Hình giống nó ở đâu nhỉ?`;
  else {
    g.n++;
    if (g.deck[g.open[0]] === g.deck[i]) {
      g.ok.push(...g.open); g.open = [];
      const left = (g.deck.length - g.ok.length) / 2;
      $('say').textContent = left ? `Đúng rồi, ${low(name)}! Còn ${left} cặp nữa.` : 'Cửa sổ đã mở hết!';
      if (!left) wait = setTimeout(() => finish(true), calm ? 100 : 900);
    } else {
      $('say').textContent = `${THINGS[g.deck[g.open[0]]]} và ${low(name)}, chưa giống nhau.`;
      wait = setTimeout(() => { g.open = []; paint(); }, 1300);
    }
  }
  paint();
};
let was = wideNow();
addEventListener('resize', () => { if (wideNow() !== was) { was = wideNow(); build(); } });
const hot = window.claude?.hot;
hot?.snapshot?.(() => ({ g }));
hot?.ready ? hot.ready(d => start(d?.g)) : start(hot?.data?.g);

// ---- Đánh dấu phần đang xem trên thanh điều hướng ----
const links = [...document.querySelectorAll('nav a')];
const seen = new IntersectionObserver(es => es.forEach(e => { const a = links.find(l => l.hash === '#' + e.target.id); if (a) e.isIntersecting ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); }), { rootMargin: '-45% 0px -54% 0px' });
document.querySelectorAll('main > section').forEach(s => seen.observe(s));
}
