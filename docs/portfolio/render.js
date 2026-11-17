// 포트폴리오 HTML → PDF (A4), 쪽마다 내용이 아래로 넘치지 않는지 확인
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const [src, out] = process.argv.slice(2);
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 900, height: 1200 } });
  await p.goto('file://' + path.resolve(src), { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready);
  const fonts = await p.evaluate(() => [...document.fonts].filter(f => f.status === 'loaded').map(f => f.weight).join(','));
  console.log('fonts loaded:', fonts);
  const report = await p.evaluate(() => [...document.querySelectorAll('.page')].map((pg, i) => {
    const pr = pg.getBoundingClientRect(); const foot = pg.querySelector('.foot');
    const limit = foot ? foot.getBoundingClientRect().top - 2 : pr.bottom;
    let worst = null, maxB = 0;
    pg.querySelectorAll('*').forEach(el => {
      if (el.closest('.foot') || getComputedStyle(el).position === 'absolute' || el.closest('[style*="position:absolute"]')) return;
      const r = el.getBoundingClientRect(); if (!r.height) return;
      if (r.bottom > maxB) { maxB = r.bottom; worst = el.className || el.tagName; }
      if (r.right > pr.right + 1) worst = 'RIGHT-OVERFLOW ' + (el.className || el.tagName);
    });
    return { page: i + 1, spareMm: Math.round((limit - maxB) / 3.78), last: String(worst).slice(0, 40) };
  }));
  report.forEach(r => console.log(JSON.stringify(r)));
  await p.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } });
  await b.close();
})();
