package kr.spring.review.vo;

import lombok.Data;
import java.util.Date;

/**
 * 거래 후기 (REVIEWS) — 완료된 거래(TRADE) 상대방에게만 남길 수 있음.
 * BUYER_NUM 컬럼은 스키마상 이름만 그렇고 실제로는 "작성자"를 의미함(구매자든 판매자든 후기를 쓸 수 있으므로).
 */
@Data
public class ReviewVO {
    private Long reviewNum;
    private Long itemNum;      // ITEM_NUM (FK ITEMS) — 어떤 거래에 대한 후기인지
    private Long buyerNum;     // 작성자(USER_NUM)
    private Long targetNum;    // 후기 대상(상대방 USER_NUM)
    private int score;         // 1~5
    private String content;
    private Date createdAt;
    private String isDeleted;

    // 조인 결과(화면 표시용)
    private String writerName;   // 작성자 닉네임 (받은 후기 목록에서 사용)
    private String itemTitle;    // 거래 상품명
}
