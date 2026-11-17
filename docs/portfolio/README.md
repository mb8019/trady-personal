# 포트폴리오 PDF

`portfolio.html`을 Chromium으로 A4 PDF로 만든다 (10쪽). 화면 사진은 `jpg/`에 있고, 로컬에서 데모 데이터로 찍었다.

## 다시 만드는 법

1. 글꼴: `npm pack pretendard`로 받은 파일의 `package/dist/web/static/woff2/Pretendard-{Regular,Medium,SemiBold,Bold,ExtraBold}.woff2`를 `fonts/`에 둔다 (git에는 넣지 않음).
2. `node render.js portfolio.html Trady_포트폴리오_공민배.pdf` (Playwright 필요)
3. 실행 결과에 쪽마다 아래 여백(spareMm)이 나온다. 음수면 그 쪽 내용이 아래로 넘친 것이므로 줄인다.
