# Trady ERD

`db/schema.sql` 기준 테이블 22개, 외래키 31개입니다. 도메인별로 나눠 전체 컬럼을 표시했습니다.
(`PK` 기본키, `FK` 외래키, `UK` 유니크 / 커뮤니티·관리 다이어그램의 `USERS`는 주요 컬럼만 표시)

← [README로 돌아가기](../README.md)

## 1. 회원 · 거래

```mermaid
erDiagram
    CATEGORIES |o--o{ CATEGORIES : "PARENT_NUM"
    CHAT_ROOMS ||--o{ CHAT_MESSAGES : "ROOM_NUM"
    USERS ||--o{ CHAT_MESSAGES : "SENDER_NUM"
    ITEMS ||--o{ CHAT_ROOMS : "ITEM_NUM"
    USERS ||--o{ CHAT_ROOMS : "SELLER_NUM"
    USERS ||--o{ CHAT_ROOMS : "BUYER_NUM"
    USERS ||--o{ ITEMS : "SELLER_NUM"
    USERS |o--o{ ITEMS : "BUYER_NUM"
    CATEGORIES ||--o{ ITEMS : "CATE_NUM"
    ITEMS ||--o{ ITEM_IMAGE : "ITEM_NUM"
    USERS ||--o{ NOTIFICATIONS : "USER_NUM"
    ITEMS ||--o{ REVIEWS : "ITEM_NUM"
    USERS ||--o{ REVIEWS : "BUYER_NUM"
    USERS ||--o{ REVIEWS : "TARGET_NUM"
    ITEMS ||--o| TRADE : "ITEM_NUM"
    USERS ||--o{ TRADE : "SELLER_NUM"
    USERS ||--o{ TRADE : "BUYER_NUM"
    USERS ||--o{ WISHLISTS : "USER_NUM"
    ITEMS ||--o{ WISHLISTS : "ITEM_NUM"
    USERS {
        NUMBER USER_NUM PK
        VARCHAR2 USER_ID UK
        VARCHAR2 PASSWORD
        VARCHAR2 USER_NAME
        VARCHAR2 PHONE UK
        VARCHAR2 ROLE
        VARCHAR2 ADDRESS_1
        VARCHAR2 ADDRESS_2
        NUMBER STATUS
        DATE CREATED_AT
        NUMBER POINT
        VARCHAR2 EMAIL UK
        VARCHAR2 NICKNAME UK
        VARCHAR2 REGION
        DATE LAST_LOGIN
        CLOB PHOTO
        CHAR NOTI_CHAT
        CHAR NOTI_DEAL
        CHAR NOTI_MKT
    }
    CATEGORIES {
        NUMBER CATE_NUM PK
        VARCHAR2 NAME
        NUMBER PARENT_NUM FK
        NUMBER SORT_ORDER
    }
    ITEMS {
        NUMBER ITEM_NUM PK
        NUMBER SELLER_NUM FK
        NUMBER CATE_NUM FK
        VARCHAR2 TITLE
        CLOB CONTENT
        NUMBER PRICE
        NUMBER BUYER_NUM FK
        NUMBER VIEW_COUNT
        NUMBER WISH_COUNT
        NUMBER STATUS
        VARCHAR2 REGION
        DATE CREATED_AT
        DATE COMPLE_AT
        NUMBER IS_DELETED
        CLOB THUMBNAIL
    }
    ITEM_IMAGE {
        NUMBER IMAGE_NUM PK
        NUMBER ITEM_NUM FK
        NUMBER SORT_ORDER
        CHAR IS_THUMB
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
        NUMBER STATUS
    }
    REVIEWS {
        NUMBER REVIEW_NUM PK
        NUMBER ITEM_NUM FK
        NUMBER BUYER_NUM FK
        NUMBER TARGET_NUM FK
        NUMBER SCORE
        VARCHAR2 CONTENT
        DATE CREATED_AT
        NUMBER IS_DELETED
    }
    CHAT_ROOMS {
        NUMBER ROOM_NUM PK
        NUMBER ITEM_NUM FK
        NUMBER SELLER_NUM FK
        NUMBER BUYER_NUM FK
        VARCHAR2 LAST_MESSAGE
        DATE UPDATED_AT
        NUMBER IS_DELETED
    }
    CHAT_MESSAGES {
        NUMBER MSG_NUM PK
        NUMBER ROOM_NUM FK
        NUMBER SENDER_NUM FK
        VARCHAR2 CONTENT
        CHAR IS_READ
        DATE CREATED_AT
    }
    NOTIFICATIONS {
        NUMBER NOTI_NUM PK
        NUMBER USER_NUM FK
        VARCHAR2 TITLE
        VARCHAR2 CONTENT
        DATE CREATED_AT
    }
    REGIONS {
        NUMBER REGION_ID PK
        VARCHAR2 NAME
        NUMBER REGION_LEVEL
    }
```

| 테이블 | 설명 |
|---|---|
| `USERS` | 회원 (아이디, 비밀번호(BCrypt), 연락처, 주소, 지역, 권한, 상태, 알림 수신 설정 등) |
| `CATEGORIES` | 상품 카테고리. `PARENT_NUM` 자기참조로 대분류 → 소분류 계층 구성 |
| `ITEMS` | 판매 상품. 판매자·구매자(`USERS`), 카테고리 참조 |
| `ITEM_IMAGE` | 상품 이미지 |
| `WISHLISTS` | 찜 (회원 ↔ 상품) |
| `TRADE` | 완료된 거래 내역. 상품당 1건 (`ITEM_NUM`이 PK이자 FK) |
| `REVIEWS` | 거래 후기 (작성한 구매자, 후기를 받은 회원, 상품) |
| `CHAT_ROOMS` | 상품별 1:1 채팅방 (판매자, 구매자) |
| `CHAT_MESSAGES` | 채팅 메시지 |
| `NOTIFICATIONS` | 회원 알림 |
| `REGIONS` | 지역 정보 |

## 2. 커뮤니티

```mermaid
erDiagram
    USERS ||--o{ BOARDS : "USER_NUM"
    USERS ||--o{ BOARD_BOOKMARKS : "USER_NUM"
    BOARDS ||--o{ BOARD_BOOKMARKS : "BOARD_NUM"
    BOARDS ||--o{ BOARD_LIKES : "BOARD_NUM"
    USERS ||--o{ BOARD_LIKES : "USER_NUM"
    BOARDS ||--o{ BOARD_REPLIES : "BOARD_NUM"
    USERS ||--o{ BOARD_REPLIES : "USER_NUM"
    USERS {
        NUMBER USER_NUM PK
        VARCHAR2 USER_ID UK
        VARCHAR2 NICKNAME UK
    }
    BOARDS {
        NUMBER BOARD_NUM PK
        NUMBER USER_NUM FK
        VARCHAR2 TYPE
        VARCHAR2 TITLE
        VARCHAR2 PHOTO
        CLOB CONTENT
        NUMBER VIEW_COUNT
        DATE CREATED_AT
        NUMBER IS_DELETED
        VARCHAR2 CATEGORY
        VARCHAR2 REGION
    }
    BOARD_REPLIES {
        NUMBER REPLY_NUM PK
        NUMBER BOARD_NUM FK
        NUMBER USER_NUM FK
        VARCHAR2 CONTENT
        DATE CREATED_AT
        NUMBER IS_DELETED
        NUMBER PARENT_REPLY_NUM
    }
    BOARD_LIKES {
        NUMBER BOARD_NUM PK, FK
        NUMBER USER_NUM PK, FK
        DATE CREATED_AT
    }
    BOARD_BOOKMARKS {
        NUMBER USER_NUM PK, FK
        NUMBER BOARD_NUM PK, FK
        TIMESTAMP CREATED_AT
    }
```

| 테이블 | 설명 |
|---|---|
| `BOARDS` | 게시글 (자유/정보/질문/후기 게시판 구분) |
| `BOARD_REPLIES` | 댓글 |
| `BOARD_LIKES` | 좋아요 |
| `BOARD_BOOKMARKS` | 북마크 |

## 3. 고객센터 · 관리

```mermaid
erDiagram
    SANCTIONS ||--o{ APPEALS : "SANC_NUM"
    USERS ||--o{ APPEALS : "USER_NUM"
    USERS ||--o{ INQUIRIES : "USER_NUM"
    USERS ||--o{ REPORTS : "USER_NUM"
    USERS ||--o{ SANCTIONS : "USER_NUM"
    USERS {
        NUMBER USER_NUM PK
        VARCHAR2 USER_ID UK
        VARCHAR2 NICKNAME UK
    }
    NOTICE {
        NUMBER NOTICE_NUM PK
        NUMBER MEM_NUM
        VARCHAR2 TITLE
        CLOB CONTENT
        NUMBER IMPORTANT
        NUMBER HIT
        DATE REG_DATE
        DATE MODIFY_DATE
    }
    FAQ {
        NUMBER FAQ_ID PK
        VARCHAR2 QUESTION
        CLOB ANSWER
    }
    INQUIRIES {
        NUMBER INQ_NUM PK
        NUMBER USER_NUM FK
        VARCHAR2 TITLE
        CLOB CONTENT
        NUMBER STATUS
        CLOB REPLY_CONTENT
        DATE CREATED_AT
        DATE REPLY_AT
    }
    REPORTS {
        NUMBER REPORT_NUM PK
        VARCHAR2 TARGET_TYPE
        NUMBER TARGET_NUM
        NUMBER USER_NUM FK
        VARCHAR2 REASON_CODE
        VARCHAR2 DETAIL
        VARCHAR2 STATUS
        DATE CREATED_AT
        VARCHAR2 IMAGE
        VARCHAR2 PROCESS_MEMO
    }
    SANCTIONS {
        NUMBER SANC_NUM PK
        NUMBER USER_NUM FK
        VARCHAR2 REASON
        NUMBER PERIOD
        DATE START_DATE
        DATE END_DATE
        DATE CREATED_AT
        VARCHAR2 ACTION_TYPE
        NUMBER ADMIN_NUM
        NUMBER REPORT_NUM
    }
    APPEALS {
        NUMBER APPEAL_NUM PK
        NUMBER SANC_NUM FK
        NUMBER USER_NUM FK
        VARCHAR2 CONTENT
        VARCHAR2 STATUS
        VARCHAR2 REPLY
        DATE CREATED_AT
        DATE UPDATED_AT
        VARCHAR2 TITLE
    }
    BANNED_WORDS {
        NUMBER WORD_NUM PK
        VARCHAR2 BANNED_TEXT UK
    }
```

| 테이블 | 설명 |
|---|---|
| `NOTICE` | 공지사항 |
| `FAQ` | 자주 묻는 질문 |
| `INQUIRIES` | 1:1 문의와 답변 |
| `REPORTS` | 신고 |
| `SANCTIONS` | 회원 제재 (정지 기간 등) |
| `APPEALS` | 제재 이의신청 |
| `BANNED_WORDS` | 금칙어 |
