# 대본 docx: 글꼴을 Pretendard(파일에 포함)로, 본문 12pt · 줄 간격 1.5로 바꾼다.
# 사용: python3 docx_font.py script.docx Pretendard-Regular.ttf Pretendard-Bold.ttf
import re, sys, uuid, zipfile, shutil

FACE = 'Pretendard'
W = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'
R = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships'

def obfuscate(path, guid):
    data = bytearray(open(path, 'rb').read())
    hx = guid.strip('{}').replace('-', '')
    key = bytes(int(hx[i:i + 2], 16) for i in range(30, -2, -2))
    for i in range(32):
        data[i] ^= key[i % 16]
    return bytes(data)

def main(docx, regular, bold):
    keys = ['{%s}' % str(uuid.uuid4()).upper() for _ in range(2)]
    fonts = [obfuscate(regular, keys[0]), obfuscate(bold, keys[1])]
    src = zipfile.ZipFile(docx)
    tmp = docx + '.tmp'
    out = zipfile.ZipFile(tmp, 'w', zipfile.ZIP_DEFLATED)
    for item in src.infolist():
        n, x = item.filename, src.read(item.filename)
        if not n.endswith(('.xml', '.rels')):
            out.writestr(item, x)  # 이미지 등 바이너리는 그대로 둔다
            continue
        x = x.decode()
        if n == 'word/styles.xml':
            x = re.sub(r'<w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:eastAsia="Calibri" w:cs="Calibri"/>',
                       f'<w:rFonts w:ascii="{FACE}" w:hAnsi="{FACE}" w:eastAsia="{FACE}" w:cs="{FACE}"/>', x)
            x = x.replace('<w:sz w:val="22"/><w:szCs w:val="22"/><w:lang w:val="en-US"/>',
                          '<w:sz w:val="24"/><w:szCs w:val="24"/><w:lang w:val="en-US" w:eastAsia="ko-KR"/>')
            x = x.replace('<w:spacing w:after="160" w:line="259" w:lineRule="auto"/>',
                          '<w:spacing w:after="200" w:line="360" w:lineRule="auto"/>')
            assert FACE in x and 'w:line="360"' in x
        if n in ('word/styles.xml', 'word/document.xml', 'word/numbering.xml'):
            x = re.sub(r'w:eastAsia="(?!' + FACE + ')[^"]*"', f'w:eastAsia="{FACE}"', x)
        if n == '[Content_Types].xml':
            x = x.replace('</Types>',
                '<Default Extension="odttf" ContentType="application/vnd.openxmlformats-officedocument.obfuscatedFont"/>'
                '<Override PartName="/word/fontTable.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.fontTable+xml"/>'
                '<Override PartName="/word/settings.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.settings+xml"/></Types>')
        if n == 'word/_rels/document.xml.rels':
            x = x.replace('</Relationships>',
                f'<Relationship Id="rIdFontTable" Type="{R}/fontTable" Target="fontTable.xml"/>'
                f'<Relationship Id="rIdSettings" Type="{R}/settings" Target="settings.xml"/></Relationships>')
        out.writestr(item, x)
    out.writestr('word/fontTable.xml',
        f'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:fonts xmlns:w="{W}" xmlns:r="{R}">'
        f'<w:font w:name="{FACE}"><w:charset w:val="81"/><w:family w:val="swiss"/><w:pitch w:val="variable"/>'
        f'<w:embedRegular r:id="rId1" w:fontKey="{keys[0]}"/><w:embedBold r:id="rId2" w:fontKey="{keys[1]}"/></w:font></w:fonts>')
    out.writestr('word/_rels/fontTable.xml.rels',
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
        f'<Relationship Id="rId1" Type="{R}/font" Target="fonts/font1.odttf"/>'
        f'<Relationship Id="rId2" Type="{R}/font" Target="fonts/font2.odttf"/></Relationships>')
    out.writestr('word/settings.xml',
        f'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:settings xmlns:w="{W}"><w:embedTrueTypeFonts/></w:settings>')
    out.writestr('word/fonts/font1.odttf', fonts[0])
    out.writestr('word/fonts/font2.odttf', fonts[1])
    out.close()
    shutil.move(tmp, docx)
    print('ok', docx)

main(*sys.argv[1:4])
