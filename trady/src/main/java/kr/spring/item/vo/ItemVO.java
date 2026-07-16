package kr.spring.item.vo;

import kr.spring.item.vo.*;
import kr.spring.item.dao.*;
import kr.spring.item.service.*;

import lombok.Data;
import java.sql.Timestamp;
import java.util.List;

/**
 * 상품 (ITEMS)
 * STATUS: 1 판매중 / 2 예약중 / 3 거래완료
 */
@Data
public class ItemVO {
    private Long itemNum;        // ITEM_NUM (PK)
    private Long sellerNum;      // SELLER_NUM (FK USERS)
    private Long cateNum;        // CATE_NUM (FK CATEGORIES)
    private String title;        // TITLE
    private String content;      // CONTENT (CLOB)
    private Long price;          // PRICE
    private Long buyerNum;       // BUYER_NUM (FK USERS)
    private int viewCount;       // VIEW_COUNT
    private int wishCount;       // WISH_COUNT
    private int status;          // STATUS (1 판매중 / 2 예약중 / 3 완료)
    private String region;       // REGION
    private Timestamp createdAt; // CREATED_AT
    private Timestamp compleAt;  // COMPLE_AT (거래완료 시각)
    private int isDeleted;       // IS_DELETED (0/1)

    // 조인 결과(조회 편의)
    private String sellerName;   // 판매자 닉네임
    private String sellerPhoto;  // 판매자 프로필 사진(상세 조회)
    private String cateName;     // 카테고리명 (등록 시 이름으로 받아 CATE_NUM 변환)
    private String thumbnail;    // 대표 이미지 경로
    private List<ItemImageVO> images; // 이미지 목록
}
