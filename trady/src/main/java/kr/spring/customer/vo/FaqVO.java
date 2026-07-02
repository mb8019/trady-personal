package kr.spring.customer.vo;

import lombok.Data;

/**
 * 자주 묻는 질문 (FAQ)
 */
@Data
public class FaqVO {
    private Long faqId;        // FAQ_ID (PK)
    private String category;   // 분류(계정/거래/안전/기타) — 표시용
    private String question;   // QUESTION
    private String answer;     // ANSWER (CLOB)
}
