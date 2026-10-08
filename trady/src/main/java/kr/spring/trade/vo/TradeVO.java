package kr.spring.trade.vo;

import lombok.Data;

/**
 * 거래 내역 (TRADE) — 완료된 거래 1건당 1행 (ITEM_NUM 이 PK)
 */
@Data
public class TradeVO {
    private Long itemNum;      // ITEM_NUM (PK, FK ITEMS)
    private Long sellerNum;    // SELLER_NUM
    private Long buyerNum;     // BUYER_NUM
    private int status;        // STATUS (1=완료)

    // 조인 결과(마이페이지 표시용)
    private String itemTitle;
    private Long itemPrice;
    private String opponentName; // 나 기준 상대방 닉네임
    private String myRole;       // "sell" 또는 "buy" (나 기준, 서버에서 계산)
    private String tradeDate;    // 거래 완료일 (ITEMS.COMPLE_AT, YYYY.MM.DD)
}
