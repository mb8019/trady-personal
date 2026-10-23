# 빌드된 pptx의 한글 글꼴을 Pretendard로 통일하고, Pretendard(Regular/Bold)를 파일에 포함한다.
# 사용: python3 embed_font.py deck.pptx Pretendard-Regular.ttf Pretendard-Bold.ttf
import re, struct, sys, zipfile, os, shutil
from fontTools.ttLib import TTFont

FACE = 'Pretendard'

def to_eot(path):
    """TTF -> 비압축 EOT(0x00020001). PowerPoint의 .fntdata 형식."""
    data = open(path, 'rb').read()
    t = TTFont(path)
    os2, name = t['OS/2'], t['name']
    p = os2.panose
    panose = bytes([p.bFamilyType, p.bSerifStyle, p.bWeight, p.bProportion, p.bContrast,
                    p.bStrokeVariation, p.bArmStyle, p.bLetterForm, p.bMidline, p.bXHeight])
    def nm(i):
        s = name.getName(i, 3, 1, 0x409).toUnicode().encode('utf-16-le')
        return struct.pack('<HH', 0, len(s)) + s
    body = struct.pack('<II', 0x00020001, 0) + panose + struct.pack('<BB', 1, 0)
    body += struct.pack('<IHH', os2.usWeightClass, os2.fsType, 0x504C)
    body += struct.pack('<6I', os2.ulUnicodeRange1, os2.ulUnicodeRange2, os2.ulUnicodeRange3,
                        os2.ulUnicodeRange4, os2.ulCodePageRange1, os2.ulCodePageRange2)
    body += struct.pack('<I', t['head'].checkSumAdjustment) + b'\0' * 16
    body += nm(1) + nm(2) + nm(5) + nm(4) + struct.pack('<HH', 0, 0)
    total = 8 + len(body) + len(data)
    return struct.pack('<II', total, len(data)) + body + data, panose.hex().upper()

def main(deck, regular, bold):
    reg, panose = to_eot(regular)
    bld, _ = to_eot(bold)
    src = zipfile.ZipFile(deck)
    tmp = deck + '.tmp'
    out = zipfile.ZipFile(tmp, 'w', zipfile.ZIP_DEFLATED)
    for item in src.infolist():
        n, x = item.filename, src.read(item.filename)
        if n.startswith('ppt/theme/') and n.endswith('.xml'):
            s = x.decode()
            s = re.sub(r'(<a:(?:major|minor)Font><a:latin typeface=")[^"]*("/>)<a:ea typeface="[^"]*"/>',
                       r'\g<1>' + FACE + r'\g<2><a:ea typeface="' + FACE + '"/>', s)
            s = re.sub(r'<a:font script="Hang" typeface="[^"]*"/>', f'<a:font script="Hang" typeface="{FACE}"/>', s)
            x = s.encode()
        elif n.startswith('ppt/') and n.endswith('.xml') and '<a:ea typeface="' in x.decode():
            # 영문 고정폭(Consolas) 글자 안의 한글도 Pretendard로
            x = re.sub(r'<a:ea typeface="(?!\+)[^"]*"', f'<a:ea typeface="{FACE}"', x.decode()).encode()
        if n == 'ppt/presentation.xml':
            s = x.decode()
            s = s.replace('<p:presentation ', '<p:presentation embedTrueTypeFonts="1" ', 1)
            lst = (f'<p:embeddedFontLst><p:embeddedFont><p:font typeface="{FACE}" panose="{panose}" '
                   'pitchFamily="50" charset="-127"/><p:regular r:id="rIdFont1"/><p:bold r:id="rIdFont2"/>'
                   '</p:embeddedFont></p:embeddedFontLst>')
            s, k = re.subn(r'(<p:notesSz [^>]*/>)', r'\1' + lst, s)
            assert k == 1
            x = s.encode()
        elif n == 'ppt/_rels/presentation.xml.rels':
            rel = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships/font'
            x = x.decode().replace('</Relationships>',
                f'<Relationship Id="rIdFont1" Type="{rel}" Target="fonts/font1.fntdata"/>'
                f'<Relationship Id="rIdFont2" Type="{rel}" Target="fonts/font2.fntdata"/></Relationships>').encode()
        elif n == '[Content_Types].xml':
            x = x.decode().replace('<Default Extension="xml"',
                '<Default Extension="fntdata" ContentType="application/x-fontdata"/><Default Extension="xml"', 1).encode()
        out.writestr(item, x)
    out.writestr('ppt/fonts/font1.fntdata', reg)
    out.writestr('ppt/fonts/font2.fntdata', bld)
    out.close()
    shutil.move(tmp, deck)
    print('embedded', FACE, len(reg) + len(bld), 'bytes')

main(*sys.argv[1:4])
