--------------------------------------------------------
--  Trady DB 스키마 (테이블/시퀀스/인덱스/제약조건, 데이터 제외)
--  원본: SQL Developer 내보내기 cteam03.sql (2026-07-28)
--  - 스키마 접두어("CTEAM03".)와 저장소 옵션(TABLESPACE/STORAGE 등)을 제거해
--    어느 Oracle 계정에서나 실행 가능
--  - Oracle Database Free 23ai에서 오류 없이 실행되는 것 확인
--------------------------------------------------------
--------------------------------------------------------
--  파일이 생성됨 - 화요일-7월-28-2026   
--------------------------------------------------------
--------------------------------------------------------
--  DDL for Sequence APPEALS_SEQ
--------------------------------------------------------

   CREATE SEQUENCE  "APPEALS_SEQ"  MINVALUE 1 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 NOCACHE  NOORDER  NOCYCLE  NOKEEP  NOSCALE  GLOBAL ;
--------------------------------------------------------
--  DDL for Sequence BANNED_WORDS_SEQ
--------------------------------------------------------

   CREATE SEQUENCE  "BANNED_WORDS_SEQ"  MINVALUE 1 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 4 NOCACHE  NOORDER  NOCYCLE  NOKEEP  NOSCALE  GLOBAL ;
--------------------------------------------------------
--  DDL for Sequence BOARDS_SEQ
--------------------------------------------------------

   CREATE SEQUENCE  "BOARDS_SEQ"  MINVALUE 1 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 32 NOCACHE  NOORDER  NOCYCLE  NOKEEP  NOSCALE  GLOBAL ;
--------------------------------------------------------
--  DDL for Sequence BOARD_REPLIES_SEQ
--------------------------------------------------------

   CREATE SEQUENCE  "BOARD_REPLIES_SEQ"  MINVALUE 1 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 26 NOCACHE  NOORDER  NOCYCLE  NOKEEP  NOSCALE  GLOBAL ;
--------------------------------------------------------
--  DDL for Sequence CATEGORIES_SEQ
--------------------------------------------------------

   CREATE SEQUENCE  "CATEGORIES_SEQ"  MINVALUE 1 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 51 NOCACHE  NOORDER  NOCYCLE  NOKEEP  NOSCALE  GLOBAL ;
--------------------------------------------------------
--  DDL for Sequence CHAT_MESSAGES_SEQ
--------------------------------------------------------

   CREATE SEQUENCE  "CHAT_MESSAGES_SEQ"  MINVALUE 1 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 NOCACHE  NOORDER  NOCYCLE  NOKEEP  NOSCALE  GLOBAL ;
--------------------------------------------------------
--  DDL for Sequence CHAT_ROOMS_SEQ
--------------------------------------------------------

   CREATE SEQUENCE  "CHAT_ROOMS_SEQ"  MINVALUE 1 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 NOCACHE  NOORDER  NOCYCLE  NOKEEP  NOSCALE  GLOBAL ;
--------------------------------------------------------
--  DDL for Sequence FAQ_SEQ
--------------------------------------------------------

   CREATE SEQUENCE  "FAQ_SEQ"  MINVALUE 1 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 10 NOCACHE  NOORDER  NOCYCLE  NOKEEP  NOSCALE  GLOBAL ;
--------------------------------------------------------
--  DDL for Sequence INQUIRIES_SEQ
--------------------------------------------------------

   CREATE SEQUENCE  "INQUIRIES_SEQ"  MINVALUE 1 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 7 NOCACHE  NOORDER  NOCYCLE  NOKEEP  NOSCALE  GLOBAL ;
--------------------------------------------------------
--  DDL for Sequence ITEMS_SEQ
--------------------------------------------------------

   CREATE SEQUENCE  "ITEMS_SEQ"  MINVALUE 1 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 NOCACHE  NOORDER  NOCYCLE  NOKEEP  NOSCALE  GLOBAL ;
--------------------------------------------------------
--  DDL for Sequence ITEM_IMAGE_SEQ
--------------------------------------------------------

   CREATE SEQUENCE  "ITEM_IMAGE_SEQ"  MINVALUE 1 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 NOCACHE  NOORDER  NOCYCLE  NOKEEP  NOSCALE  GLOBAL ;
--------------------------------------------------------
--  DDL for Sequence NOTICE_SEQ
--------------------------------------------------------

   CREATE SEQUENCE  "NOTICE_SEQ"  MINVALUE 1 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 101 CACHE 20 NOORDER  NOCYCLE  NOKEEP  NOSCALE  GLOBAL ;
--------------------------------------------------------
--  DDL for Sequence NOTIFICATIONS_SEQ
--------------------------------------------------------

   CREATE SEQUENCE  "NOTIFICATIONS_SEQ"  MINVALUE 1 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 34 NOCACHE  NOORDER  NOCYCLE  NOKEEP  NOSCALE  GLOBAL ;
--------------------------------------------------------
--  DDL for Sequence REGIONS_SEQ
--------------------------------------------------------

   CREATE SEQUENCE  "REGIONS_SEQ"  MINVALUE 1 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 NOCACHE  NOORDER  NOCYCLE  NOKEEP  NOSCALE  GLOBAL ;
--------------------------------------------------------
--  DDL for Sequence REPORTS_SEQ
--------------------------------------------------------

   CREATE SEQUENCE  "REPORTS_SEQ"  MINVALUE 1 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 NOCACHE  NOORDER  NOCYCLE  NOKEEP  NOSCALE  GLOBAL ;
--------------------------------------------------------
--  DDL for Sequence REVIEWS_SEQ
--------------------------------------------------------

   CREATE SEQUENCE  "REVIEWS_SEQ"  MINVALUE 1 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 9 NOCACHE  NOORDER  NOCYCLE  NOKEEP  NOSCALE  GLOBAL ;
--------------------------------------------------------
--  DDL for Sequence SANCTIONS_SEQ
--------------------------------------------------------

   CREATE SEQUENCE  "SANCTIONS_SEQ"  MINVALUE 1 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 75 NOCACHE  NOORDER  NOCYCLE  NOKEEP  NOSCALE  GLOBAL ;
--------------------------------------------------------
--  DDL for Sequence SEQ_BOARDS
--------------------------------------------------------

   CREATE SEQUENCE  "SEQ_BOARDS"  MINVALUE 1 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 17 NOCACHE  NOORDER  NOCYCLE  NOKEEP  NOSCALE  GLOBAL ;
--------------------------------------------------------
--  DDL for Sequence SEQ_BOARD_REPLIES
--------------------------------------------------------

   CREATE SEQUENCE  "SEQ_BOARD_REPLIES"  MINVALUE 1 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 8 NOCACHE  NOORDER  NOCYCLE  NOKEEP  NOSCALE  GLOBAL ;
--------------------------------------------------------
--  DDL for Sequence SEQ_CHAT_MESSAGES
--------------------------------------------------------

   CREATE SEQUENCE  "SEQ_CHAT_MESSAGES"  MINVALUE 1 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 33 NOCACHE  NOORDER  NOCYCLE  NOKEEP  NOSCALE  GLOBAL ;
--------------------------------------------------------
--  DDL for Sequence SEQ_CHAT_ROOMS
--------------------------------------------------------

   CREATE SEQUENCE  "SEQ_CHAT_ROOMS"  MINVALUE 1 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 13 NOCACHE  NOORDER  NOCYCLE  NOKEEP  NOSCALE  GLOBAL ;
--------------------------------------------------------
--  DDL for Sequence SEQ_ITEMS
--------------------------------------------------------

   CREATE SEQUENCE  "SEQ_ITEMS"  MINVALUE 1 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 28 NOCACHE  NOORDER  NOCYCLE  NOKEEP  NOSCALE  GLOBAL ;
--------------------------------------------------------
--  DDL for Sequence SEQ_WISHLISTS
--------------------------------------------------------

   CREATE SEQUENCE  "SEQ_WISHLISTS"  MINVALUE 1 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 16 NOCACHE  NOORDER  NOCYCLE  NOKEEP  NOSCALE  GLOBAL ;
--------------------------------------------------------
--  DDL for Sequence USERS_SEQ
--------------------------------------------------------

   CREATE SEQUENCE  "USERS_SEQ"  MINVALUE 1 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 39 NOCACHE  NOORDER  NOCYCLE  NOKEEP  NOSCALE  GLOBAL ;
--------------------------------------------------------
--  DDL for Sequence WISHLISTS_SEQ
--------------------------------------------------------

   CREATE SEQUENCE  "WISHLISTS_SEQ"  MINVALUE 1 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 3 NOCACHE  NOORDER  NOCYCLE  NOKEEP  NOSCALE  GLOBAL ;
--------------------------------------------------------
--  DDL for Table APPEALS
--------------------------------------------------------

  CREATE TABLE "APPEALS" 
   (	"APPEAL_NUM" NUMBER, 
	"SANC_NUM" NUMBER, 
	"USER_NUM" NUMBER, 
	"CONTENT" VARCHAR2(1000 BYTE), 
	"STATUS" VARCHAR2(20 BYTE) DEFAULT '0', 
	"REPLY" VARCHAR2(1000 BYTE), 
	"CREATED_AT" DATE DEFAULT SYSDATE, 
	"UPDATED_AT" DATE, 
	"TITLE" VARCHAR2(100 BYTE)
   ) ;
--------------------------------------------------------
--  DDL for Table BANNED_WORDS
--------------------------------------------------------

  CREATE TABLE "BANNED_WORDS" 
   (	"WORD_NUM" NUMBER, 
	"BANNED_TEXT" VARCHAR2(100 BYTE)
   ) ;
--------------------------------------------------------
--  DDL for Table BOARDS
--------------------------------------------------------

  CREATE TABLE "BOARDS" 
   (	"BOARD_NUM" NUMBER, 
	"USER_NUM" NUMBER, 
	"TYPE" VARCHAR2(20 BYTE), 
	"TITLE" VARCHAR2(100 BYTE), 
	"PHOTO" VARCHAR2(500 BYTE), 
	"CONTENT" CLOB, 
	"VIEW_COUNT" NUMBER DEFAULT 0, 
	"CREATED_AT" DATE DEFAULT SYSDATE, 
	"IS_DELETED" NUMBER DEFAULT 0, 
	"CATEGORY" VARCHAR2(20 BYTE) DEFAULT 'FREE', 
	"REGION" VARCHAR2(50 BYTE)
   ) ;
--------------------------------------------------------
--  DDL for Table BOARD_BOOKMARKS
--------------------------------------------------------

  CREATE TABLE "BOARD_BOOKMARKS" 
   (	"USER_NUM" NUMBER, 
	"BOARD_NUM" NUMBER, 
	"CREATED_AT" TIMESTAMP (6) DEFAULT SYSTIMESTAMP
   ) ;
--------------------------------------------------------
--  DDL for Table BOARD_LIKES
--------------------------------------------------------

  CREATE TABLE "BOARD_LIKES" 
   (	"BOARD_NUM" NUMBER, 
	"USER_NUM" NUMBER, 
	"CREATED_AT" DATE DEFAULT SYSDATE
   ) ;
--------------------------------------------------------
--  DDL for Table BOARD_REPLIES
--------------------------------------------------------

  CREATE TABLE "BOARD_REPLIES" 
   (	"REPLY_NUM" NUMBER, 
	"BOARD_NUM" NUMBER, 
	"USER_NUM" NUMBER, 
	"CONTENT" VARCHAR2(1000 BYTE), 
	"CREATED_AT" DATE DEFAULT SYSDATE, 
	"IS_DELETED" NUMBER DEFAULT 0, 
	"PARENT_REPLY_NUM" NUMBER
   ) ;
--------------------------------------------------------
--  DDL for Table CATEGORIES
--------------------------------------------------------

  CREATE TABLE "CATEGORIES" 
   (	"CATE_NUM" NUMBER, 
	"NAME" VARCHAR2(50 BYTE), 
	"PARENT_NUM" NUMBER, 
	"SORT_ORDER" NUMBER DEFAULT 0
   ) ;
--------------------------------------------------------
--  DDL for Table CHAT_MESSAGES
--------------------------------------------------------

  CREATE TABLE "CHAT_MESSAGES" 
   (	"MSG_NUM" NUMBER, 
	"ROOM_NUM" NUMBER, 
	"SENDER_NUM" NUMBER, 
	"CONTENT" VARCHAR2(2000 BYTE), 
	"IS_READ" CHAR(1 BYTE) DEFAULT 'N', 
	"CREATED_AT" DATE DEFAULT SYSDATE
   ) ;
--------------------------------------------------------
--  DDL for Table CHAT_ROOMS
--------------------------------------------------------

  CREATE TABLE "CHAT_ROOMS" 
   (	"ROOM_NUM" NUMBER, 
	"ITEM_NUM" NUMBER, 
	"SELLER_NUM" NUMBER, 
	"BUYER_NUM" NUMBER, 
	"LAST_MESSAGE" VARCHAR2(1000 BYTE), 
	"UPDATED_AT" DATE DEFAULT SYSDATE, 
	"IS_DELETED" NUMBER DEFAULT 0
   ) ;
--------------------------------------------------------
--  DDL for Table FAQ
--------------------------------------------------------

  CREATE TABLE "FAQ" 
   (	"FAQ_ID" NUMBER, 
	"QUESTION" VARCHAR2(500 BYTE), 
	"ANSWER" CLOB
   ) ;
--------------------------------------------------------
--  DDL for Table INQUIRIES
--------------------------------------------------------

  CREATE TABLE "INQUIRIES" 
   (	"INQ_NUM" NUMBER, 
	"USER_NUM" NUMBER, 
	"TITLE" VARCHAR2(100 BYTE), 
	"CONTENT" CLOB, 
	"STATUS" NUMBER(1,0) DEFAULT 0, 
	"REPLY_CONTENT" CLOB, 
	"CREATED_AT" DATE DEFAULT SYSDATE, 
	"REPLY_AT" DATE DEFAULT NULL
   ) ;
--------------------------------------------------------
--  DDL for Table ITEMS
--------------------------------------------------------

  CREATE TABLE "ITEMS" 
   (	"ITEM_NUM" NUMBER, 
	"SELLER_NUM" NUMBER, 
	"CATE_NUM" NUMBER, 
	"TITLE" VARCHAR2(100 BYTE), 
	"CONTENT" CLOB, 
	"PRICE" NUMBER, 
	"BUYER_NUM" NUMBER, 
	"VIEW_COUNT" NUMBER DEFAULT 0, 
	"WISH_COUNT" NUMBER DEFAULT 0, 
	"STATUS" NUMBER(1,0) DEFAULT 1, 
	"REGION" VARCHAR2(100 BYTE), 
	"CREATED_AT" DATE DEFAULT SYSDATE, 
	"COMPLE_AT" DATE, 
	"IS_DELETED" NUMBER DEFAULT 0, 
	"THUMBNAIL" CLOB
   ) ;
--------------------------------------------------------
--  DDL for Table ITEM_IMAGE
--------------------------------------------------------

  CREATE TABLE "ITEM_IMAGE" 
   (	"IMAGE_NUM" NUMBER, 
	"ITEM_NUM" NUMBER, 
	"SORT_ORDER" NUMBER(1,0) DEFAULT 1, 
	"IS_THUMB" CHAR(1 BYTE) DEFAULT 'N'
   ) ;
--------------------------------------------------------
--  DDL for Table NOTICE
--------------------------------------------------------

  CREATE TABLE "NOTICE" 
   (	"NOTICE_NUM" NUMBER, 
	"MEM_NUM" NUMBER, 
	"TITLE" VARCHAR2(200 BYTE), 
	"CONTENT" CLOB, 
	"IMPORTANT" NUMBER(1,0) DEFAULT 0, 
	"HIT" NUMBER DEFAULT 0, 
	"REG_DATE" DATE DEFAULT SYSDATE, 
	"MODIFY_DATE" DATE
   ) ;
--------------------------------------------------------
--  DDL for Table NOTIFICATIONS
--------------------------------------------------------

  CREATE TABLE "NOTIFICATIONS" 
   (	"NOTI_NUM" NUMBER, 
	"USER_NUM" NUMBER, 
	"TITLE" VARCHAR2(100 BYTE), 
	"CONTENT" VARCHAR2(500 BYTE), 
	"CREATED_AT" DATE DEFAULT SYSDATE
   ) ;
--------------------------------------------------------
--  DDL for Table REGIONS
--------------------------------------------------------

  CREATE TABLE "REGIONS" 
   (	"REGION_ID" NUMBER, 
	"NAME" VARCHAR2(50 BYTE), 
	"REGION_LEVEL" NUMBER
   ) ;
--------------------------------------------------------
--  DDL for Table REPORTS
--------------------------------------------------------

  CREATE TABLE "REPORTS" 
   (	"REPORT_NUM" NUMBER, 
	"TARGET_TYPE" VARCHAR2(20 BYTE), 
	"TARGET_NUM" NUMBER, 
	"USER_NUM" NUMBER, 
	"REASON_CODE" VARCHAR2(30 BYTE), 
	"DETAIL" VARCHAR2(1000 BYTE), 
	"STATUS" VARCHAR2(20 BYTE) DEFAULT '0', 
	"CREATED_AT" DATE DEFAULT SYSDATE, 
	"IMAGE" VARCHAR2(100 BYTE), 
	"PROCESS_MEMO" VARCHAR2(1000 BYTE)
   ) ;
--------------------------------------------------------
--  DDL for Table REVIEWS
--------------------------------------------------------

  CREATE TABLE "REVIEWS" 
   (	"REVIEW_NUM" NUMBER, 
	"ITEM_NUM" NUMBER, 
	"BUYER_NUM" NUMBER, 
	"TARGET_NUM" NUMBER, 
	"SCORE" NUMBER(1,0), 
	"CONTENT" VARCHAR2(1000 BYTE), 
	"CREATED_AT" DATE DEFAULT SYSDATE, 
	"IS_DELETED" NUMBER DEFAULT 0
   ) ;
--------------------------------------------------------
--  DDL for Table SANCTIONS
--------------------------------------------------------

  CREATE TABLE "SANCTIONS" 
   (	"SANC_NUM" NUMBER, 
	"USER_NUM" NUMBER, 
	"REASON" VARCHAR2(500 BYTE), 
	"PERIOD" NUMBER, 
	"START_DATE" DATE, 
	"END_DATE" DATE, 
	"CREATED_AT" DATE DEFAULT SYSDATE, 
	"ACTION_TYPE" VARCHAR2(20 BYTE), 
	"ADMIN_NUM" NUMBER, 
	"REPORT_NUM" NUMBER
   ) ;
--------------------------------------------------------
--  DDL for Table TRADE
--------------------------------------------------------

  CREATE TABLE "TRADE" 
   (	"ITEM_NUM" NUMBER, 
	"SELLER_NUM" NUMBER, 
	"BUYER_NUM" NUMBER, 
	"STATUS" NUMBER
   ) ;
--------------------------------------------------------
--  DDL for Table USERS
--------------------------------------------------------

  CREATE TABLE "USERS" 
   (	"USER_NUM" NUMBER, 
	"USER_ID" VARCHAR2(30 BYTE), 
	"PASSWORD" VARCHAR2(100 BYTE), 
	"USER_NAME" VARCHAR2(30 BYTE), 
	"PHONE" VARCHAR2(20 BYTE), 
	"ROLE" VARCHAR2(20 BYTE) DEFAULT 'ROLE_USER', 
	"ADDRESS_1" VARCHAR2(200 BYTE), 
	"ADDRESS_2" VARCHAR2(200 BYTE), 
	"STATUS" NUMBER(1,0) DEFAULT 1, 
	"CREATED_AT" DATE DEFAULT SYSDATE, 
	"POINT" NUMBER(2,1) DEFAULT 0, 
	"EMAIL" VARCHAR2(100 BYTE), 
	"NICKNAME" VARCHAR2(100 BYTE), 
	"REGION" VARCHAR2(100 BYTE), 
	"LAST_LOGIN" DATE, 
	"PHOTO" CLOB, 
	"NOTI_CHAT" CHAR(1 BYTE) DEFAULT 'Y', 
	"NOTI_DEAL" CHAR(1 BYTE) DEFAULT 'Y', 
	"NOTI_MKT" CHAR(1 BYTE) DEFAULT 'N'
   ) ;
--------------------------------------------------------
--  DDL for Table WISHLISTS
--------------------------------------------------------

  CREATE TABLE "WISHLISTS" 
   (	"WISH_NUM" NUMBER, 
	"USER_NUM" NUMBER, 
	"ITEM_NUM" NUMBER
   ) ;
--------------------------------------------------------
--  DDL for Index CATEGORIES_PK
--------------------------------------------------------

  CREATE UNIQUE INDEX "CATEGORIES_PK" ON "CATEGORIES" ("CATE_NUM") ;
--------------------------------------------------------
--  DDL for Index CHAT_MESSAGES_PK
--------------------------------------------------------

  CREATE UNIQUE INDEX "CHAT_MESSAGES_PK" ON "CHAT_MESSAGES" ("MSG_NUM") ;
--------------------------------------------------------
--  DDL for Index CHAT_ROOMS_PK
--------------------------------------------------------

  CREATE UNIQUE INDEX "CHAT_ROOMS_PK" ON "CHAT_ROOMS" ("ROOM_NUM") ;
--------------------------------------------------------
--  DDL for Index FAQ_PK
--------------------------------------------------------

  CREATE UNIQUE INDEX "FAQ_PK" ON "FAQ" ("FAQ_ID") ;
--------------------------------------------------------
--  DDL for Index INQUIRIES_PK
--------------------------------------------------------

  CREATE UNIQUE INDEX "INQUIRIES_PK" ON "INQUIRIES" ("INQ_NUM") ;
--------------------------------------------------------
--  DDL for Index ITEMS_PK
--------------------------------------------------------

  CREATE UNIQUE INDEX "ITEMS_PK" ON "ITEMS" ("ITEM_NUM") ;
--------------------------------------------------------
--  DDL for Index ITEM_IMAGE_PK
--------------------------------------------------------

  CREATE UNIQUE INDEX "ITEM_IMAGE_PK" ON "ITEM_IMAGE" ("IMAGE_NUM") ;
--------------------------------------------------------
--  DDL for Index NOTIFICATIONS_PK
--------------------------------------------------------

  CREATE UNIQUE INDEX "NOTIFICATIONS_PK" ON "NOTIFICATIONS" ("NOTI_NUM") ;
--------------------------------------------------------
--  DDL for Index PK_BOARD_BOOKMARKS
--------------------------------------------------------

  CREATE UNIQUE INDEX "PK_BOARD_BOOKMARKS" ON "BOARD_BOOKMARKS" ("USER_NUM", "BOARD_NUM") ;
--------------------------------------------------------
--  DDL for Index PK_BOARD_LIKES
--------------------------------------------------------

  CREATE UNIQUE INDEX "PK_BOARD_LIKES" ON "BOARD_LIKES" ("BOARD_NUM", "USER_NUM") ;
--------------------------------------------------------
--  DDL for Index REGIONS_PK
--------------------------------------------------------

  CREATE UNIQUE INDEX "REGIONS_PK" ON "REGIONS" ("REGION_ID") ;
--------------------------------------------------------
--  DDL for Index REPORTS_PK
--------------------------------------------------------

  CREATE UNIQUE INDEX "REPORTS_PK" ON "REPORTS" ("REPORT_NUM") ;
--------------------------------------------------------
--  DDL for Index REVIEWS_PK
--------------------------------------------------------

  CREATE UNIQUE INDEX "REVIEWS_PK" ON "REVIEWS" ("REVIEW_NUM") ;
--------------------------------------------------------
--  DDL for Index SANCTIONS_PK
--------------------------------------------------------

  CREATE UNIQUE INDEX "SANCTIONS_PK" ON "SANCTIONS" ("SANC_NUM") ;
--------------------------------------------------------
--  DDL for Index TRADE_PK
--------------------------------------------------------

  CREATE UNIQUE INDEX "TRADE_PK" ON "TRADE" ("ITEM_NUM") ;
--------------------------------------------------------
--  DDL for Index USERS_EMAIL_UK
--------------------------------------------------------

  CREATE UNIQUE INDEX "USERS_EMAIL_UK" ON "USERS" ("EMAIL") ;
--------------------------------------------------------
--  DDL for Index USERS_NICKNAME_UK
--------------------------------------------------------

  CREATE UNIQUE INDEX "USERS_NICKNAME_UK" ON "USERS" ("NICKNAME") ;
--------------------------------------------------------
--  DDL for Index USERS_PHONE_UK
--------------------------------------------------------

  CREATE UNIQUE INDEX "USERS_PHONE_UK" ON "USERS" ("PHONE") ;
--------------------------------------------------------
--  DDL for Index USERS_PK
--------------------------------------------------------

  CREATE UNIQUE INDEX "USERS_PK" ON "USERS" ("USER_NUM") ;
--------------------------------------------------------
--  DDL for Index USERS_USER_ID_UK
--------------------------------------------------------

  CREATE UNIQUE INDEX "USERS_USER_ID_UK" ON "USERS" ("USER_ID") ;
--------------------------------------------------------
--  DDL for Index WISHLISTS_PK
--------------------------------------------------------

  CREATE UNIQUE INDEX "WISHLISTS_PK" ON "WISHLISTS" ("WISH_NUM") ;
--------------------------------------------------------
--  DDL for Index APPEALS_PK
--------------------------------------------------------

  CREATE UNIQUE INDEX "APPEALS_PK" ON "APPEALS" ("APPEAL_NUM") ;
--------------------------------------------------------
--  DDL for Index BANNED_WORDS_PK
--------------------------------------------------------

  CREATE UNIQUE INDEX "BANNED_WORDS_PK" ON "BANNED_WORDS" ("WORD_NUM") ;
--------------------------------------------------------
--  DDL for Index BANNED_WORDS_TEXT_UK
--------------------------------------------------------

  CREATE UNIQUE INDEX "BANNED_WORDS_TEXT_UK" ON "BANNED_WORDS" ("BANNED_TEXT") ;
--------------------------------------------------------
--  DDL for Index BOARDS_PK
--------------------------------------------------------

  CREATE UNIQUE INDEX "BOARDS_PK" ON "BOARDS" ("BOARD_NUM") ;
--------------------------------------------------------
--  DDL for Index BOARD_REPLIES_PK
--------------------------------------------------------

  CREATE UNIQUE INDEX "BOARD_REPLIES_PK" ON "BOARD_REPLIES" ("REPLY_NUM") ;
--------------------------------------------------------
--  DDL for Index IDX_BOARD_BOOKMARKS_BOARD
--------------------------------------------------------

  CREATE INDEX "IDX_BOARD_BOOKMARKS_BOARD" ON "BOARD_BOOKMARKS" ("BOARD_NUM") ;
--------------------------------------------------------
--  Constraints for Table BOARD_REPLIES
--------------------------------------------------------

  ALTER TABLE "BOARD_REPLIES" MODIFY ("REPLY_NUM" NOT NULL ENABLE);
  ALTER TABLE "BOARD_REPLIES" MODIFY ("BOARD_NUM" NOT NULL ENABLE);
  ALTER TABLE "BOARD_REPLIES" MODIFY ("USER_NUM" NOT NULL ENABLE);
  ALTER TABLE "BOARD_REPLIES" MODIFY ("CONTENT" NOT NULL ENABLE);
  ALTER TABLE "BOARD_REPLIES" MODIFY ("CREATED_AT" NOT NULL ENABLE);
  ALTER TABLE "BOARD_REPLIES" MODIFY ("IS_DELETED" NOT NULL ENABLE);
  ALTER TABLE "BOARD_REPLIES" ADD CONSTRAINT "BOARD_REPLIES_DELETED_CK" CHECK (IS_DELETED IN (0, 1)) ENABLE;
  ALTER TABLE "BOARD_REPLIES" ADD CONSTRAINT "BOARD_REPLIES_PK" PRIMARY KEY ("REPLY_NUM")  ENABLE;
--------------------------------------------------------
--  Constraints for Table CHAT_ROOMS
--------------------------------------------------------

  ALTER TABLE "CHAT_ROOMS" MODIFY ("ROOM_NUM" NOT NULL ENABLE);
  ALTER TABLE "CHAT_ROOMS" MODIFY ("ITEM_NUM" NOT NULL ENABLE);
  ALTER TABLE "CHAT_ROOMS" MODIFY ("SELLER_NUM" NOT NULL ENABLE);
  ALTER TABLE "CHAT_ROOMS" MODIFY ("BUYER_NUM" NOT NULL ENABLE);
  ALTER TABLE "CHAT_ROOMS" MODIFY ("UPDATED_AT" NOT NULL ENABLE);
  ALTER TABLE "CHAT_ROOMS" MODIFY ("IS_DELETED" NOT NULL ENABLE);
  ALTER TABLE "CHAT_ROOMS" ADD CONSTRAINT "CHAT_ROOMS_DELETED_CK" CHECK (IS_DELETED IN (0, 1)) ENABLE;
  ALTER TABLE "CHAT_ROOMS" ADD CONSTRAINT "CHAT_ROOMS_PK" PRIMARY KEY ("ROOM_NUM")  ENABLE;
--------------------------------------------------------
--  Constraints for Table INQUIRIES
--------------------------------------------------------

  ALTER TABLE "INQUIRIES" MODIFY ("INQ_NUM" NOT NULL ENABLE);
  ALTER TABLE "INQUIRIES" MODIFY ("USER_NUM" NOT NULL ENABLE);
  ALTER TABLE "INQUIRIES" MODIFY ("TITLE" NOT NULL ENABLE);
  ALTER TABLE "INQUIRIES" MODIFY ("CONTENT" NOT NULL ENABLE);
  ALTER TABLE "INQUIRIES" MODIFY ("STATUS" NOT NULL ENABLE);
  ALTER TABLE "INQUIRIES" MODIFY ("CREATED_AT" NOT NULL ENABLE);
  ALTER TABLE "INQUIRIES" ADD CONSTRAINT "INQUIRIES_STATUS_CK" CHECK (STATUS IN (0, 1)) ENABLE;
  ALTER TABLE "INQUIRIES" ADD CONSTRAINT "INQUIRIES_PK" PRIMARY KEY ("INQ_NUM")  ENABLE;
--------------------------------------------------------
--  Constraints for Table BOARD_LIKES
--------------------------------------------------------

  ALTER TABLE "BOARD_LIKES" MODIFY ("BOARD_NUM" NOT NULL ENABLE);
  ALTER TABLE "BOARD_LIKES" MODIFY ("USER_NUM" NOT NULL ENABLE);
  ALTER TABLE "BOARD_LIKES" MODIFY ("CREATED_AT" NOT NULL ENABLE);
  ALTER TABLE "BOARD_LIKES" ADD CONSTRAINT "PK_BOARD_LIKES" PRIMARY KEY ("BOARD_NUM", "USER_NUM")  ENABLE;
--------------------------------------------------------
--  Constraints for Table BANNED_WORDS
--------------------------------------------------------

  ALTER TABLE "BANNED_WORDS" MODIFY ("WORD_NUM" NOT NULL ENABLE);
  ALTER TABLE "BANNED_WORDS" MODIFY ("BANNED_TEXT" NOT NULL ENABLE);
  ALTER TABLE "BANNED_WORDS" ADD CONSTRAINT "BANNED_WORDS_PK" PRIMARY KEY ("WORD_NUM")  ENABLE;
  ALTER TABLE "BANNED_WORDS" ADD CONSTRAINT "BANNED_WORDS_TEXT_UK" UNIQUE ("BANNED_TEXT")  ENABLE;
--------------------------------------------------------
--  Constraints for Table NOTIFICATIONS
--------------------------------------------------------

  ALTER TABLE "NOTIFICATIONS" MODIFY ("NOTI_NUM" NOT NULL ENABLE);
  ALTER TABLE "NOTIFICATIONS" MODIFY ("USER_NUM" NOT NULL ENABLE);
  ALTER TABLE "NOTIFICATIONS" MODIFY ("TITLE" NOT NULL ENABLE);
  ALTER TABLE "NOTIFICATIONS" MODIFY ("CONTENT" NOT NULL ENABLE);
  ALTER TABLE "NOTIFICATIONS" MODIFY ("CREATED_AT" NOT NULL ENABLE);
  ALTER TABLE "NOTIFICATIONS" ADD CONSTRAINT "NOTIFICATIONS_PK" PRIMARY KEY ("NOTI_NUM")  ENABLE;
--------------------------------------------------------
--  Constraints for Table REGIONS
--------------------------------------------------------

  ALTER TABLE "REGIONS" MODIFY ("REGION_ID" NOT NULL ENABLE);
  ALTER TABLE "REGIONS" MODIFY ("NAME" NOT NULL ENABLE);
  ALTER TABLE "REGIONS" MODIFY ("REGION_LEVEL" NOT NULL ENABLE);
  ALTER TABLE "REGIONS" ADD CONSTRAINT "REGIONS_LEVEL_CK" CHECK (REGION_LEVEL IN (1, 2)) ENABLE;
  ALTER TABLE "REGIONS" ADD CONSTRAINT "REGIONS_PK" PRIMARY KEY ("REGION_ID")  ENABLE;
--------------------------------------------------------
--  Constraints for Table APPEALS
--------------------------------------------------------

  ALTER TABLE "APPEALS" MODIFY ("APPEAL_NUM" NOT NULL ENABLE);
  ALTER TABLE "APPEALS" MODIFY ("SANC_NUM" NOT NULL ENABLE);
  ALTER TABLE "APPEALS" MODIFY ("USER_NUM" NOT NULL ENABLE);
  ALTER TABLE "APPEALS" MODIFY ("CONTENT" NOT NULL ENABLE);
  ALTER TABLE "APPEALS" MODIFY ("STATUS" NOT NULL ENABLE);
  ALTER TABLE "APPEALS" MODIFY ("CREATED_AT" NOT NULL ENABLE);
  ALTER TABLE "APPEALS" MODIFY ("TITLE" NOT NULL ENABLE);
  ALTER TABLE "APPEALS" ADD CONSTRAINT "APPEALS_STATUS_CK" CHECK (STATUS IN ('0', '1', '2')) ENABLE;
  ALTER TABLE "APPEALS" ADD CONSTRAINT "APPEALS_PK" PRIMARY KEY ("APPEAL_NUM")  ENABLE;
--------------------------------------------------------
--  Constraints for Table BOARD_BOOKMARKS
--------------------------------------------------------

  ALTER TABLE "BOARD_BOOKMARKS" MODIFY ("USER_NUM" NOT NULL ENABLE);
  ALTER TABLE "BOARD_BOOKMARKS" MODIFY ("BOARD_NUM" NOT NULL ENABLE);
  ALTER TABLE "BOARD_BOOKMARKS" MODIFY ("CREATED_AT" NOT NULL ENABLE);
  ALTER TABLE "BOARD_BOOKMARKS" ADD CONSTRAINT "PK_BOARD_BOOKMARKS" PRIMARY KEY ("USER_NUM", "BOARD_NUM")  ENABLE;
--------------------------------------------------------
--  Constraints for Table CATEGORIES
--------------------------------------------------------

  ALTER TABLE "CATEGORIES" MODIFY ("CATE_NUM" NOT NULL ENABLE);
  ALTER TABLE "CATEGORIES" MODIFY ("NAME" NOT NULL ENABLE);
  ALTER TABLE "CATEGORIES" MODIFY ("SORT_ORDER" NOT NULL ENABLE);
  ALTER TABLE "CATEGORIES" ADD CONSTRAINT "CATEGORIES_PK" PRIMARY KEY ("CATE_NUM")  ENABLE;
--------------------------------------------------------
--  Constraints for Table ITEMS
--------------------------------------------------------

  ALTER TABLE "ITEMS" ADD CONSTRAINT "ITEMS_STATUS_CK" CHECK (STATUS IN (1, 2, 3)) ENABLE;
  ALTER TABLE "ITEMS" ADD CONSTRAINT "ITEMS_DELETED_CK" CHECK (IS_DELETED IN (0, 1, 2)) ENABLE;
  ALTER TABLE "ITEMS" ADD CONSTRAINT "ITEMS_PK" PRIMARY KEY ("ITEM_NUM")  ENABLE;
  ALTER TABLE "ITEMS" MODIFY ("ITEM_NUM" NOT NULL ENABLE);
  ALTER TABLE "ITEMS" MODIFY ("SELLER_NUM" NOT NULL ENABLE);
  ALTER TABLE "ITEMS" MODIFY ("CATE_NUM" NOT NULL ENABLE);
  ALTER TABLE "ITEMS" MODIFY ("TITLE" NOT NULL ENABLE);
  ALTER TABLE "ITEMS" MODIFY ("CONTENT" NOT NULL ENABLE);
  ALTER TABLE "ITEMS" MODIFY ("PRICE" NOT NULL ENABLE);
  ALTER TABLE "ITEMS" MODIFY ("VIEW_COUNT" NOT NULL ENABLE);
  ALTER TABLE "ITEMS" MODIFY ("WISH_COUNT" NOT NULL ENABLE);
  ALTER TABLE "ITEMS" MODIFY ("STATUS" NOT NULL ENABLE);
  ALTER TABLE "ITEMS" MODIFY ("REGION" NOT NULL ENABLE);
  ALTER TABLE "ITEMS" MODIFY ("CREATED_AT" NOT NULL ENABLE);
  ALTER TABLE "ITEMS" MODIFY ("IS_DELETED" NOT NULL ENABLE);
--------------------------------------------------------
--  Constraints for Table NOTICE
--------------------------------------------------------

  ALTER TABLE "NOTICE" MODIFY ("MEM_NUM" NOT NULL ENABLE);
  ALTER TABLE "NOTICE" MODIFY ("TITLE" NOT NULL ENABLE);
  ALTER TABLE "NOTICE" MODIFY ("CONTENT" NOT NULL ENABLE);
  ALTER TABLE "NOTICE" MODIFY ("IMPORTANT" NOT NULL ENABLE);
  ALTER TABLE "NOTICE" MODIFY ("HIT" NOT NULL ENABLE);
  ALTER TABLE "NOTICE" MODIFY ("REG_DATE" NOT NULL ENABLE);
  ALTER TABLE "NOTICE" ADD PRIMARY KEY ("NOTICE_NUM")  ENABLE;
--------------------------------------------------------
--  Constraints for Table BOARDS
--------------------------------------------------------

  ALTER TABLE "BOARDS" MODIFY ("BOARD_NUM" NOT NULL ENABLE);
  ALTER TABLE "BOARDS" MODIFY ("USER_NUM" NOT NULL ENABLE);
  ALTER TABLE "BOARDS" MODIFY ("TYPE" NOT NULL ENABLE);
  ALTER TABLE "BOARDS" MODIFY ("TITLE" NOT NULL ENABLE);
  ALTER TABLE "BOARDS" MODIFY ("CONTENT" NOT NULL ENABLE);
  ALTER TABLE "BOARDS" MODIFY ("VIEW_COUNT" NOT NULL ENABLE);
  ALTER TABLE "BOARDS" MODIFY ("CREATED_AT" NOT NULL ENABLE);
  ALTER TABLE "BOARDS" MODIFY ("IS_DELETED" NOT NULL ENABLE);
  ALTER TABLE "BOARDS" ADD CONSTRAINT "BOARDS_DELETED_CK" CHECK (IS_DELETED IN (0, 1)) ENABLE;
  ALTER TABLE "BOARDS" ADD CONSTRAINT "BOARDS_PK" PRIMARY KEY ("BOARD_NUM")  ENABLE;
  ALTER TABLE "BOARDS" MODIFY ("CATEGORY" NOT NULL ENABLE);
--------------------------------------------------------
--  Constraints for Table SANCTIONS
--------------------------------------------------------

  ALTER TABLE "SANCTIONS" MODIFY ("SANC_NUM" NOT NULL ENABLE);
  ALTER TABLE "SANCTIONS" MODIFY ("USER_NUM" NOT NULL ENABLE);
  ALTER TABLE "SANCTIONS" MODIFY ("REASON" NOT NULL ENABLE);
  ALTER TABLE "SANCTIONS" MODIFY ("CREATED_AT" NOT NULL ENABLE);
  ALTER TABLE "SANCTIONS" ADD CONSTRAINT "SANCTIONS_PK" PRIMARY KEY ("SANC_NUM")  ENABLE;
--------------------------------------------------------
--  Constraints for Table USERS
--------------------------------------------------------

  ALTER TABLE "USERS" MODIFY ("USER_NUM" NOT NULL ENABLE);
  ALTER TABLE "USERS" ADD CONSTRAINT "USERS_PK" PRIMARY KEY ("USER_NUM")  ENABLE;
  ALTER TABLE "USERS" MODIFY ("USER_ID" NOT NULL ENABLE);
  ALTER TABLE "USERS" MODIFY ("PASSWORD" NOT NULL ENABLE);
  ALTER TABLE "USERS" MODIFY ("USER_NAME" NOT NULL ENABLE);
  ALTER TABLE "USERS" MODIFY ("PHONE" NOT NULL ENABLE);
  ALTER TABLE "USERS" MODIFY ("ROLE" NOT NULL ENABLE);
  ALTER TABLE "USERS" ADD CONSTRAINT "CK_USERS_STATUS" CHECK (STATUS IN (1, 2, 9)) ENABLE;
  ALTER TABLE "USERS" MODIFY ("CREATED_AT" NOT NULL ENABLE);
  ALTER TABLE "USERS" MODIFY ("POINT" NOT NULL ENABLE);
  ALTER TABLE "USERS" MODIFY ("EMAIL" NOT NULL ENABLE);
  ALTER TABLE "USERS" MODIFY ("NICKNAME" NOT NULL ENABLE);
  ALTER TABLE "USERS" MODIFY ("REGION" NOT NULL ENABLE);
  ALTER TABLE "USERS" ADD CONSTRAINT "USERS_USER_ID_UK" UNIQUE ("USER_ID")  ENABLE;
  ALTER TABLE "USERS" ADD CONSTRAINT "USERS_PHONE_UK" UNIQUE ("PHONE")  ENABLE;
  ALTER TABLE "USERS" ADD CONSTRAINT "USERS_EMAIL_UK" UNIQUE ("EMAIL")  ENABLE;
  ALTER TABLE "USERS" ADD CONSTRAINT "USERS_NICKNAME_UK" UNIQUE ("NICKNAME")  ENABLE;
  ALTER TABLE "USERS" ADD CONSTRAINT "USERS_ROLE_CK" CHECK (ROLE IN ('ROLE_USER', 'ROLE_ADMIN')) ENABLE;
  ALTER TABLE "USERS" ADD CONSTRAINT "USERS_POINT_CK" CHECK (POINT BETWEEN 0 AND 5) ENABLE;
--------------------------------------------------------
--  Constraints for Table FAQ
--------------------------------------------------------

  ALTER TABLE "FAQ" MODIFY ("FAQ_ID" NOT NULL ENABLE);
  ALTER TABLE "FAQ" MODIFY ("QUESTION" NOT NULL ENABLE);
  ALTER TABLE "FAQ" MODIFY ("ANSWER" NOT NULL ENABLE);
  ALTER TABLE "FAQ" ADD CONSTRAINT "FAQ_PK" PRIMARY KEY ("FAQ_ID")  ENABLE;
--------------------------------------------------------
--  Constraints for Table REVIEWS
--------------------------------------------------------

  ALTER TABLE "REVIEWS" MODIFY ("REVIEW_NUM" NOT NULL ENABLE);
  ALTER TABLE "REVIEWS" MODIFY ("ITEM_NUM" NOT NULL ENABLE);
  ALTER TABLE "REVIEWS" MODIFY ("BUYER_NUM" NOT NULL ENABLE);
  ALTER TABLE "REVIEWS" MODIFY ("TARGET_NUM" NOT NULL ENABLE);
  ALTER TABLE "REVIEWS" MODIFY ("SCORE" NOT NULL ENABLE);
  ALTER TABLE "REVIEWS" MODIFY ("CONTENT" NOT NULL ENABLE);
  ALTER TABLE "REVIEWS" MODIFY ("CREATED_AT" NOT NULL ENABLE);
  ALTER TABLE "REVIEWS" MODIFY ("IS_DELETED" NOT NULL ENABLE);
  ALTER TABLE "REVIEWS" ADD CONSTRAINT "REVIEWS_SCORE_CK" CHECK (SCORE BETWEEN 1 AND 5) ENABLE;
  ALTER TABLE "REVIEWS" ADD CONSTRAINT "REVIEWS_DELETED_CK" CHECK (IS_DELETED IN (0, 1)) ENABLE;
  ALTER TABLE "REVIEWS" ADD CONSTRAINT "REVIEWS_PK" PRIMARY KEY ("REVIEW_NUM")  ENABLE;
--------------------------------------------------------
--  Constraints for Table WISHLISTS
--------------------------------------------------------

  ALTER TABLE "WISHLISTS" MODIFY ("WISH_NUM" NOT NULL ENABLE);
  ALTER TABLE "WISHLISTS" MODIFY ("USER_NUM" NOT NULL ENABLE);
  ALTER TABLE "WISHLISTS" MODIFY ("ITEM_NUM" NOT NULL ENABLE);
  ALTER TABLE "WISHLISTS" ADD CONSTRAINT "WISHLISTS_PK" PRIMARY KEY ("WISH_NUM")  ENABLE;
--------------------------------------------------------
--  Constraints for Table CHAT_MESSAGES
--------------------------------------------------------

  ALTER TABLE "CHAT_MESSAGES" MODIFY ("MSG_NUM" NOT NULL ENABLE);
  ALTER TABLE "CHAT_MESSAGES" MODIFY ("ROOM_NUM" NOT NULL ENABLE);
  ALTER TABLE "CHAT_MESSAGES" MODIFY ("SENDER_NUM" NOT NULL ENABLE);
  ALTER TABLE "CHAT_MESSAGES" MODIFY ("CONTENT" NOT NULL ENABLE);
  ALTER TABLE "CHAT_MESSAGES" MODIFY ("IS_READ" NOT NULL ENABLE);
  ALTER TABLE "CHAT_MESSAGES" MODIFY ("CREATED_AT" NOT NULL ENABLE);
  ALTER TABLE "CHAT_MESSAGES" ADD CONSTRAINT "CHAT_MESSAGES_READ_CK" CHECK (IS_READ IN ('Y', 'N')) ENABLE;
  ALTER TABLE "CHAT_MESSAGES" ADD CONSTRAINT "CHAT_MESSAGES_PK" PRIMARY KEY ("MSG_NUM")  ENABLE;
--------------------------------------------------------
--  Constraints for Table ITEM_IMAGE
--------------------------------------------------------

  ALTER TABLE "ITEM_IMAGE" MODIFY ("IMAGE_NUM" NOT NULL ENABLE);
  ALTER TABLE "ITEM_IMAGE" MODIFY ("ITEM_NUM" NOT NULL ENABLE);
  ALTER TABLE "ITEM_IMAGE" MODIFY ("SORT_ORDER" NOT NULL ENABLE);
  ALTER TABLE "ITEM_IMAGE" MODIFY ("IS_THUMB" NOT NULL ENABLE);
  ALTER TABLE "ITEM_IMAGE" ADD CONSTRAINT "ITEM_IMAGE_THUMB_CK" CHECK (IS_THUMB IN ('Y', 'N')) ENABLE;
  ALTER TABLE "ITEM_IMAGE" ADD CONSTRAINT "ITEM_IMAGE_PK" PRIMARY KEY ("IMAGE_NUM")  ENABLE;
--------------------------------------------------------
--  Constraints for Table REPORTS
--------------------------------------------------------

  ALTER TABLE "REPORTS" MODIFY ("REPORT_NUM" NOT NULL ENABLE);
  ALTER TABLE "REPORTS" MODIFY ("TARGET_TYPE" NOT NULL ENABLE);
  ALTER TABLE "REPORTS" MODIFY ("TARGET_NUM" NOT NULL ENABLE);
  ALTER TABLE "REPORTS" MODIFY ("USER_NUM" NOT NULL ENABLE);
  ALTER TABLE "REPORTS" MODIFY ("REASON_CODE" NOT NULL ENABLE);
  ALTER TABLE "REPORTS" MODIFY ("STATUS" NOT NULL ENABLE);
  ALTER TABLE "REPORTS" MODIFY ("CREATED_AT" NOT NULL ENABLE);
  ALTER TABLE "REPORTS" MODIFY ("IMAGE" NOT NULL ENABLE);
  ALTER TABLE "REPORTS" ADD CONSTRAINT "REPORTS_STATUS_CK" CHECK (STATUS IN ('0', '1', '2', '3', '4', '5', '6')) ENABLE;
  ALTER TABLE "REPORTS" ADD CONSTRAINT "REPORTS_PK" PRIMARY KEY ("REPORT_NUM")  ENABLE;
--------------------------------------------------------
--  Constraints for Table TRADE
--------------------------------------------------------

  ALTER TABLE "TRADE" MODIFY ("ITEM_NUM" NOT NULL ENABLE);
  ALTER TABLE "TRADE" MODIFY ("SELLER_NUM" NOT NULL ENABLE);
  ALTER TABLE "TRADE" MODIFY ("BUYER_NUM" NOT NULL ENABLE);
  ALTER TABLE "TRADE" MODIFY ("STATUS" NOT NULL ENABLE);
  ALTER TABLE "TRADE" ADD CONSTRAINT "TRADE_PK" PRIMARY KEY ("ITEM_NUM")  ENABLE;
--------------------------------------------------------
--  Ref Constraints for Table APPEALS
--------------------------------------------------------

  ALTER TABLE "APPEALS" ADD CONSTRAINT "APPEALS_SANCTION_FK" FOREIGN KEY ("SANC_NUM")
	  REFERENCES "SANCTIONS" ("SANC_NUM") ENABLE;
  ALTER TABLE "APPEALS" ADD CONSTRAINT "APPEALS_USER_FK" FOREIGN KEY ("USER_NUM")
	  REFERENCES "USERS" ("USER_NUM") ENABLE;
--------------------------------------------------------
--  Ref Constraints for Table BOARDS
--------------------------------------------------------

  ALTER TABLE "BOARDS" ADD CONSTRAINT "BOARDS_USER_FK" FOREIGN KEY ("USER_NUM")
	  REFERENCES "USERS" ("USER_NUM") ENABLE;
--------------------------------------------------------
--  Ref Constraints for Table BOARD_BOOKMARKS
--------------------------------------------------------

  ALTER TABLE "BOARD_BOOKMARKS" ADD CONSTRAINT "FK_BOARD_BOOKMARKS_USER" FOREIGN KEY ("USER_NUM")
	  REFERENCES "USERS" ("USER_NUM") ON DELETE CASCADE ENABLE;
  ALTER TABLE "BOARD_BOOKMARKS" ADD CONSTRAINT "FK_BOARD_BOOKMARKS_BOARD" FOREIGN KEY ("BOARD_NUM")
	  REFERENCES "BOARDS" ("BOARD_NUM") ON DELETE CASCADE ENABLE;
--------------------------------------------------------
--  Ref Constraints for Table BOARD_LIKES
--------------------------------------------------------

  ALTER TABLE "BOARD_LIKES" ADD CONSTRAINT "FK_BOARD_LIKES_BOARD" FOREIGN KEY ("BOARD_NUM")
	  REFERENCES "BOARDS" ("BOARD_NUM") ENABLE;
  ALTER TABLE "BOARD_LIKES" ADD CONSTRAINT "FK_BOARD_LIKES_USER" FOREIGN KEY ("USER_NUM")
	  REFERENCES "USERS" ("USER_NUM") ENABLE;
--------------------------------------------------------
--  Ref Constraints for Table BOARD_REPLIES
--------------------------------------------------------

  ALTER TABLE "BOARD_REPLIES" ADD CONSTRAINT "BOARD_REPLIES_BOARD_FK" FOREIGN KEY ("BOARD_NUM")
	  REFERENCES "BOARDS" ("BOARD_NUM") ENABLE;
  ALTER TABLE "BOARD_REPLIES" ADD CONSTRAINT "BOARD_REPLIES_USER_FK" FOREIGN KEY ("USER_NUM")
	  REFERENCES "USERS" ("USER_NUM") ENABLE;
--------------------------------------------------------
--  Ref Constraints for Table CATEGORIES
--------------------------------------------------------

  ALTER TABLE "CATEGORIES" ADD CONSTRAINT "CATEGORIES_PARENT_FK" FOREIGN KEY ("PARENT_NUM")
	  REFERENCES "CATEGORIES" ("CATE_NUM") ENABLE;
--------------------------------------------------------
--  Ref Constraints for Table CHAT_MESSAGES
--------------------------------------------------------

  ALTER TABLE "CHAT_MESSAGES" ADD CONSTRAINT "CHAT_MESSAGES_ROOM_FK" FOREIGN KEY ("ROOM_NUM")
	  REFERENCES "CHAT_ROOMS" ("ROOM_NUM") ENABLE;
  ALTER TABLE "CHAT_MESSAGES" ADD CONSTRAINT "CHAT_MESSAGES_SENDER_FK" FOREIGN KEY ("SENDER_NUM")
	  REFERENCES "USERS" ("USER_NUM") ENABLE;
--------------------------------------------------------
--  Ref Constraints for Table CHAT_ROOMS
--------------------------------------------------------

  ALTER TABLE "CHAT_ROOMS" ADD CONSTRAINT "CHAT_ROOMS_ITEM_FK" FOREIGN KEY ("ITEM_NUM")
	  REFERENCES "ITEMS" ("ITEM_NUM") ENABLE;
  ALTER TABLE "CHAT_ROOMS" ADD CONSTRAINT "CHAT_ROOMS_SELLER_FK" FOREIGN KEY ("SELLER_NUM")
	  REFERENCES "USERS" ("USER_NUM") ENABLE;
  ALTER TABLE "CHAT_ROOMS" ADD CONSTRAINT "CHAT_ROOMS_BUYER_FK" FOREIGN KEY ("BUYER_NUM")
	  REFERENCES "USERS" ("USER_NUM") ENABLE;
--------------------------------------------------------
--  Ref Constraints for Table INQUIRIES
--------------------------------------------------------

  ALTER TABLE "INQUIRIES" ADD CONSTRAINT "INQUIRIES_USER_FK" FOREIGN KEY ("USER_NUM")
	  REFERENCES "USERS" ("USER_NUM") ENABLE;
--------------------------------------------------------
--  Ref Constraints for Table ITEMS
--------------------------------------------------------

  ALTER TABLE "ITEMS" ADD CONSTRAINT "ITEMS_SELLER_FK" FOREIGN KEY ("SELLER_NUM")
	  REFERENCES "USERS" ("USER_NUM") ENABLE;
  ALTER TABLE "ITEMS" ADD CONSTRAINT "ITEMS_BUYER_FK" FOREIGN KEY ("BUYER_NUM")
	  REFERENCES "USERS" ("USER_NUM") ENABLE;
  ALTER TABLE "ITEMS" ADD CONSTRAINT "ITEMS_CATEGORY_FK" FOREIGN KEY ("CATE_NUM")
	  REFERENCES "CATEGORIES" ("CATE_NUM") ENABLE;
--------------------------------------------------------
--  Ref Constraints for Table ITEM_IMAGE
--------------------------------------------------------

  ALTER TABLE "ITEM_IMAGE" ADD CONSTRAINT "ITEM_IMAGE_ITEM_FK" FOREIGN KEY ("ITEM_NUM")
	  REFERENCES "ITEMS" ("ITEM_NUM") ENABLE;
--------------------------------------------------------
--  Ref Constraints for Table NOTIFICATIONS
--------------------------------------------------------

  ALTER TABLE "NOTIFICATIONS" ADD CONSTRAINT "NOTIFICATIONS_USER_FK" FOREIGN KEY ("USER_NUM")
	  REFERENCES "USERS" ("USER_NUM") ENABLE;
--------------------------------------------------------
--  Ref Constraints for Table REPORTS
--------------------------------------------------------

  ALTER TABLE "REPORTS" ADD CONSTRAINT "REPORTS_USER_FK" FOREIGN KEY ("USER_NUM")
	  REFERENCES "USERS" ("USER_NUM") ENABLE;
--------------------------------------------------------
--  Ref Constraints for Table REVIEWS
--------------------------------------------------------

  ALTER TABLE "REVIEWS" ADD CONSTRAINT "REVIEWS_ITEM_FK" FOREIGN KEY ("ITEM_NUM")
	  REFERENCES "ITEMS" ("ITEM_NUM") ENABLE;
  ALTER TABLE "REVIEWS" ADD CONSTRAINT "REVIEWS_BUYER_FK" FOREIGN KEY ("BUYER_NUM")
	  REFERENCES "USERS" ("USER_NUM") ENABLE;
  ALTER TABLE "REVIEWS" ADD CONSTRAINT "REVIEWS_TARGET_FK" FOREIGN KEY ("TARGET_NUM")
	  REFERENCES "USERS" ("USER_NUM") ENABLE;
--------------------------------------------------------
--  Ref Constraints for Table SANCTIONS
--------------------------------------------------------

  ALTER TABLE "SANCTIONS" ADD CONSTRAINT "SANCTIONS_USER_FK" FOREIGN KEY ("USER_NUM")
	  REFERENCES "USERS" ("USER_NUM") ENABLE;
--------------------------------------------------------
--  Ref Constraints for Table TRADE
--------------------------------------------------------

  ALTER TABLE "TRADE" ADD CONSTRAINT "TRADE_ITEM_FK" FOREIGN KEY ("ITEM_NUM")
	  REFERENCES "ITEMS" ("ITEM_NUM") ENABLE;
  ALTER TABLE "TRADE" ADD CONSTRAINT "TRADE_SELLER_FK" FOREIGN KEY ("SELLER_NUM")
	  REFERENCES "USERS" ("USER_NUM") ENABLE;
  ALTER TABLE "TRADE" ADD CONSTRAINT "TRADE_BUYER_FK" FOREIGN KEY ("BUYER_NUM")
	  REFERENCES "USERS" ("USER_NUM") ENABLE;
--------------------------------------------------------
--  Ref Constraints for Table WISHLISTS
--------------------------------------------------------

  ALTER TABLE "WISHLISTS" ADD CONSTRAINT "WISHLISTS_USER_FK" FOREIGN KEY ("USER_NUM")
	  REFERENCES "USERS" ("USER_NUM") ENABLE;
  ALTER TABLE "WISHLISTS" ADD CONSTRAINT "WISHLISTS_ITEM_FK" FOREIGN KEY ("ITEM_NUM")
	  REFERENCES "ITEMS" ("ITEM_NUM") ENABLE;
