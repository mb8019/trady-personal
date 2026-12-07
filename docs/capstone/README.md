# 캡스톤디자인 결과보고서

`report.md`(원고) 하나로 한글 문서(`.hwpx`)와 제출용 PDF를 만드는 폴더입니다. 앱 코드와는 관계없습니다.

- 내용: 과제 개요, 개발 배경, 당근과 비교, 주요 기능(화면 사진 3장), AI 추천 설계, 시스템 구성, 문제 해결, 테스트, 기대 효과와 향후 과제, 결론, 부록(최종 발표 구성)
- 서식: python-hwpx-automation의 보고서 서식(제목 띠, Ⅰ·Ⅱ 장 번호, 표, 쪽 번호). 한글 2014 이상에서 열립니다.
- 화면 사진은 `../presentation/img/final/`을 씁니다.
- 학번 · 지도교수 칸은 넣지 않았습니다. 필요하면 `report.md`의 과제 개요 표에 줄을 더합니다.

## 만드는 법

```bash
pip install "python-hwpx-automation==8.1.0"   # python-hwpx 7.2.0이 함께 설치된다
python3 build_hwpx.py [출력.hwpx]

pip install "markdown==3.7"                    # PDF: Node.js + playwright(Chromium)도 필요
python3 build_pdf.py <Pretendard 글꼴 폴더> [출력.pdf]
```

글꼴 폴더에는 `Pretendard-Regular.ttf`, `Pretendard-Bold.ttf`가 있어야 합니다(받는 법은 `../presentation/README.md`).

원고를 고칠 때는 `report.md`만 고치고 다시 실행합니다. 그림 크기는 두 스크립트의 `PICTURE_WIDTH_MM`에서 같이 바꿉니다.
한글 프로그램 없이 만든 파일이라, 쪽 나눔은 한글에서 열었을 때 다시 배치됩니다.
