"""render.js 로 3배 크기로 그린 쪽 그림(p01.png …)을 A4 PDF 하나로 묶는다.
usage: python3 to_pdf.py <쪽 그림 폴더> <out.pdf>
(rhwp 의 SVG 출력은 긴 표 칸의 글자를 빠뜨리는 경우가 있어 캔버스 그림을 쓴다)"""
import glob, os, sys
from PIL import Image
src, out = sys.argv[1], sys.argv[2]
ims = [Image.open(f).convert('RGB') for f in sorted(glob.glob(os.path.join(src, 'p*.png')))]
dpi = ims[0].width / (210 / 25.4)
ims[0].save(out, save_all=True, append_images=ims[1:], resolution=dpi, quality=92)
print(out, len(ims), 'pages')
