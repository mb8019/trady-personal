# 캡스톤디자인 결과보고서

`report.md`(원고)를 한글 문서(`.hwpx`)로 만드는 폴더입니다. 앱 코드와는 관계없습니다.

- 내용: 과제 개요, 개발 배경, 당근과 비교, 주요 기능(화면 사진 3장), AI 추천 설계, 시스템 구성, 문제 해결, 테스트, 기대 효과와 향후 과제, 결론, 부록(최종 발표 구성)
- 서식: python-hwpx-automation의 보고서 서식(제목 띠, Ⅰ·Ⅱ 장 번호, 표, 쪽 번호). 한글 2014 이상에서 열립니다.
- 화면 사진은 `../presentation/img/final/`을 씁니다.
- 학과 · 학번, 지도교수 칸은 비워 두었습니다. 한글에서 열어 채웁니다.

## 만드는 법

```bash
pip install "python-hwpx-automation==8.1.0"   # python-hwpx 7.2.0이 함께 설치된다
python3 build_hwpx.py [출력.hwpx]
```

원고를 고칠 때는 `report.md`만 고치고 다시 실행합니다. 그림 크기는 `build_hwpx.py`의 `PICTURE_WIDTH_MM`에서 바꿉니다.
한글 프로그램 없이 만든 파일이라, 쪽 나눔은 한글에서 열었을 때 다시 배치됩니다.
