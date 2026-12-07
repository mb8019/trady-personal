# 캡스톤디자인 결과보고서(report.md)를 한글 문서(.hwpx)로 만든다.
# 사용: python3 build_hwpx.py [출력.hwpx]
# 필요: pip install "python-hwpx-automation==8.1.0" (python-hwpx 7.2.0이 함께 설치된다)
import sys
from pathlib import Path

from hwpx_automation.markdown import from_markdown

HERE = Path(__file__).resolve().parent
IMG = HERE.parent / 'presentation' / 'img' / 'final'   # 화면 사진은 발표 자료와 같은 것을 쓴다
OUT = Path(sys.argv[1]) if len(sys.argv) > 1 else HERE / 'Trady_캡스톤디자인_결과보고서.hwpx'
MM = 7200 / 25.4   # HWPUNIT per mm

# 그림 폭(mm): 캡션 앞부분으로 찾는다. 나머지는 본문 폭에 맞춘다.
PICTURE_WIDTH_MM = {'그림 1.': 140, '그림 2.': 90, '그림 3.': 130}

md = (HERE / 'report.md').read_text(encoding='utf-8')
doc = from_markdown(md, style='report', byline='2026. 12. · 공민배', base_dir=IMG)

for paragraph in doc.paragraphs:
    if paragraph.text.startswith('Trady: 믿을 수 있는'):   # 제목 아래 과제명
        paragraph.alignment = 'CENTER'
        for run in paragraph.runs:
            run.size = 14
    for picture in paragraph.pictures:
        caption = picture.description or ''
        for key, width_mm in PICTURE_WIDTH_MM.items():
            if caption.startswith(key) and picture.width:
                width = round(width_mm * MM)
                picture.resize(width=width, height=round(picture.height * width / picture.width))

report = doc.save(OUT)
print('saved', OUT, report.verification)
