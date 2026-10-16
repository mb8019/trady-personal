package kr.spring.recommend.vo;

import lombok.Data;

/**
 * AI 추천: 판매자 신뢰도 판단용 기록 (가입일 · 거래 완료 수)
 */
@Data
public class RecommendSellerVO {
    private Long userNum;
    private int joinedDays;  // 가입 후 지난 날 수
    private int soldCount;   // 거래 완료한 판매 수
    private int boughtCount; // 거래 완료한 구매 수
}
