# 캡스톤디자인 결과보고서(report.md)를 제출용 PDF로 만든다. 한글 파일(build_hwpx.py)과 같은 원고를 쓴다.
# 사용: python3 build_pdf.py <Pretendard 글꼴 폴더> [출력.pdf]
# 필요: pip install "markdown==3.7", Node.js + playwright(Chromium)
import html
import re
import subprocess
import sys
import tempfile
from pathlib import Path

import markdown

HERE = Path(__file__).resolve().parent
IMG = HERE.parent / 'presentation' / 'img' / 'final'
FONTS = Path(sys.argv[1]).resolve()
OUT = Path(sys.argv[2]).resolve() if len(sys.argv) > 2 else HERE / 'Trady_캡스톤디자인_결과보고서.pdf'
BYLINE = '2026. 12. · 공민배'
PICTURE_WIDTH_MM = {'그림 1.': 140, '그림 2.': 90, '그림 3.': 130}   # build_hwpx.py와 같은 값

CSS = """
@font-face { font-family: P; src: url('file://%(fonts)s/Pretendard-Regular.ttf'); font-weight: 400; }
@font-face { font-family: P; src: url('file://%(fonts)s/Pretendard-Bold.ttf'); font-weight: 700; }
@page { size: A4; margin: 20mm 20mm 22mm 20mm; }
* { box-sizing: border-box; }
body { font-family: P, sans-serif; font-size: 10.5pt; line-height: 1.65; color: #1a1a1a; margin: 0;
       counter-reset: sec; word-break: keep-all; }
h1 { font-size: 22pt; text-align: center; margin: 0; padding: 8px 0; background: #f2f2f2;
     border-top: 5px solid; border-bottom: 5px solid;
     border-image: linear-gradient(90deg, #1e88e5 50%%, #fbc02d 50%%) 1; position: relative; }
h1::after { content: ''; position: absolute; left: 0; right: 0; bottom: -10px; height: 5px;
            background: linear-gradient(90deg, #43a047 50%%, #e53935 50%%); }
.byline { text-align: right; font-weight: 700; margin: 14px 0 6px; }
.subtitle { text-align: center; font-size: 14pt; font-weight: 700; margin: 4px 0 18px; }
h2 { counter-increment: sec; counter-reset: sub; font-size: 14pt; color: #14146e; margin: 26px 0 10px;
     display: flex; align-items: stretch; break-after: avoid; }
h2::before { content: counter(sec, upper-roman); background: #14146e; color: #fff; min-width: 34px;
             display: flex; align-items: center; justify-content: center; margin-right: 12px; font-size: 13pt; }
h2 span { border-bottom: 1px solid #6b7bd6; padding: 4px 40px 4px 0; }
h3 { counter-increment: sub; font-size: 11.5pt; font-weight: 700; margin: 16px 0 6px; break-after: avoid; }
h3::before { content: counter(sub) '. '; }
p { margin: 6px 0; text-align: justify; }
ul { list-style: none; padding-left: 1.2em; margin: 6px 0; }
ul > li { position: relative; padding-left: 1.3em; margin: 3px 0; }
ul > li::before { content: '□'; position: absolute; left: 0; }
table { width: 100%%; border-collapse: collapse; margin: 8px 0 10px; font-size: 9.8pt; break-inside: auto; }
tr { break-inside: avoid; }
th { background: #dde4f6; font-weight: 700; text-align: center; }
th, td { border: 0.5px solid #777; border-left: none; border-right: none; padding: 5px 7px; vertical-align: middle; }
td + td, th + th { border-left: 0.5px solid #777; }
thead tr { border-top: 1.6px solid #222; }
tbody tr:last-child td { border-bottom: 1.6px solid #222; }
figure { margin: 10px 0 12px; text-align: center; break-inside: avoid; }
figure img { border: 0.5px solid #ccc; }
figcaption { font-size: 9pt; color: #444; margin-top: 4px; }
"""

md = (HERE / 'report.md').read_text(encoding='utf-8')
body = markdown.markdown(md, extensions=['tables'])

# 제목 아래 줄(byline)과 과제명, 장 제목 상자, 그림 + 캡션
body = body.replace('</h1>', '</h1><p class="byline">%s</p>' % html.escape(BYLINE), 1)
body = re.sub(r'<p><strong>(Trady: [^<]*)</strong></p>', r'<p class="subtitle">\1</p>', body, count=1)
body = re.sub(r'<h2>(.*?)</h2>', r'<h2><span>\1</span></h2>', body)


def figure(m):
    src, alt = m.group('src'), html.unescape(m.group('alt'))
    width = next((w for k, w in PICTURE_WIDTH_MM.items() if alt.startswith(k)), 160)
    return ('<figure><img src="file://%s" alt="%s" style="width:%dmm"><figcaption>%s</figcaption></figure>'
            % (IMG / src, html.escape(alt), width, html.escape(alt)))


body = re.sub(r'<p><img alt="(?P<alt>[^"]*)" src="(?P<src>[^"]+)" ?/?></p>', figure, body)

page = '<!doctype html><html lang="ko"><head><meta charset="utf-8"><style>%s</style></head><body>%s</body></html>' % (
    CSS % {'fonts': FONTS}, body)

with tempfile.TemporaryDirectory() as tmp:
    src = Path(tmp) / 'report.html'
    src.write_text(page, encoding='utf-8')
    js = """
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file://' + process.argv[2]); await p.evaluate(() => document.fonts.ready);
  await p.pdf({ path: process.argv[3], format: 'A4', printBackground: true, preferCSSPageSize: true,
    displayHeaderFooter: true, headerTemplate: '<span></span>',
    footerTemplate: '<div style="width:100%;text-align:center;font-size:9px;color:#555">- <span class=pageNumber></span> -</div>' });
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });
"""
    (Path(tmp) / 'pdf.js').write_text(js, encoding='utf-8')
    subprocess.run(['node', str(Path(tmp) / 'pdf.js'), str(src), str(OUT)], check=True)
print('saved', OUT)
