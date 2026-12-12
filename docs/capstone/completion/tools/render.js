// usage: node render.js <doc.hwp|hwpx> <outdir> [scale] [--info]
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const RH = process.env.RHWP_DIR;
const [docPath, outDir, scaleArg] = process.argv.slice(2);
const scale = parseFloat(scaleArg || '1');
const html = `<!doctype html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;700&family=Noto+Serif+KR:wght@400;700&family=Nanum+Gothic:wght@400;700&family=Nanum+Myeongjo:wght@400;700&display=block">
</head><body><canvas id=c></canvas><script type=module>
import init, { HwpDocument } from '/rhwp.js';
let ctx=null,last='';
globalThis.measureTextWidth=(font,text)=>{ if(!ctx) ctx=document.createElement('canvas').getContext('2d'); if(font!==last){ctx.font=font;last=font;} return ctx.measureText(text).width; };
window.run = async (scale) => {
  await init({ module_or_path: '/rhwp_bg.wasm' });
  const buf = new Uint8Array(await (await fetch('/doc')).arrayBuffer());
  let doc = new HwpDocument(buf);
  let text=''; for (let i=0;i<doc.pageCount();i++) text += doc.getPageText(i);
  const fams=['Noto Sans KR','Noto Serif KR','Nanum Gothic','Nanum Myeongjo'];
  for (const f of fams) for (const w of ['400','700']) { try { await document.fonts.load(w+' 16px "'+f+'"', text.slice(0,20000)); } catch(e){} }
  await document.fonts.ready;
  doc = new HwpDocument(buf); // re-layout after fonts loaded
  const texts=[]; for (let i=0;i<doc.pageCount();i++) texts.push(doc.getPageText(i));
  const out=[]; const c=document.getElementById('c');
  for (let i=0;i<doc.pageCount();i++){ doc.renderPageToCanvas(i,c,scale); out.push(c.toDataURL('image/png')); }
  return { pages: out, info: doc.getDocumentInfo(), texts };
};
</script></body></html>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  p.on('console', m => { if (m.type()==='error') console.error('console:', m.text()); });
  await p.route('http://local/**', async r => {
    const u = new URL(r.request().url()).pathname;
    if (u === '/') return r.fulfill({ body: html, contentType: 'text/html' });
    if (u === '/doc') return r.fulfill({ body: fs.readFileSync(docPath), contentType: 'application/octet-stream' });
    const f = path.join(RH, u.replace(/^\//,''));
    return r.fulfill({ body: fs.readFileSync(f), contentType: u.endsWith('.wasm') ? 'application/wasm' : 'text/javascript' });
  });
  await p.goto('http://local/');
  await p.waitForFunction(() => typeof window.run === 'function');
  const res = await p.evaluate(s => window.run(s), scale);
  fs.mkdirSync(outDir, { recursive: true });
  res.pages.forEach((d, i) => fs.writeFileSync(path.join(outDir, `p${String(i+1).padStart(2,'0')}.png`), Buffer.from(d.split(',')[1], 'base64')));
  fs.writeFileSync(path.join(outDir, 'info.json'), res.info);
  fs.writeFileSync(path.join(outDir, 'texts.json'), JSON.stringify(res.texts));
  console.log('pages', res.pages.length);
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
