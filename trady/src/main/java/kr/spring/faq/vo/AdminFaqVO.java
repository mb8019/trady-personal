package kr.spring.faq.vo;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class AdminFaqVO {

    // FAQ 번호
    private Long faqId;

    // 질문
    private String question;

    // 답변
    private String answer;


    /* =========================
       검색용
       ========================= */

    // 검색 기준
    // 1: 질문, 2: 답변, 그 외: 질문+답변
    private String keyfield;

    // 검색어
    private String keyword;
}