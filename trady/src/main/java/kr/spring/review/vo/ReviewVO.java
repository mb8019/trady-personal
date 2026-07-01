package kr.spring.review.vo;

import kr.spring.review.vo.*;
import kr.spring.review.dao.*;
import kr.spring.review.service.*;

import lombok.Data;
import java.sql.Timestamp;

/**
 * 거래 후기 (REVIEWS)
 * SCORE: 1~5
 */
@Data
public class ReviewVO {
    private Long reviewNum;      // REVIEW_NUM (PK)
    private Long itemNum;        // ITEM_NUM (FK ITEMS)
    private Long buyerNum;       // BUYER_NUM (작성자)
    private Long targetNum;      // TARGET_NUM (대상 = 판매자)
    private int score;           // SCORE (1~5)
    private String content;      // CONTENT
    private Timestamp createdAt; // CREATED_AT
    private int isDeleted;       // IS_DELETED (0/1)

    private String writerName;   // 작성자 닉네임(조인)
    private String itemTitle;    // 상품명(조인)
}
