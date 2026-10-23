# Claude Docs의 docx 내보내기 결과(base64)는 대화 기록에만 남는다. 가장 최근 대화 기록에서 꺼내 파일로 저장한다.
# 사용: python3 export_from_transcript.py <내보내기 결과의 bytes 값> <저장할.docx>
import base64, glob, json, os, re, sys
size, out = int(sys.argv[1]), sys.argv[2]
log = max(glob.glob(os.path.expanduser('~/.claude/projects/*/*.jsonl')), key=os.path.getmtime)
found = []
def walk(o):
    if isinstance(o, dict): [walk(v) for v in o.values()]
    elif isinstance(o, list): [walk(v) for v in o]
    elif isinstance(o, str) and 'bytes_b64' in o and 'docx' in o:
        m = re.search(r'"bytes_b64":"([A-Za-z0-9+/=]+)"', o)
        if m: found.append(m.group(1))
for line in open(log, encoding='utf-8'):
    if 'bytes_b64' in line: walk(json.loads(line))
data = base64.b64decode(found[-1]); assert len(data) == size, (len(data), size)
open(out, 'wb').write(data)
print('saved', out, len(data), 'bytes from', log)
