# 대본 문서(Claude Docs)에서 내보낸 docx를 다듬는다: 스타일 순서를 Word 규격에 맞추고 Pretendard 글꼴을 넣는다.
# 사용: python3 make_docx.py <내보낸.docx> <출력.docx> <글꼴 폴더>
#   글꼴 폴더에는 Pretendard-Regular.ttf, Pretendard-Bold.ttf가 있어야 한다 (README 참고).
import os, subprocess, sys, zipfile
src_path, out, font_dir = sys.argv[1:4]
fix = {'<w:pPr><w:ind w:left="720" w:right="720"/><w:pBdr><w:left w:val="single" w:sz="12" w:space="8" w:color="A0A0A0"/></w:pBdr></w:pPr>':
       '<w:pPr><w:pBdr><w:left w:val="single" w:sz="12" w:space="8" w:color="A0A0A0"/></w:pBdr><w:ind w:left="720" w:right="720"/></w:pPr>',
       '<w:pPr><w:spacing w:after="0" w:line="240" w:lineRule="auto"/><w:contextualSpacing/><w:shd w:val="clear" w:color="auto" w:fill="F5F5F5"/></w:pPr>':
       '<w:pPr><w:shd w:val="clear" w:color="auto" w:fill="F5F5F5"/><w:spacing w:after="0" w:line="240" w:lineRule="auto"/><w:contextualSpacing/></w:pPr>'}
src = zipfile.ZipFile(src_path); o = zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED)
for it in src.infolist():
    x = src.read(it.filename)
    if it.filename == 'word/styles.xml':
        s = x.decode()
        for a, b in fix.items():
            assert s.count(a) == 1; s = s.replace(a, b)
        x = s.encode()
    o.writestr(it, x)
o.close()
here = os.path.dirname(os.path.abspath(__file__))
subprocess.run([sys.executable, os.path.join(here, 'docx_font.py'), out,
                os.path.join(font_dir, 'Pretendard-Regular.ttf'), os.path.join(font_dir, 'Pretendard-Bold.ttf')], check=True)
print('ok', out)
