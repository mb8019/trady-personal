# 캡스톤디자인 II 완료보고서 (견본 서식판) 생성 도구

학과에서 받은 완료보고서 견본(.hwp)의 문단 · 표 · 그림 서식을 그대로 복제해 Trady 내용으로 채운 `.hwp`를 만든다.
견본 파일 자체는 다른 팀의 보고서(이름 · 학번 · 사진 포함)이므로 **저장소에 넣지 않는다.** 만들 때마다 견본 경로를 인자로 준다.

## 구성

| 파일 | 하는 일 |
| --- | --- |
| `make_spec.py` | 보고서 내용(본문 · 표 · 그림 · 목차 쪽 번호)을 JSON 스펙으로 만든다 |
| `blocks.py` | 제목 · 상자 · 팀원표 · 간트 차트 · 일정표 · 도구표 · 그림 블록 도우미 (견본 문단 번호를 서식 원본으로 사용) |
| `tools/Build.java` | 견본 .hwp 를 읽어 표지 · 목차 · 본문을 스펙대로 바꿔 쓴다 (hwplib 1.1.11) |
| `tools/render.js` | rhwp(@rhwp/core)로 쪽마다 PNG 를 그린다 (미리보기 · PDF용) |
| `to_pdf.py` | 쪽 PNG 를 A4 PDF 하나로 묶는다 |
| `figures/*.html` | 시스템 구성도 · ERD · 메뉴 구조도 · 거래 흐름 그림 원본 (`shot.js`로 PNG 생성) |

## 만들기

```bash
# 1) 그림 (필요할 때만)
cd figures && node shot.js system.html system.png   # erd / menu / flow 도 같은 방식

# 2) 스펙 → hwp
python3 make_spec.py . figures report.json pages.json
javac -cp "lib/*" -d out tools/Build.java            # lib/ = hwplib-1.1.11.jar, gson-2.11.0.jar (pom.xml 참고)
java -Dfile.encoding=UTF-8 -cp "lib/*:out" Build <견본.hwp> report.json Trady_완료보고서.hwp

# 3) 미리보기 · PDF
RHWP_DIR=<@rhwp/core 폴더> node tools/render.js Trady_완료보고서.hwp pages 3
python3 to_pdf.py pages Trady_완료보고서.pdf
```

`pages.json` 은 장별 목차 쪽 번호(`{"1":"1","2":"4",…}`)다. 처음에는 없이 만들고, 미리보기에서 각 장이 시작하는 쪽을 확인해 채운 뒤 다시 만든다.

## 알아 둘 점

- 목차 점선은 오른쪽 정렬 탭(점 채움)으로 넣었다. HWP 탭 정의의 위치 값은 실제 거리의 2배로 저장되므로 `tocTab.pos` 는 원하는 위치 × 2 다.
- 줄 배치 정보(lineseg)를 지우고 저장하므로 한글이 열 때 줄과 쪽을 다시 계산한다. 그래서 한글에서의 쪽 나눔은 미리보기와 조금 다를 수 있다.
- 문서 정보(제목 · 작성자)는 새로 쓰고, 견본의 미리보기 이미지(PrvImage/PrvText)와 사진은 남기지 않는다.
