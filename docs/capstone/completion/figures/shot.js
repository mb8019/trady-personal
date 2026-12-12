// usage: node shot.js in.html out.png
const { chromium } = require('playwright');
(async () => {
  const [inp, out] = process.argv.slice(2);
  const b = await chromium.launch();
  const p = await b.newPage({ deviceScaleFactor: 2, viewport: { width: 1900, height: 1200 } });
  await p.goto('file://' + require('path').resolve(inp));
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(400);
  const el = await p.$('#canvas');
  await el.screenshot({ path: out });
  await b.close();
})();
