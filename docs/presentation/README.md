# 발표 자료 (PPT · 대본)

Trady 발표용 PPT와 대본을 다시 만들 수 있게 모아 둔 폴더입니다. 앱 코드와는 관계없고, `docs/**`는 배포 대상에서 빠져 있습니다.

## 10분 발표 (2026-12): `build_10min.js`

- 슬라이드 11장. 대본 기준 약 8분(실제 사이트 시연 3분 포함)이고, 나머지는 화면 전환 · 시연 지연에 대비한 여유입니다.
- 기말 발표본(22장)에서 세부 수치는 뺐습니다: AI 기준값, 새로고침 주기, 사진 · 신고 사유 · 게시판 개수, 화면 점검 결과, 관리자 대시보드 통계. 이 내용은 대본의 "예상 질문과 답변"에만 남겼습니다.
- 대본 원본: Claude Docs 문서 <https://claude.ai/artifact/JHZxZxRNDuSCtZexsMRC6B>
  - 대본 문장과 PPT 발표자 노트는 `build_10min.js`의 `NOTES` · `DEMO`와 같은 문장입니다. 한쪽을 고치면 다른 쪽도 고칩니다.
  - `node build_10min.js --notes`로 노트를 JSON으로 꺼내 대본과 비교할 수 있습니다.
- 당근 비교 슬라이드는 2026-12에 뺐습니다(발표자 요청).
- 시연은 실제 사이트(http://13.124.101.139:8081)에서 구매자 · 판매자 창 두 개로 합니다. 판매완료는 되돌릴 수 없으니 시연용 상품을 따로 올립니다.
- 만드는 법: 아래 "다시 만드는 법"과 같고, 3번에서 `node build_10min.js <apply_theme.js 경로> [출력 경로]`를 실행합니다.

| 파트 | 슬라이드 | 시간 |
|---|---|---|
| 1부 사이트 소개 | 1~3 (표지 · Trady 소개 · 왜 Trady인가) | 1분 30초 |
| 2부 주요 기능 | 4~8 (기능 한눈에 · 찾기와 등록 · AI 추천 · 채팅부터 후기까지 · 안전한 거래) | 2분 45초 |
| 3부 시연 | 9 (주소 · QR · 시연 순서 5단계) | 3분 |
| 마무리 | 10~11 (정리 · 감사합니다) | 30초 |

## 기말 발표 (2026-11-26): `build_final.js`

- 사이트 소개와 기능 설명만 담았습니다. 배포 · 트러블슈팅 · 시스템 구성 · ERD는 뺐습니다.
- 슬라이드 22장. 발표자 노트 기준 약 9분이고, 화면을 짚으며 말하면 10분 안팎입니다. 20번에서 실제 사이트(http://13.124.101.139:8081)로 시연하면 13~15분입니다.
- 시연 사이트 주소는 표지 · 시연(QR 코드 `img/final/qr-site.png`) · 마지막 장에 있습니다. 주소가 바뀌면 `build_final.js`의 `SITE`와 QR 코드를 같이 바꿉니다.
- 사진은 `img/final/`에 있습니다. 로컬 데모 데이터로 PC 1440px · 2배율로 찍었습니다.
- 당근 비교(5번: 같은 점, 다른 점 5가지, 당근이 앞서는 점)는 당근 보도자료 · 앱스토어 소개 · 공식 안내 기준입니다(2026년 11월 확인). 발표 전에 다시 확인합니다.
- 만드는 법: 아래 "다시 만드는 법"과 같고, 3번에서 `node build_final.js <apply_theme.js 경로> [출력 경로]`를 실행합니다.

| 파트 | 슬라이드 | 내용 |
|---|---|---|
| 1부 사이트 소개 | 1~5 | 표지 · 목차 · Trady 소개 · 왜 Trady인가 · 당근과 비교 |
| 2부 주요 기능 | 6~19 | 기능 지도, 메인, 상품 찾기 · 등록 · 상세, 판매자 페이지 · 신고, AI 추천 2장, 채팅, 판매완료 → 후기, 마이페이지, 커뮤니티, 고객센터, 관리자, 휴대폰 |
| 3부 시연 · 마무리 | 20~22 | 실제 사이트 시연(주소 · QR · 순서) · 정리 · 감사합니다 |

## 중간 발표 (2026-10-20): `build.js`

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
| `build.js` | 중간 발표 PPT(슬라이드 · 발표자 노트)를 만드는 pptxgenjs 스크립트 |
| `build_final.js` | 기말 발표 PPT를 만드는 pptxgenjs 스크립트 |
| `build_10min.js` | 10분 발표 PPT(슬라이드 · 발표자 노트 = 대본)를 만드는 pptxgenjs 스크립트 |
| `img/` | 슬라이드에 들어가는 화면 사진 (데모 계정 · 예시 상품만 나옴), 기말 발표용은 `img/final/` |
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
