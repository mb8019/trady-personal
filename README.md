# Trady — 지역 기반 중고거래 플랫폼

같은 동네 사람들끼리 중고 물품을 사고팔고, 커뮤니티에서 정보를 나누는 웹 서비스입니다.
상품 등록·검색부터 채팅으로 거래하고, 판매완료 처리 후 후기를 남기는 **거래 흐름 전체**와
커뮤니티, 고객센터, 관리자(신고·제재) 기능까지 갖추고 있습니다.

<!-- TODO: 팀 인원, 실제 개발 기간, 시연 영상 링크를 채워 주세요 -->
| 항목 | 내용 |
|---|---|
| 형태 | 팀 프로젝트 |
| 기간 | 2026.07 |
| 담당 | 메인 페이지, 마이페이지, 거래(상품) 페이지, 공통 레이아웃(header·footer·sidebar), 카테고리 |
| 배포 | AWS EC2 + GitHub Actions 자동 배포 |
| 시연 | (시연 영상 추가 예정) |

## 목차
- [기술 스택](#기술-스택)
- [주요 기능](#주요-기능)
- [담당 기능 상세](#담당-기능-상세)
- [시스템 구성](#시스템-구성)
- [ERD](#erd)
- [배포 자동화 (CI/CD)](#배포-자동화-cicd)
- [트러블슈팅](#트러블슈팅)
- [프로젝트 구조](#프로젝트-구조)
- [로컬 실행 방법](#로컬-실행-방법)

## 기술 스택

| 구분 | 기술 |
|---|---|
| Backend | Java 17, Spring Boot 3.4, Spring Security (BCrypt), MyBatis 3, Bean Validation |
| Frontend | Thymeleaf (Layout Dialect), JavaScript, jQuery, HTML/CSS |
| Database | Oracle (배포 환경: Oracle Database Free 23ai on Docker) |
| Infra / CI·CD | AWS EC2 (Ubuntu 24.04), GitHub Actions, Docker |
| 외부 API | Daum 우편번호 서비스 (주소 검색) |

## 주요 기능

| 영역 | 기능 |
|---|---|
| 회원 | 회원가입, 로그인(Spring Security), 회원정보 수정, 프로필 사진 |
| 중고거래 | 상품 등록·수정·삭제, 카테고리/지역/가격/검색어 필터와 정렬, 찜, 판매자 페이지, 판매 상태 변경, 판매완료 시 거래 내역 기록 |
| 채팅 | 상품별 1:1 채팅, 안 읽은 메시지 배지 |
| 후기·알림 | 거래 후기 작성·조회, 알림 |
| 커뮤니티 | 자유/정보/질문/후기 게시판, 댓글, 좋아요, 북마크 |
| 고객센터 | 공지사항, FAQ, 1:1 문의 |
| 관리자 | 회원 관리·제재(정지 기간 만료 시 스케줄러로 자동 해제), 신고·이의신청 처리, 게시글/상품/카테고리/금칙어 관리, 공지·FAQ·문의 답변 |

## 담당 기능 상세

### 1. 메인 페이지 (`/`)
- **실시간 인기 상품**: 상품 목록 API(`GET /api/items`)를 받아 조회수와 찜 수를 합산해 상위 5개를 카드로 표시
- **커뮤니티 인기글**: 게시글 API(`GET /api/boards`)로 자유게시판 글을 받아 조회수 상위 4개를 노출
- 카테고리(대분류)별 아이콘 매핑, 등록 시간을 "n분 전" 형태로 표시

### 2. 마이페이지 (`/mypage.html`)
사이드바 메뉴로 6개 화면을 전환하는 단일 페이지 구성입니다.

| 메뉴 | 내용 | 사용 API |
|---|---|---|
| 프로필 | 회원 정보 요약, AI 추천(판매 · 구매 건수, 판매 중인 물건의 평균 대비 가격) | `GET /api/member/account`, `GET /api/mypage/ai` |
| 판매 상품 | 내가 등록한 상품 목록, 삭제 | `GET /api/items/mine`, `DELETE /api/items/{itemNum}` |
| 거래 내역 | 완료된 거래를 전체/구매/판매 탭으로 구분 | `GET /api/trades/mine` |
| 찜한 상품 | 찜한 상품 목록 | `GET /api/items/wish` |
| 거래 후기 | 내가 받은 후기 | `GET /api/reviews/received` |
| 계정 설정 | 닉네임·이메일·전화번호·주소(Daum 우편번호) 수정, 비밀번호 변경(선택), 프로필 사진 | `POST /api/member/update` |

### 3. 거래(상품) 페이지
- **상품 목록** (`/item-list.html`): 대분류/소분류 카테고리, 지역, 가격 범위, 검색어, 정렬 조건을 조합해 조회 (`GET /api/items`)
- **상품 상세** (`/item-detail.html`): 상품 정보와 판매자 정보, 찜 토글 (`POST /api/items/{itemNum}/wish`)
- **AI 추천** (`GET /api/items/{itemNum}/ai`): 외부 AI API 없이 거래 데이터로 계산하는 규칙형 추천
  - 구매자에게 판매자 신뢰도 안내: 가입 30일 이내면 '새로운 유저, 사기 주의', 거래 완료가 없는데 평균보다 싸게 올렸으면 '사기 주의', 거래 완료가 없으면 '직거래로 확인' 안내, 거래 완료 3건 이상이면 '판매 경험이 많은 유저'
  - 판매자 · 구매자 모두에게 평균가 대비 가격: 같은 대분류에서 제목 키워드가 겹치는 상품(없으면 같은 소분류)의 평균가와 비교해 ±15% 기준으로 비싼 · 싼 · 비슷한 가격
- **판매완료 처리** (`POST /api/items/{itemNum}/complete-sale`): 본인 상품인지 검증한 뒤, 해당 상품으로 채팅한 구매자가 있으면 구매자로 자동 확정하고 거래 내역(`TRADE`)에 기록
- **상품 등록·수정·삭제·상태 변경** (`POST`, `PUT`, `DELETE /api/items/{itemNum}`, `PATCH /api/items/{itemNum}/status`)
- **판매자 페이지, 찜 목록** (`/seller.html`, `/wish-list.html`)

### 4. 공통 레이아웃 (header · footer · sidebar)
- Thymeleaf Layout Dialect로 공통 레이아웃(`layouts/layout_basic.html`)과 fragment(`fragments/header.html`, `footer.html`)를 분리해 전 페이지에서 재사용
- **header**: 카테고리 메뉴, 상품 검색, 로그인 상태별 사용자 메뉴, 알림·안 읽은 채팅 배지 (일정 주기로 자동 갱신)
- **sidebar**: 페이지 내 메뉴 이동용 사이드 내비게이션

### 5. 카테고리
- `CATEGORIES.PARENT_NUM` 자기참조로 **대분류 → 소분류 2단계 계층** 구성
- 관리자 화면에서 카테고리 등록·수정·삭제 (`/admin/category/write`, `/update`, `/delete`)
- 상품 목록 필터, 메인·header 카테고리 메뉴에서 공통으로 사용 (`GET /api/categories`)

## 시스템 구성

```mermaid
flowchart LR
    user["사용자 브라우저"] -->|"HTTP :8081"| app
    subgraph ec2["AWS EC2 (Ubuntu 24.04, t3.small)"]
        app["Spring Boot 앱<br/>Thymeleaf 화면 + REST API"] -->|"JDBC 127.0.0.1:1521"| db[("Oracle Database Free<br/>Docker 컨테이너")]
    end
    dev["개발자"] -->|"git push (main)"| gh["GitHub"]
    gh --> ga["GitHub Actions<br/>빌드 → jar 업로드 → 재시작 → 헬스체크"]
    ga -->|"SSH / SCP"| ec2
```

- 화면은 Thymeleaf로 렌더링하고, 데이터는 JavaScript가 REST API(`/api/**`)로 받아 그립니다.
- DB 포트(1521)는 서버 내부(127.0.0.1)에만 열려 있어 외부에서 직접 접속할 수 없습니다.

## ERD

테이블 22개, 외래키 31개입니다. 아래는 테이블 간 관계(PK/FK 컬럼만)이고,
도메인별 전체 컬럼은 **[docs/ERD.md](docs/ERD.md)** 에 정리했습니다.

```mermaid
erDiagram
    SANCTIONS ||--o{ APPEALS : "SANC_NUM"
    USERS ||--o{ APPEALS : "USER_NUM"
    USERS ||--o{ BOARDS : "USER_NUM"
    USERS ||--o{ BOARD_BOOKMARKS : "USER_NUM"
    BOARDS ||--o{ BOARD_BOOKMARKS : "BOARD_NUM"
    BOARDS ||--o{ BOARD_LIKES : "BOARD_NUM"
    USERS ||--o{ BOARD_LIKES : "USER_NUM"
    BOARDS ||--o{ BOARD_REPLIES : "BOARD_NUM"
    USERS ||--o{ BOARD_REPLIES : "USER_NUM"
    CATEGORIES |o--o{ CATEGORIES : "PARENT_NUM"
    CHAT_ROOMS ||--o{ CHAT_MESSAGES : "ROOM_NUM"
    USERS ||--o{ CHAT_MESSAGES : "SENDER_NUM"
    ITEMS ||--o{ CHAT_ROOMS : "ITEM_NUM"
    USERS ||--o{ CHAT_ROOMS : "SELLER_NUM"
    USERS ||--o{ CHAT_ROOMS : "BUYER_NUM"
    USERS ||--o{ INQUIRIES : "USER_NUM"
    USERS ||--o{ ITEMS : "SELLER_NUM"
    USERS |o--o{ ITEMS : "BUYER_NUM"
    CATEGORIES ||--o{ ITEMS : "CATE_NUM"
    ITEMS ||--o{ ITEM_IMAGE : "ITEM_NUM"
    USERS ||--o{ NOTIFICATIONS : "USER_NUM"
    USERS ||--o{ REPORTS : "USER_NUM"
    ITEMS ||--o{ REVIEWS : "ITEM_NUM"
    USERS ||--o{ REVIEWS : "BUYER_NUM"
    USERS ||--o{ REVIEWS : "TARGET_NUM"
    USERS ||--o{ SANCTIONS : "USER_NUM"
    ITEMS ||--o| TRADE : "ITEM_NUM"
    USERS ||--o{ TRADE : "SELLER_NUM"
    USERS ||--o{ TRADE : "BUYER_NUM"
    USERS ||--o{ WISHLISTS : "USER_NUM"
    ITEMS ||--o{ WISHLISTS : "ITEM_NUM"
    USERS {
        NUMBER USER_NUM PK
    }
    CATEGORIES {
        NUMBER CATE_NUM PK
        NUMBER PARENT_NUM FK
    }
    ITEMS {
        NUMBER ITEM_NUM PK
        NUMBER SELLER_NUM FK
        NUMBER CATE_NUM FK
        NUMBER BUYER_NUM FK
    }
    ITEM_IMAGE {
        NUMBER IMAGE_NUM PK
        NUMBER ITEM_NUM FK
    }
    WISHLISTS {
        NUMBER WISH_NUM PK
        NUMBER USER_NUM FK
        NUMBER ITEM_NUM FK
    }
    TRADE {
        NUMBER ITEM_NUM PK, FK
        NUMBER SELLER_NUM FK
        NUMBER BUYER_NUM FK
    }
    REVIEWS {
        NUMBER REVIEW_NUM PK
        NUMBER ITEM_NUM FK
        NUMBER BUYER_NUM FK
        NUMBER TARGET_NUM FK
    }
    CHAT_ROOMS {
        NUMBER ROOM_NUM PK
        NUMBER ITEM_NUM FK
        NUMBER SELLER_NUM FK
        NUMBER BUYER_NUM FK
    }
    CHAT_MESSAGES {
        NUMBER MSG_NUM PK
        NUMBER ROOM_NUM FK
        NUMBER SENDER_NUM FK
    }
    NOTIFICATIONS {
        NUMBER NOTI_NUM PK
        NUMBER USER_NUM FK
    }
    REGIONS {
        NUMBER REGION_ID PK
    }
    BOARDS {
        NUMBER BOARD_NUM PK
        NUMBER USER_NUM FK
    }
    BOARD_REPLIES {
        NUMBER REPLY_NUM PK
        NUMBER BOARD_NUM FK
        NUMBER USER_NUM FK
    }
    BOARD_LIKES {
        NUMBER BOARD_NUM PK, FK
        NUMBER USER_NUM PK, FK
    }
    BOARD_BOOKMARKS {
        NUMBER USER_NUM PK, FK
        NUMBER BOARD_NUM PK, FK
    }
    NOTICE {
        NUMBER NOTICE_NUM PK
    }
    FAQ {
        NUMBER FAQ_ID PK
    }
    INQUIRIES {
        NUMBER INQ_NUM PK
        NUMBER USER_NUM FK
    }
    REPORTS {
        NUMBER REPORT_NUM PK
        NUMBER USER_NUM FK
    }
    SANCTIONS {
        NUMBER SANC_NUM PK
        NUMBER USER_NUM FK
    }
    APPEALS {
        NUMBER APPEAL_NUM PK
        NUMBER SANC_NUM FK
        NUMBER USER_NUM FK
    }
    BANNED_WORDS {
        NUMBER WORD_NUM PK
    }
```

## 배포 자동화 (CI/CD)

`.github/workflows/`에 두 개의 GitHub Actions 워크플로가 있습니다.

**Deploy to Ubuntu Server** (`deploy.yml`): main에 push하거나 Actions 탭에서 수동 실행
1. 필수 secret 확인 (없으면 첫 단계에서 안내 메시지와 함께 중단)
2. Gradle 빌드 → 실행 jar만 서버로 업로드
3. DB 접속 정보를 서버의 환경변수 파일(권한 600)로 전달
4. 기존 프로세스가 완전히 종료될 때까지 기다린 뒤 재시작
5. 서버에서 `localhost:8081`을 최대 90초 헬스체크, 실패하면 로그 마지막 80줄을 출력하고 실패 처리

**Setup Oracle DB on Server** (`setup-db.yml`): 처음 한 번 수동 실행
- 디스크 확장 확인, 스왑 추가, Docker 설치
- Oracle Database Free 컨테이너 실행 (127.0.0.1 바인딩, 재부팅 시 자동 시작, 한국 시간대)
- 2GB 서버에 맞게 메모리 축소, 백업 데이터 복원
- 다시 실행해도 이미 끝난 단계는 건너뜀

## 트러블슈팅

### 1. 배포는 "성공"인데 실제로는 서버가 떠 있지 않음
- **문제**: 기존 배포 워크플로는 `nohup`으로 앱을 띄우자마자 끝나는 구조라, 앱이 시작 도중 실패해도 GitHub Actions에는 성공으로 표시될 수 있었음
- **원인**: 기존 프로세스를 종료하자마자 새 프로세스를 띄워 포트(8081)가 겹칠 수 있었고, 실제로 떴는지 확인하는 단계가 없었음
- **해결**: 기존 프로세스가 완전히 종료될 때까지 대기한 뒤 재시작하고, 재시작 후 최대 90초 헬스체크를 추가. 실패하면 서버 로그 마지막 80줄을 Actions 로그에 출력
- **결과**: 배포 결과가 실제 서버 상태와 일치하고, 실패 원인을 Actions 화면에서 바로 확인 가능

### 2. 배포 서버에서 외부 DB 접속 불가
- **문제**: 새 EC2 서버에서 기존 팀 DB(외부 Oracle 서버)로 접속하면 `No route to host`
- **원인**: 기존 DB 서버가 외부 네트워크에서 접근할 수 없는 환경
- **해결**: EC2 서버에 Docker로 Oracle Database Free를 띄우고 백업 데이터를 복원. DB 포트는 127.0.0.1에만 바인딩해 외부 노출 차단
- **결과**: 별도 클라우드 DB 가입 없이 서버 한 대에서 앱과 DB를 운영

### 3. 2GB 메모리 서버에서 Oracle과 앱을 함께 실행
- **문제**: Oracle 기본 설정(SGA 1.5GB)으로는 t3.small(2GB)에서 앱과 함께 돌리기에 메모리가 부족
- **원인 파악**: 같은 Docker 이미지로 로컬에서 측정해 보니 Oracle 약 1.2GB, 앱 약 320MB 사용
- **해결**: SGA 1.5GB → 512MB, PGA 128MB로 축소하고 스왑 2GB 추가 (Oracle 사용량 약 880MB로 감소)
- **결과**: 로컬 검증에서 축소된 설정으로 데이터 복원 오류 0건, API 반복 요청 120회 모두 정상 응답

### 4. DB 백업 복원 시 게시글·상품 본문 누락
- **문제**: 팀 DB 백업 파일을 새 DB에 넣자 `NOT NULL` 제약 5개가 실패
- **원인**: SQL Developer의 INSERT 형식 내보내기는 CLOB 컬럼(본문, 설명 등)을 아예 제외함
- **해결**: 원인을 확인한 뒤 누락된 본문을 안내 문구로 채우고 제약을 적용. 원본 스키마 이름과 테이블스페이스 옵션을 제거해 어느 Oracle 계정에서나 실행되는 복원 스크립트로 정리 (`db/schema.sql`)
- **결과**: 테이블 22개, 제약조건 전체, 데이터 436행을 오류 없이 복원

### 5. 작성 시간이 9시간 늦게 저장됨
- **문제**: DB 컨테이너가 UTC 기준이라 `SYSDATE` 기본값을 쓰는 작성일이 한국 시간보다 9시간 늦게 저장됨
- **해결**: DB 컨테이너에 `TZ=Asia/Seoul`을 지정해 `SYSDATE`가 한국 시간을 반환하도록 수정

## 프로젝트 구조

```
trady/src/main
├── java/kr/spring
│   ├── main, member, item, trade, category, review   # 메인·회원·거래·카테고리·후기
│   ├── chat, notification                            # 채팅·알림
│   ├── board, bannedword, report                     # 커뮤니티·금칙어·신고
│   ├── customer, notice, faq                         # 고객센터
│   ├── admin*                                        # 관리자 기능
│   └── config, util                                  # 보안 설정, 공통 유틸
└── resources
    ├── mapper/*.xml                                  # MyBatis SQL
    ├── templates/layouts, fragments, thviews         # Thymeleaf 화면
    └── static/assets/{css,js}                        # 정적 리소스
```

도메인별 패키지 안에 `controller` / `service` / `dao` / `vo` 계층으로 나누어 구성했습니다.

## 로컬 실행 방법

1. **Java 17**과 **Oracle DB**를 준비합니다. Docker를 쓰면 아래 한 줄로 띄울 수 있습니다.
   ```bash
   docker run -d --name oracle -p 1521:1521 -e ORACLE_PASSWORD=<관리자 비밀번호> \
     -e APP_USER=TRADY -e APP_USER_PASSWORD=<비밀번호> gvenzl/oracle-free:23-slim
   ```
2. `db/schema.sql`을 `TRADY` 계정으로 실행해 테이블을 만듭니다.
3. DB 접속 정보를 환경변수로 지정하고 실행합니다.
   ```bash
   export SPRING_DATASOURCE_URL=jdbc:oracle:thin:@//localhost:1521/FREEPDB1
   export SPRING_DATASOURCE_USERNAME=TRADY
   export SPRING_DATASOURCE_PASSWORD=<비밀번호>
   cd trady && ./gradlew bootRun
   ```
4. 브라우저에서 http://localhost:8081 에 접속합니다.

<!--
## 화면
스크린샷이나 GIF를 docs/images/ 에 넣고 아래처럼 추가하세요.
| 메인 | 상품 목록 | 마이페이지 |
|---|---|---|
| ![메인](docs/images/main.png) | ![상품 목록](docs/images/item-list.png) | ![마이페이지](docs/images/mypage.png) |
-->
