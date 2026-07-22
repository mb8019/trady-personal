package kr.spring.adminitem.vo; // 프로젝트 패키지 경로에 맞게 수정 필수!

import lombok.Data;

@Data
public class AdminItemVO {
    // 1. ITEMS 테이블 기본 컬럼 매핑
    private Long itemNum;      // ITEM_NUM (상품 번호, PK)
    private Long sellerNum;    // SELLER_NUM (판매자 회원 번호, FK)
    private Long cateNum;      // CATE_NUM (카테고리 번호, FK)
    private String title;      // TITLE (상품명/제목)
    private String content;    // CONTENT (상품 본문 내용 - CLOB)
    private Integer price;     // PRICE (상품 가격)
    private Long buyerNum;     // BUYER_NUM (구매자 회원 번호, FK - null 허용)
    private int viewCount;     // VIEW_COUNT (조회수)
    private int wishCount;     // WISH_COUNT (찜 횟수)
    
    // 상태 및 제재 관련 컬럼 (핵심 포인트 💡)
    private Integer status;        
    private Integer isDeleted;     // IS_DELETED (삭제/숨김 여부 - 0=정상, 1=임시숨김, 2=강제삭제 등)
    
    private String region;     // REGION (거래 지역)
    private String createdAt;  // CREATED_AT (등록일 - DB DATE 타입)
    private String compleAt;   // COMPLE_AT (거래 완료일 - DB DATE 타입, null 허용)
    private String thumbnail;  // THUMBNAIL (썸네일 이미지 경로 또는 데이터 - CLOB)

    // =================================================================
    // 2. 관리자 화면(View) 출력을 위한 추가 필드 (JOIN 데이터)
    // =================================================================
    private String sellerNickname; // 판매자 닉네임 (USERS 테이블 조인)
    private String sellerId;       // 판매자 아이디 (필요 시 사용)
    private String cateName;       // 카테고리명 (CATEGORIES 테이블 조인)
}