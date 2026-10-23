# 발표 자료 (PPT · 대본)

Trady 발표용 PPT와 대본을 다시 만들 수 있게 모아 둔 폴더입니다. 앱 코드와는 관계없고, `docs/**`는 배포 대상에서 빠져 있습니다.

## 지금 버전: 중간 발표 (2026-10-20)

- 슬라이드 30장, 약 14분 (발표 시간 10~15분 기준)
- 완성 파일(`Trady_발표_최종_1020.pptx` · `.pdf`, `Trady_대본_최종_1020.docx`)은 발표자에게 전달했고, 저장소에는 넣지 않았습니다.
- 대본 원본: Claude Docs 문서 <https://claude.ai/code/artifact/df7ebf7c-fefe-4b9b-afae-a86a56ff6d30>
  - 대본 문장과 PPT 발표자 노트(`build.js`의 `notes(...)`)는 같은 문장입니다. 한쪽을 고치면 다른 쪽도 고칩니다.

| 파트 | 슬라이드 | 시간 |
|---|---|---|
| 1부 프로젝트 소개 | 1~6 | 1분 55초 |
| 2부 핵심 기능 (AI 추천 포함) | 7~12 | 3분 35초 |
| 3부 시연 | 13~16 | 1분 15초 |
| 4부 시스템 구성 · ERD | 17~18 | 1분 10초 |
| 5부 배포 자동화 · 트러블슈팅 | 19~28 | 5분 15초 |
| 6부 회고 · 마무리 | 29~30 | 50초 |

## 기말 발표 때 바꿀 것 (중간 발표 후 피드백, 2026-10-23)

- 에러 · 트러블슈팅 부분을 대폭 줄인다. 지금은 5부(19~28번, 5분 15초)가 가장 길다.
- "당근보다 나은 점"을 추가한다. 당근의 현재 기능은 만들 때 다시 확인한다.
- "이 사이트를 왜 써야 하는지"를 추가한다. 누구에게 어떤 문제를 해결해 주는지를 다룬다.
- 발표 시간은 10~15분을 유지한다.
- 중간 발표 이후 추가된 기능이 있으면 코드에서 확인해 반영한다.

## 폴더 구성

| 파일 | 내용 |
|---|---|
| `build.js` | PPT 전체(슬라이드 · 발표자 노트)를 만드는 pptxgenjs 스크립트 |
| `img/` | 슬라이드에 들어가는 화면 사진 (데모 계정 · 예시 상품만 나옴) |
| `embed_font.py` | 만든 PPT에 Pretendard 글꼴을 넣는다 |
| `make_docx.py`, `docx_font.py` | Docs에서 내보낸 대본 docx를 다듬고 Pretendard 글꼴을 넣는다 |
| `export_from_transcript.py` | Docs 내보내기 결과를 대화 기록에서 꺼내 docx 파일로 저장한다 |

## 다시 만드는 법

1. 패키지 설치: `npm install` (pptxgenjs, react, react-dom, react-icons, sharp). Python은 `pip install fonttools python-pptx`.
2. 글꼴 준비: `npm pack pretendard`로 받은 파일에서 `package/dist/public/static/alternative/Pretendard-Regular.ttf`, `Pretendard-Bold.ttf`를 꺼내 `fonts/`에 둔다. 글꼴은 SIL OFL이고 git에는 넣지 않는다.
3. PPT 만들기: `node build.js <pptx 스킬 폴더>/scripts/apply_theme.js`를 실행하면 `Trady_presentation.pptx`가 생긴다.
4. 글꼴 넣기: `python3 embed_font.py Trady_presentation.pptx fonts/Pretendard-Regular.ttf fonts/Pretendard-Bold.ttf`
5. 확인:
   - pptx 스킬의 `scripts/office/validate.py`로 파일을 검사한다.
   - `scripts/office/soffice.py --headless --convert-to pdf`로 PDF를 만든다.
   - 슬라이드를 이미지로 띄워 글자가 넘치지 않는지 본다.
6. 대본:
   1. Docs 문서를 고친다.
   2. docx로 내보낸다.
   3. `python3 export_from_transcript.py <bytes 값> exported.docx`로 파일을 저장한다.
   4. `python3 make_docx.py exported.docx 대본.docx fonts`로 다듬는다.
7. 마지막으로 PPT 발표자 노트와 대본 문장이 같은지, 슬라이드별 시간 합계가 표의 합계와 같은지 확인한다.
