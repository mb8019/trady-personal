package kr.spring.recommend.vo;

import lombok.Data;

/**
 * AI 추천: 가격 비교에 쓰는 상품 요약 (ITEMS + CATEGORIES)
 */
@Data
public class RecommendItemVO {
    private Long itemNum;     // ITEM_NUM
    private Long sellerNum;   // SELLER_NUM
    private Long cateNum;     // CATE_NUM (소분류 또는 대분류)
    private Long topCateNum;  // 대분류 번호 (소분류면 PARENT_NUM, 대분류면 자기 자신)
    private boolean subCategory; // 소분류에 등록된 상품인지 (대분류에 바로 등록된 상품은 종류가 섞여 있어 평균 비교에서 제외)
    private String cateName;  // 카테고리 이름
    private String title;     // TITLE
    private long price;       // PRICE
    private int status;       // STATUS (1 판매중, 2 예약중, 3 거래완료)
}
