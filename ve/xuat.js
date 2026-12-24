// Xuất hình: node ve/xuat.js (cần máy chủ tĩnh ở cổng 8123 tại thư mục trang), kết quả PNG vào thư mục đưa ở tham số.
const { chromium } = require('playwright'); const out = process.argv[2];
(async () => {
  const b = await chromium.launch(); const names = [];
  const jobs = [
    ['canh', 'SCENE', [0, 0, 1200, 930], 1500, .62, 14], ['man-xanh', 'DRAPE', [0, 0, 575, 300], 760, .55, 14], ['man-do', 'CURTAIN', [0, 0, 312, 900], 520, .55, 40], ['mai', 'AWN', [0, 0, 160, 112], 480, .7, 12],
    ['sao', "star(50,50,46,'#ffd95c',7,.44)", [0, 0, 100, 100], 240, 1.1, 10],
    ['chau', "THINGS.chau[1].replace(/<path d=\"M50 0v20\"[^>]*>/, '')", [14, 16, 72, 78], 330, 1.1, 9],
    ['khan-tren', 'CLOTH_TOP', [0, 0, 260, 150], 780, .8, 9], ['khan-duoi', 'CLOTH_HEM', [0, 0, 260, 104], 780, .8, 12],
    ['qua', 'GIFT', [0, 0, 100, 100], 360, 1.1, 9], ['vay', 'DRESS', [0, 0, 100, 100], 360, 1.1, 9]
  ];
  const p0 = await b.newPage(); await p0.goto('http://localhost:8123/ve/xuat.html');
  const n = await p0.evaluate(() => ({ t: Object.keys(THINGS), m: MAINS.length, s: SWEETS.length })); await p0.close();
  n.t.forEach(k => jobs.push(['vat-' + k.replace('_', '-'), `THINGS['${k}'][1]`, [0, 0, 100, 100], 360, 1.1, 8]));
  for (let i = 0; i < n.m; i++) jobs.push(['mon-' + (i + 1), `MAINS[${i}][1]`, [0, 0, 120, 100], 480, 1.1, 8]);
  for (let i = 0; i < n.s; i++) jobs.push(['mon-' + (n.m + i + 1), `SWEETS[${i}][1]`, [0, 0, 120, 100], 480, 1.1, 8]);
  await Promise.all([0, 1, 2, 3].map(async w => {
    const p = await b.newPage({ viewport: { width: 1600, height: 1400 } }); p.on('pageerror', e => console.log('ERR', e.message));
    await p.goto('http://localhost:8123/ve/xuat.html'); await p.evaluate(() => document.fonts.ready);
    for (const [name, code, box, width, f, m] of jobs.filter((_, i) => i % 4 === w)) {
      await p.evaluate(`draw(${code}, ${JSON.stringify(box)}, ${width}, ${f}, ${m})`);
      await p.locator('#o').screenshot({ path: `${out}/${name}.png`, omitBackground: true }); names.push(name);
    }
  }));
  console.log(names.length, 'hình'); await b.close();
})();
